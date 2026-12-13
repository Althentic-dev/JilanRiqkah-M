import { useLiveQuery } from 'dexie-react-hooks'
import { ArrowLeft, CircleCheck, CircleX, GraduationCap, Save } from 'lucide-react'
import { useState } from 'react'
import { LoadingState, ErrorState } from '@/components/common/LoadingState'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Field } from '@/components/ui/FormField'
import { NumberStepper } from '@/components/ui/NumberStepper'
import { ProgressRing } from '@/components/ui/ProgressBar'
import { useToast } from '@/components/ui/Toast'
import { essayQuestions, mcqQuestions } from '@/data/evaluationQuestions'
import { db } from '@/db/database'
import { gradeEssay } from '@/db/repositories/evaluationRepository'
import { useAppMode } from '@/hooks/useAppMode'
import { cn } from '@/utils/cn'
import { formatDateTimeId } from '@/utils/formatters'

type Option = 'A' | 'B' | 'C' | 'D'
const optionKeys: Option[] = ['A', 'B', 'C', 'D']

interface EvaluationResultProps {
  attemptId: number
  onBack: () => void
}

export function EvaluationResult({ attemptId, onBack }: EvaluationResultProps) {
  const attempt = useLiveQuery(() => db.evaluationAttempts.get(attemptId), [attemptId])
  const { isTeacher } = useAppMode()
  const { toast } = useToast()
  const [scoreOverride, setScoreOverride] = useState<{ q1: string; q2: string } | null>(null)
  const [saving, setSaving] = useState(false)

  if (attempt === undefined) return <LoadingState label="Memuat hasil evaluasi…" />
  if (!attempt) {
    return (
      <ErrorState
        title="Riwayat percobaan tidak ditemukan"
        description="Data percobaan ini mungkin sudah dihapus atau direset. Kembali ke daftar riwayat untuk melihat percobaan lain."
        action={
          <Button variant="outline" className="mt-2" onClick={onBack}>
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Kembali
          </Button>
        }
      />
    )
  }

  const scores = scoreOverride ?? {
    q1: String(attempt.essayScores.q1),
    q2: String(attempt.essayScores.q2),
  }

  const handleGrade = async () => {
    const q1 = Number(scores.q1)
    const q2 = Number(scores.q2)
    if (!Number.isFinite(q1) || !Number.isFinite(q2) || q1 < 0 || q1 > 10 || q2 < 0 || q2 > 10) {
      toast({ title: 'Skor tidak valid', description: 'Isi skor 0–10 untuk tiap soal uraian.', variant: 'error' })
      return
    }
    if (attempt.id === undefined) return
    setSaving(true)
    try {
      await gradeEssay(attempt.id, q1, q2)
      setScoreOverride(null)
      toast({ title: 'Skor uraian tersimpan', description: 'Nilai akhir diperbarui otomatis.', variant: 'success' })
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Button variant="outline" size="sm" onClick={onBack}>
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Kembali
        </Button>
        <Badge variant="primary">{formatDateTimeId(attempt.submittedAt)}</Badge>
      </div>

      <Card variant="hero">
        <CardContent className="flex flex-wrap items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-wide text-primary-100">Hasil Evaluasi Sumatif</p>
            <h2 className="mt-1 break-words text-xl font-bold">
              {attempt.studentName}
              {attempt.absentNumber ? ` · No. ${attempt.absentNumber}` : ''}
            </h2>
            <div className="mt-2 flex flex-wrap gap-1.5 text-xs">
              <span className="rounded-pill bg-white/15 px-2.5 py-1">PG: {attempt.mcqScore}/80</span>
              <span className="rounded-pill bg-white/15 px-2.5 py-1">
                Uraian: {attempt.isEssayGraded ? `${attempt.essayScores.q1 + attempt.essayScores.q2}/20` : 'menunggu guru'}
              </span>
              <span className="rounded-pill bg-white/15 px-2.5 py-1">Nilai akhir: {attempt.totalScore}/100</span>
            </div>
          </div>
          <ProgressRing value={attempt.totalScore} label="Nilai akhir" />
        </CardContent>
      </Card>

      {isTeacher ? (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <GraduationCap className="h-4 w-4 text-accent-600" aria-hidden="true" />
              Penilaian Uraian (Mode Guru)
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid gap-3 sm:grid-cols-2">
              <Field label="Skor Uraian 1 (0–10)" htmlFor="grade-q1">
                <NumberStepper
                  id="grade-q1"
                  label="skor uraian 1"
                  value={scores.q1}
                  onChange={(next) => setScoreOverride({ ...scores, q1: next })}
                  min={0}
                  max={10}
                  step={0.5}
                />
              </Field>
              <Field label="Skor Uraian 2 (0–10)" htmlFor="grade-q2">
                <NumberStepper
                  id="grade-q2"
                  label="skor uraian 2"
                  value={scores.q2}
                  onChange={(next) => setScoreOverride({ ...scores, q2: next })}
                  min={0}
                  max={10}
                  step={0.5}
                />
              </Field>
            </div>
            <Button size="sm" onClick={() => void handleGrade()} isLoading={saving}>
              <Save className="h-4 w-4" aria-hidden="true" />
              Simpan Skor Uraian
            </Button>
          </CardContent>
        </Card>
      ) : null}

      <section className="space-y-3" aria-labelledby="review-pg">
        <h2 id="review-pg" className="text-lg font-bold text-ink">
          Pembahasan Pilihan Ganda
        </h2>
        {mcqQuestions.map((question) => {
          const userAnswer = attempt.mcqAnswers[question.id]
          const correct = userAnswer === question.correctOption
          return (
            <Card key={question.id}>
              <CardContent>
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <p className="flex gap-2 text-sm font-semibold leading-relaxed text-ink">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary-50 text-[11px] text-primary-700">
                      {question.id}
                    </span>
                    {question.question}
                  </p>
                  <Badge variant={correct ? 'success' : 'danger'}>
                    {correct ? (
                      <CircleCheck className="h-3 w-3" aria-hidden="true" />
                    ) : (
                      <CircleX className="h-3 w-3" aria-hidden="true" />
                    )}
                    {correct ? 'Benar' : 'Salah'}
                  </Badge>
                </div>
                <div className="mt-2 grid gap-1 sm:grid-cols-2">
                  {optionKeys.map((option) => {
                    const isCorrect = option === question.correctOption
                    const isUser = option === userAnswer
                    return (
                      <div
                        key={option}
                        className={cn(
                          'rounded-sm border px-2 py-1.5 text-xs leading-relaxed',
                          isCorrect
                            ? 'border-success bg-success-soft text-ink'
                            : isUser
                              ? 'border-danger bg-danger-soft text-ink'
                              : 'border-line text-ink-secondary',
                        )}
                      >
                        <strong>{option}.</strong> {question.options[option]}
                        {isCorrect ? <span className="ml-1 font-bold text-success">✓ kunci</span> : null}
                        {isUser && !isCorrect ? <span className="ml-1 font-bold text-danger">· jawabanmu</span> : null}
                      </div>
                    )
                  })}
                </div>
                <p className="mt-2 text-xs text-ink-secondary">
                  <strong>Jawabanmu:</strong> {userAnswer ?? 'Tidak dijawab'} · <strong>Kunci:</strong>{' '}
                  {question.correctOption}
                </p>
                <p className="mt-2 rounded-sm bg-primary-50 px-2 py-1.5 text-xs leading-relaxed text-primary-900">
                  <strong>Pembahasan: </strong>
                  {question.explanation}
                </p>
              </CardContent>
            </Card>
          )
        })}
      </section>

      <section className="space-y-3" aria-labelledby="review-essay">
        <h2 id="review-essay" className="text-lg font-bold text-ink">
          Pembahasan Uraian
        </h2>
        {essayQuestions.map((question) => {
          const answer = attempt.essayAnswers[question.id] ?? ''
          const score = question.id === 1 ? attempt.essayScores.q1 : attempt.essayScores.q2
          return (
            <Card key={question.id}>
              <CardContent>
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <p className="flex gap-2 text-sm font-semibold leading-relaxed text-ink">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent-50 text-[11px] text-accent-700">
                      U{question.id}
                    </span>
                    {question.question}
                  </p>
                  <Badge variant={attempt.isEssayGraded ? 'success' : 'warning'}>
                    {attempt.isEssayGraded ? `Skor ${score}/10` : 'Menunggu guru'}
                  </Badge>
                </div>
                <div className="mt-2 space-y-2 text-xs leading-relaxed">
                  <p className="rounded-sm border border-line bg-canvas px-2 py-1.5">
                    <strong className="text-ink">Jawabanmu: </strong>
                    {answer || 'Tidak dijawab'}
                  </p>
                  <p className="rounded-sm bg-success-soft px-2 py-1.5 text-ink">
                    <strong>Kunci jawaban: </strong>
                    {question.expectedAnswer}
                  </p>
                  <p className="rounded-sm bg-warning-soft px-2 py-1.5 text-ink">
                    <strong>Rincian skor: </strong>
                    {question.scoringBreakdown}
                  </p>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </section>
    </div>
  )
}
