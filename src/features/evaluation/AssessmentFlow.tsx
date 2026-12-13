import { CircleAlert, CircleCheck, PlayCircle, Send } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ConfirmDialog } from '@/components/common/ConfirmDialog'
import { ErrorState, LoadingState } from '@/components/common/LoadingState'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Field, Input, Textarea } from '@/components/ui/FormField'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { SaveStatus } from '@/components/ui/SaveStatus'
import { StepIndicator } from '@/components/ui/StepIndicator'
import { useToast } from '@/components/ui/Toast'
import { essayQuestions, mcqQuestions } from '@/data/evaluationQuestions'
import type { EvaluationAttemptRecord } from '@/db/database'
import {
  getInProgressAttempt,
  getOrCreateAttempt,
  saveAttemptAnswers,
  submitAttempt,
  type AttemptAnswers,
  type AttemptIdentity,
} from '@/db/repositories/evaluationRepository'
import { useActiveProfile } from '@/hooks/useActiveProfile'
import { useAutosave } from '@/hooks/useAutosave'
import { formatDateId } from '@/utils/formatters'
import { computeMcqScore } from '@/utils/scoring'

type Option = 'A' | 'B' | 'C' | 'D'
const optionKeys: Option[] = ['A', 'B', 'C', 'D']

const phases = [
  { id: 'mc', label: 'Pilihan ganda' },
  { id: 'essay', label: 'Uraian' },
  { id: 'review', label: 'Periksa & kirim' },
] as const
type Phase = (typeof phases)[number]['id']

interface Answers {
  mcqAnswers: Record<number, Option | ''>
  essayAnswers: Record<number, string>
}

function toAttemptAnswers(answers: Answers): AttemptAnswers {
  const mcqAnswers: Record<number, Option> = {}
  for (const [id, value] of Object.entries(answers.mcqAnswers)) {
    if (value) mcqAnswers[Number(id)] = value
  }
  const essayAnswers: Record<number, string> = {}
  for (const [id, value] of Object.entries(answers.essayAnswers)) {
    if (value.trim()) essayAnswers[Number(id)] = value
  }
  return { mcqAnswers, essayAnswers }
}

export function AssessmentFlow() {
  const profile = useActiveProfile()
  const navigate = useNavigate()
  const { toast } = useToast()

  const [identity, setIdentity] = useState<AttemptIdentity | null>(null)
  const [attempt, setAttempt] = useState<EvaluationAttemptRecord | null>(null)
  const [answers, setAnswers] = useState<Answers>({ mcqAnswers: {}, essayAnswers: {} })
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState<string | null>(null)
  const [started, setStarted] = useState(false)
  const [starting, setStarting] = useState(false)
  const [phase, setPhase] = useState<Phase>('mc')
  const [mcIndex, setMcIndex] = useState(0)
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [showValidation, setShowValidation] = useState(false)

  const currentIdentity: AttemptIdentity = identity ?? {
    studentName: profile?.studentName ?? '',
    absentNumber: profile?.absentNumber ?? '',
    dateLabel: formatDateId(),
  }

  useEffect(() => {
    let cancelled = false
    getInProgressAttempt()
      .then((existing) => {
        if (cancelled || !existing) return
        setAttempt(existing)
        setIdentity({
          studentName: existing.studentName,
          absentNumber: existing.absentNumber,
          dateLabel: existing.dateLabel,
        })
        setAnswers({
          mcqAnswers: existing.mcqAnswers,
          essayAnswers: existing.essayAnswers,
        })
        setStarted(true)
      })
      .catch((error: unknown) => {
        if (!cancelled) setLoadError(error instanceof Error ? error.message : 'Gagal membuka evaluasi.')
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [])

  const autosave = useAutosave(
    answers,
    async (value) => {
      if (attempt?.id === undefined) return
      await saveAttemptAnswers(attempt.id, toAttemptAnswers(value))
    },
    started && attempt?.id !== undefined && !loading,
  )

  const answeredMc = mcqQuestions.filter((question) => answers.mcqAnswers[question.id]).length
  const answeredEssays = essayQuestions.filter((question) =>
    (answers.essayAnswers[question.id] ?? '').trim(),
  ).length
  const overallAnswered = answeredMc + answeredEssays

  const setMcqAnswer = (id: number, option: Option) =>
    setAnswers((prev) => ({ ...prev, mcqAnswers: { ...prev.mcqAnswers, [id]: option } }))

  const setEssayAnswer = (id: number, value: string) =>
    setAnswers((prev) => ({ ...prev, essayAnswers: { ...prev.essayAnswers, [id]: value } }))

  const goToPhase = (next: Phase) => {
    setPhase(next)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const setIdentityField = (patch: Partial<AttemptIdentity>) =>
    setIdentity({ ...currentIdentity, ...patch })

  const handleStart = async () => {
    if (!currentIdentity.studentName.trim()) {
      toast({ title: 'Nama wajib diisi', description: 'Isi identitas sebelum memulai.', variant: 'error' })
      return
    }
    setStarting(true)
    try {
      const created = await getOrCreateAttempt(currentIdentity)
      setAttempt(created)
      setStarted(true)
      setAnswers({ mcqAnswers: created.mcqAnswers, essayAnswers: created.essayAnswers })
      toast({ title: 'Evaluasi dimulai', description: 'Jawaban tersimpan otomatis di perangkat ini.', variant: 'info' })
    } catch (error) {
      toast({
        title: 'Gagal memulai evaluasi',
        description: error instanceof Error ? error.message : 'Coba lagi.',
        variant: 'error',
      })
    } finally {
      setStarting(false)
    }
  }

  const handleSubmit = async () => {
    if (attempt?.id === undefined) return
    if (answeredMc < mcqQuestions.length) {
      setShowValidation(true)
      setConfirmOpen(false)
      goToPhase('mc')
      setMcIndex(Math.max(0, mcqQuestions.findIndex((question) => !answers.mcqAnswers[question.id])))
      toast({
        title: 'Masih ada pilihan ganda kosong',
        description: 'Semua 10 soal pilihan ganda wajib dijawab sebelum mengirim.',
        variant: 'error',
      })
      return
    }
    setSubmitting(true)
    try {
      const correct = mcqQuestions.filter(
        (question) => answers.mcqAnswers[question.id] === question.correctOption,
      ).length
      await saveAttemptAnswers(attempt.id, toAttemptAnswers(answers))
      await submitAttempt(attempt.id, computeMcqScore(correct))
      setConfirmOpen(false)
      toast({
        title: 'Evaluasi terkirim',
        description: 'Skor pilihan ganda langsung dihitung. Uraian menunggu penilaian guru.',
        variant: 'success',
      })
      navigate('/hasil')
    } catch (error) {
      toast({
        title: 'Gagal mengirim evaluasi',
        description: error instanceof Error ? error.message : 'Coba lagi.',
        variant: 'error',
      })
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) return <LoadingState label="Menyiapkan evaluasi…" />
  if (loadError) {
    return <ErrorState title="Evaluasi tidak dapat dibuka" description={loadError} />
  }

  const phaseIndex = phases.findIndex((entry) => entry.id === phase)
  const currentQuestion = mcqQuestions[mcIndex]

  return (
    <div className="space-y-3">
      {!started ? (
        <>
          <Card>
            <CardHeader>
              <CardTitle>Siap mengerjakan?</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <ul className="space-y-2 text-sm text-ink-secondary">
                {[
                  'Ada 10 soal pilihan ganda dan 2 soal uraian.',
                  'Semua pilihan ganda wajib dijawab sebelum mengirim.',
                  'Jawaban tersimpan otomatis di perangkat ini. Kamu boleh istirahat lalu melanjutkan.',
                  'Uraian dinilai guru secara manual sesuai pedoman modul.',
                  'Nilai akhir maksimal 100: PG 80 + uraian 20.',
                ].map((rule) => (
                  <li key={rule} className="flex gap-2">
                    <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-hidden="true" />
                    {rule}
                  </li>
                ))}
              </ul>

              <div className="grid gap-3 rounded-md border border-line bg-canvas p-3 sm:grid-cols-3">
                <Field label="Nama" htmlFor="attempt-name" required>
                  <Input
                    id="attempt-name"
                    value={currentIdentity.studentName}
                    onChange={(event) => setIdentityField({ studentName: event.target.value })}
                    placeholder="Nama lengkap"
                  />
                </Field>
                <Field label="No. Absen" htmlFor="attempt-absent">
                  <Input
                    id="attempt-absent"
                    value={currentIdentity.absentNumber}
                    onChange={(event) => setIdentityField({ absentNumber: event.target.value })}
                    placeholder="Contoh: 12"
                  />
                </Field>
                <Field label="Hari/Tanggal" htmlFor="attempt-date" required>
                  <Input
                    id="attempt-date"
                    value={currentIdentity.dateLabel}
                    onChange={(event) => setIdentityField({ dateLabel: event.target.value })}
                  />
                </Field>
              </div>

              <Button onClick={() => void handleStart()} isLoading={starting}>
                <PlayCircle className="h-4 w-4" aria-hidden="true" />
                Mulai mengerjakan
              </Button>
            </CardContent>
          </Card>
        </>
      ) : (
        <>
          <Card className="p-4">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <StepIndicator
                steps={phases.map((entry) => ({ id: entry.id, label: entry.label }))}
                current={phaseIndex}
                onStepClick={(index) => goToPhase(phases[index].id)}
              />
              <Badge variant="neutral" className="shrink-0 self-start sm:self-auto">
                {overallAnswered}/12 dijawab
              </Badge>
            </div>
            <ProgressBar value={(overallAnswered / 12) * 100} className="mt-2" tone="accent" />
          </Card>

          {phase === 'mc' ? (
            <Card>
              <CardContent>
                <div className="mb-1 flex items-center justify-between gap-2">
                  <Badge variant="primary">
                    Soal {mcIndex + 1} dari {mcqQuestions.length}
                  </Badge>
                  <span className="text-xs font-bold text-ink-muted">8 poin</span>
                </div>
                <h2 className="mt-2 text-base font-bold leading-snug text-ink sm:text-lg">
                  {currentQuestion.question}
                </h2>
                <div
                  role="radiogroup"
                  aria-label={`Pilihan jawaban soal ${currentQuestion.id}`}
                  className="mt-3 space-y-2"
                >
                  {optionKeys.map((option) => {
                    const selected = answers.mcqAnswers[currentQuestion.id] === option
                    return (
                      <button
                        key={option}
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        onClick={() => setMcqAnswer(currentQuestion.id, option)}
                        className={`flex min-h-[48px] w-full items-start gap-3 rounded-md border-2 px-3 py-2.5 text-left text-sm transition ${
                          selected
                            ? 'border-primary-600 bg-primary-50 text-primary-900'
                            : 'border-line bg-surface text-ink-secondary hover:border-line-strong'
                        }`}
                      >
                        <span
                          className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                            selected ? 'bg-primary-600 text-white' : 'bg-subtle text-ink-muted'
                          }`}
                          aria-hidden="true"
                        >
                          {option}
                        </span>
                        <span className="leading-relaxed">{currentQuestion.options[option]}</span>
                      </button>
                    )
                  })}
                </div>

                {showValidation && !answers.mcqAnswers[currentQuestion.id] ? (
                  <p className="mt-2 flex items-center gap-1 text-xs font-bold text-danger" role="alert">
                    <CircleAlert className="h-3.5 w-3.5" aria-hidden="true" /> Pilih salah satu jawaban.
                  </p>
                ) : null}

                <div className="mt-4 flex items-center justify-between gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setMcIndex((index) => Math.max(0, index - 1))}
                    disabled={mcIndex === 0}
                  >
                    Sebelumnya
                  </Button>
                  {mcIndex < mcqQuestions.length - 1 ? (
                    <Button size="sm" onClick={() => setMcIndex((index) => index + 1)}>
                      Berikutnya
                    </Button>
                  ) : (
                    <Button size="sm" variant="secondary" onClick={() => goToPhase('essay')}>
                      Ke uraian
                    </Button>
                  )}
                </div>

                <nav className="mt-4 flex flex-wrap gap-1" aria-label="Nomor soal">
                  {mcqQuestions.map((question, index) => {
                    const answered = Boolean(answers.mcqAnswers[question.id])
                    return (
                      <button
                        key={question.id}
                        type="button"
                        onClick={() => setMcIndex(index)}
                        aria-current={index === mcIndex ? 'step' : undefined}
                        aria-label={`Soal ${index + 1}${answered ? ', sudah dijawab' : ', belum dijawab'}`}
                        className={`inline-flex h-11 w-11 items-center justify-center rounded-full text-xs font-bold transition ${
                          index === mcIndex
                            ? 'bg-primary-600 text-white'
                            : answered
                              ? 'bg-success-soft text-success'
                              : 'bg-subtle text-ink-muted hover:bg-accent-50'
                        }`}
                      >
                        {index + 1}
                      </button>
                    )
                  })}
                </nav>
              </CardContent>
            </Card>
          ) : null}

          {phase === 'essay' ? (
            <div className="space-y-3">
              {essayQuestions.map((question, index) => (
                <Card key={question.id}>
                  <CardContent>
                    <div className="mb-1 flex items-center justify-between gap-2">
                      <Badge variant="primary">Uraian {index + 1}</Badge>
                      <span className="text-xs font-bold text-ink-muted">Maks. 10 poin</span>
                    </div>
                    <h2 className="mt-2 text-base font-bold leading-snug text-ink">{question.question}</h2>
                    <Field label="Jawabanmu" htmlFor={`attempt-essay-${question.id}`} className="mt-2">
                      <Textarea
                        id={`attempt-essay-${question.id}`}
                        value={answers.essayAnswers[question.id] ?? ''}
                        onChange={(event) => setEssayAnswer(question.id, event.target.value)}
                        maxLength={2000}
                        placeholder="Tulis jawaban singkat dan jelas…"
                      />
                    </Field>
                  </CardContent>
                </Card>
              ))}
              <div className="flex justify-between gap-2">
                <Button variant="outline" size="sm" onClick={() => goToPhase('mc')}>
                  Kembali ke pilihan ganda
                </Button>
                <Button size="sm" variant="secondary" onClick={() => goToPhase('review')}>
                  Periksa jawaban
                </Button>
              </div>
            </div>
          ) : null}

          {phase === 'review' ? (
            <Card>
              <CardContent>
                <h2 className="text-lg font-bold text-ink">Periksa sebelum mengirim</h2>
                <div className="mt-3 grid gap-2 sm:grid-cols-3">
                  <div className="rounded-md bg-primary-50 p-3">
                    <p className="text-xs font-bold text-ink-muted">Pilihan ganda</p>
                    <p className="text-xl font-bold text-primary-700">{answeredMc}/10</p>
                  </div>
                  <div className="rounded-md bg-accent-50 p-3">
                    <p className="text-xs font-bold text-ink-muted">Uraian</p>
                    <p className="text-xl font-bold text-accent-700">{answeredEssays}/2</p>
                  </div>
                  <div className="rounded-md bg-subtle p-3">
                    <p className="text-xs font-bold text-ink-muted">Total dijawab</p>
                    <p className="text-xl font-bold text-ink">{overallAnswered}/12</p>
                  </div>
                </div>

                {answeredMc < mcqQuestions.length ? (
                  <p className="mt-3 flex items-center gap-1.5 rounded-sm bg-danger-soft px-3 py-2 text-xs font-bold text-danger">
                    <CircleAlert className="h-4 w-4" aria-hidden="true" />
                    Masih ada {mcqQuestions.length - answeredMc} pilihan ganda yang kosong.
                  </p>
                ) : (
                  <p className="mt-3 flex items-center gap-1.5 rounded-sm bg-success-soft px-3 py-2 text-xs font-bold text-success">
                    <CircleCheck className="h-4 w-4" aria-hidden="true" />
                    Semua pilihan ganda sudah dijawab.
                  </p>
                )}
                {answeredEssays < essayQuestions.length ? (
                  <p className="mt-2 text-xs text-ink-muted">
                    Uraian yang kosong akan mendapat nilai 0. Kamu masih bisa mengisinya sekarang.
                  </p>
                ) : null}

                <div className="mt-4 flex flex-wrap gap-2">
                  <Button variant="outline" size="sm" onClick={() => goToPhase('essay')}>
                    Perbaiki uraian
                  </Button>
                  <Button size="sm" onClick={() => setConfirmOpen(true)}>
                    <Send className="h-4 w-4" aria-hidden="true" />
                    Kirim evaluasi
                  </Button>
                </div>
              </CardContent>
            </Card>
          ) : null}

          <Card className="sticky bottom-20 z-10 lg:bottom-4">
            <CardContent className="p-3">
              <SaveStatus
                state={autosave.status}
                savedAt={autosave.savedAt}
                error={autosave.status === 'error' ? 'Gagal menyimpan jawaban.' : null}
              />
            </CardContent>
          </Card>
        </>
      )}

      <ConfirmDialog
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
        title="Kirim jawaban evaluasi?"
        description={
          answeredEssays < essayQuestions.length
            ? `Setelah dikirim, jawaban tidak dapat diubah. ${essayQuestions.length - answeredEssays} uraian masih kosong dan akan bernilai 0.`
            : 'Setelah dikirim, jawaban tidak dapat diubah. Skor pilihan ganda langsung dihitung dan uraian menunggu penilaian guru.'
        }
        confirmLabel="Ya, kirim"
        onConfirm={() => void handleSubmit()}
      />
      {submitting ? <span className="sr-only" role="status">Mengirim evaluasi…</span> : null}
    </div>
  )
}
