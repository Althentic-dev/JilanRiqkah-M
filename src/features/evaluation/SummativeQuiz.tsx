import { CircleAlert, Send } from 'lucide-react'
import { useState } from 'react'
import { ConfirmDialog } from '@/components/common/ConfirmDialog'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Field, Input, RadioCard, Textarea } from '@/components/ui/FormField'
import { useToast } from '@/components/ui/Toast'
import { essayQuestions, mcqQuestions } from '@/data/evaluationQuestions'
import { addAttempt } from '@/db/repositories/evaluationRepository'
import { useActiveProfile } from '@/hooks/useActiveProfile'
import { formatDateId } from '@/utils/formatters'
import { computeMcqScore } from '@/utils/scoring'

type Option = 'A' | 'B' | 'C' | 'D'
const optionKeys: Option[] = ['A', 'B', 'C', 'D']

interface SummativeQuizProps {
  onSubmitted: (attemptId: number) => void
}

interface Identity {
  studentName: string
  absentNumber: string
  dateLabel: string
}

export function SummativeQuiz({ onSubmitted }: SummativeQuizProps) {
  const profile = useActiveProfile()
  const { toast } = useToast()
  const [identityOverride, setIdentityOverride] = useState<Identity | null>(null)
  const [mcqAnswers, setMcqAnswers] = useState<Record<number, Option | ''>>({})
  const [essayAnswers, setEssayAnswers] = useState<Record<number, string>>({})
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const identity: Identity = identityOverride ?? {
    studentName: profile?.studentName ?? '',
    absentNumber: profile?.absentNumber ?? '',
    dateLabel: formatDateId(),
  }

  const setIdentity = (patch: Partial<Identity>) => setIdentityOverride({ ...identity, ...patch })

  const unansweredMcq = mcqQuestions.filter((question) => !mcqAnswers[question.id]).map((q) => q.id)
  const unansweredEssay = essayQuestions
    .filter((question) => !(essayAnswers[question.id] ?? '').trim())
    .map((q) => q.id)

  const answeredCount =
    mcqQuestions.length + essayQuestions.length - unansweredMcq.length - unansweredEssay.length

  const scrollToQuestion = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const requestSubmit = () => {
    const nextErrors: Record<string, string> = {}
    if (!identity.studentName.trim()) nextErrors.studentName = 'Nama peserta wajib diisi.'
    if (!identity.dateLabel.trim()) nextErrors.dateLabel = 'Hari/tanggal wajib diisi.'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      toast({ title: 'Lengkapi identitas dulu', description: 'Nama dan tanggal wajib diisi.', variant: 'error' })
      return
    }
    setConfirmOpen(true)
  }

  const submit = async () => {
    setSubmitting(true)
    try {
      const correctCount = mcqQuestions.filter(
        (question) => mcqAnswers[question.id] === question.correctOption,
      ).length
      const mcqScore = computeMcqScore(correctCount)

      const mcqRecord: Record<number, Option> = {}
      for (const question of mcqQuestions) {
        const answer = mcqAnswers[question.id]
        if (answer) mcqRecord[question.id] = answer
      }
      const essayRecord: Record<number, string> = {}
      for (const question of essayQuestions) {
        essayRecord[question.id] = essayAnswers[question.id] ?? ''
      }

      const attemptId = await addAttempt({
        studentName: identity.studentName.trim(),
        absentNumber: identity.absentNumber.trim(),
        dateLabel: identity.dateLabel.trim(),
        mcqAnswers: mcqRecord,
        essayAnswers: essayRecord,
        mcqScore,
        essayScores: { q1: 0, q2: 0 },
        totalScore: mcqScore,
        isEssayGraded: false,
      })

      toast({
        title: `Evaluasi terkirim · Skor PG ${mcqScore}/80`,
        description: 'Jawaban uraian akan dinilai oleh guru.',
        variant: 'success',
      })
      onSubmitted(attemptId)
    } catch {
      toast({ title: 'Gagal menyimpan evaluasi', description: 'Coba lagi.', variant: 'error' })
    } finally {
      setSubmitting(false)
      setConfirmOpen(false)
    }
  }

  const missingDescription = [
    unansweredMcq.length > 0 ? `Pilihan ganda belum dijawab: nomor ${unansweredMcq.join(', ')}.` : '',
    unansweredEssay.length > 0 ? `Uraian belum dijawab: nomor ${unansweredEssay.join(', ')}.` : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>Identitas Peserta</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-3 sm:grid-cols-3">
          <Field label="Nama" htmlFor="eval-name" required error={errors.studentName}>
            <Input
              id="eval-name"
              value={identity.studentName}
              onChange={(event) => setIdentity({ studentName: event.target.value })}
              placeholder="Nama lengkap"
              aria-invalid={Boolean(errors.studentName)}
            />
          </Field>
          <Field label="No. Absen" htmlFor="eval-absent">
            <Input
              id="eval-absent"
              value={identity.absentNumber}
              onChange={(event) => setIdentity({ absentNumber: event.target.value })}
              placeholder="Contoh: 12"
            />
          </Field>
          <Field label="Hari/Tanggal" htmlFor="eval-date" required error={errors.dateLabel}>
            <Input
              id="eval-date"
              value={identity.dateLabel}
              onChange={(event) => setIdentity({ dateLabel: event.target.value })}
              aria-invalid={Boolean(errors.dateLabel)}
            />
          </Field>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex-row flex-wrap items-center justify-between gap-2">
          <CardTitle>Navigasi Soal</CardTitle>
          <Badge variant="primary">{answeredCount}/12 dijawab</Badge>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-1.5">
            {mcqQuestions.map((question) => (
              <button
                key={`nav-${question.id}`}
                type="button"
                onClick={() => scrollToQuestion(`mcq-${question.id}`)}
                className={`flex h-11 min-w-[44px] items-center justify-center rounded-md border text-sm font-bold ${
                  mcqAnswers[question.id]
                    ? 'border-primary-600 bg-primary-600 text-white'
                    : 'border-line bg-surface text-ink-secondary hover:bg-subtle'
                }`}
                aria-label={`Ke soal pilihan ganda ${question.id}`}
              >
                {question.id}
              </button>
            ))}
            {essayQuestions.map((question) => (
              <button
                key={`nav-essay-${question.id}`}
                type="button"
                onClick={() => scrollToQuestion(`essay-${question.id}`)}
                className={`flex h-11 min-w-[44px] items-center justify-center rounded-md border text-sm font-bold ${
                  (essayAnswers[question.id] ?? '').trim()
                    ? 'border-accent-600 bg-accent-600 text-white'
                    : 'border-line bg-surface text-ink-secondary hover:bg-subtle'
                }`}
                aria-label={`Ke soal uraian ${question.id}`}
              >
                U{question.id}
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      <section aria-labelledby="bagian-pg" className="space-y-3">
        <h2 id="bagian-pg" className="text-lg font-bold text-ink">
          I. Pilihan Ganda
        </h2>
        <p className="text-xs text-ink-secondary">Pilihlah huruf A, B, C, atau D pada jawaban yang paling tepat!</p>
        {mcqQuestions.map((question) => (
          <Card key={question.id} id={`mcq-${question.id}`} className="scroll-mt-24">
            <CardContent>
              <p className="flex gap-2 text-sm font-semibold leading-relaxed text-ink">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary-50 text-[11px] text-primary-700">
                  {question.id}
                </span>
                {question.question}
              </p>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {optionKeys.map((option) => (
                  <RadioCard
                    key={option}
                    name={`mcq-${question.id}`}
                    value={option}
                    label={`${option}. ${question.options[option]}`}
                    checked={mcqAnswers[question.id] === option}
                    onChange={() => setMcqAnswers((prev) => ({ ...prev, [question.id]: option }))}
                  />
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </section>

      <section aria-labelledby="bagian-uraian" className="space-y-3">
        <h2 id="bagian-uraian" className="text-lg font-bold text-ink">
          II. Uraian
        </h2>
        <p className="text-xs text-ink-secondary">Jawablah pertanyaan uraian di bawah ini dengan singkat dan jelas!</p>
        {essayQuestions.map((question) => (
          <Card key={question.id} id={`essay-${question.id}`} className="scroll-mt-24">
            <CardContent>
              <p className="flex gap-2 text-sm font-semibold leading-relaxed text-ink">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent-50 text-[11px] text-accent-700">
                  U{question.id}
                </span>
                {question.question}
              </p>
              <div className="mt-3">
                <Field label="Jawabanmu" htmlFor={`essay-answer-${question.id}`}>
                  <Textarea
                    id={`essay-answer-${question.id}`}
                    value={essayAnswers[question.id] ?? ''}
                    onChange={(event) =>
                      setEssayAnswers((prev) => ({ ...prev, [question.id]: event.target.value }))
                    }
                    placeholder="Tulis jawabanmu di sini…"
                    maxLength={2000}
                  />
                </Field>
              </div>
            </CardContent>
          </Card>
        ))}
      </section>

      <Card>
        <CardContent className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-1.5 text-xs text-ink-secondary">
            <CircleAlert className="h-4 w-4 shrink-0 text-warning" aria-hidden="true" />
            Nilai PG dihitung otomatis (benar × 8). Uraian dinilai guru (maks 20).
          </p>
          <Button size="lg" onClick={requestSubmit} isLoading={submitting}>
            <Send className="h-4 w-4" aria-hidden="true" />
            Kirim Jawaban
          </Button>
        </CardContent>
      </Card>

      <ConfirmDialog
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
        title="Kirim jawaban evaluasi?"
        description={
          missingDescription
            ? `${missingDescription} Kamu tetap bisa mengirim, tetapi soal tersebut bernilai kosong.`
            : 'Semua soal sudah dijawab. Jawaban akan disimpan dan tidak dapat diubah setelah dikirim.'
        }
        confirmLabel="Ya, kirim"
        onConfirm={() => void submit()}
      />
    </div>
  )
}
