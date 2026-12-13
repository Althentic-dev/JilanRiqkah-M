import { useLiveQuery } from 'dexie-react-hooks'
import { ArrowLeft, CircleCheck, CircleX, GraduationCap } from 'lucide-react'
import { ErrorState, LoadingState } from '@/components/common/LoadingState'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Card, CardContent } from '@/components/ui/Card'
import { ProgressRing } from '@/components/ui/ProgressBar'
import { essayQuestions, mcqQuestions } from '@/data/evaluationQuestions'
import { db } from '@/db/database'
import { useAppMode } from '@/hooks/useAppMode'
import { cn } from '@/utils/cn'
import { formatDateTimeId } from '@/utils/formatters'
import { EssayGradingForm } from './EssayGradingForm'

type Option = 'A' | 'B' | 'C' | 'D'
const optionKeys: Option[] = ['A', 'B', 'C', 'D']

interface EvaluationResultProps {
  attemptId: number
  onBack?: () => void
}

export function EvaluationResult({ attemptId, onBack }: EvaluationResultProps) {
  const attempt = useLiveQuery(() => db.evaluationAttempts.get(attemptId), [attemptId])
  const { isTeacher } = useAppMode()

  if (attempt === undefined) return <LoadingState label="Memuat hasil evaluasi…" />
  if (!attempt) {
    return (
      <ErrorState
        title="Riwayat percobaan tidak ditemukan"
        description="Data percobaan ini mungkin sudah dihapus atau direset. Kembali ke daftar riwayat untuk melihat percobaan lain."
        action={
          onBack ? (
            <Button variant="outline" className="mt-2" onClick={onBack}>
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Kembali
            </Button>
          ) : undefined
        }
      />
    )
  }

  const graded = attempt.status === 'graded'
  const essayTotal = attempt.essayScores.q1 + attempt.essayScores.q2

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        {onBack ? (
          <Button variant="outline" size="sm" onClick={onBack}>
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Kembali
          </Button>
        ) : (
          <p className="text-sm font-bold text-ink">Hasil Evaluasi</p>
        )}
        <div className="flex flex-wrap gap-1.5">
          <Badge variant={graded ? 'success' : 'warning'}>
            {graded ? 'Sudah dinilai' : 'Uraian menunggu guru'}
          </Badge>
          <Badge variant="primary">{formatDateTimeId(attempt.submittedAt || attempt.updatedAt)}</Badge>
        </div>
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
                Uraian: {graded ? `${essayTotal}/20` : 'menunggu guru'}
              </span>
              <span className="rounded-pill bg-white/15 px-2.5 py-1">Nilai akhir: {attempt.totalScore}/100</span>
            </div>
          </div>
          <ProgressRing value={attempt.totalScore} label="Nilai akhir" />
        </CardContent>
      </Card>

      {attempt.feedback ? (
        <Card variant="highlight">
          <CardContent>
            <p className="text-sm font-bold text-ink">Umpan balik guru</p>
            <p className="mt-1 text-sm leading-relaxed text-ink-secondary">{attempt.feedback}</p>
          </CardContent>
        </Card>
      ) : null}

      {isTeacher ? (
        <Card>
          <CardContent>
            <p className="mb-2 flex items-center gap-2 text-sm font-bold text-ink">
              <GraduationCap className="h-4 w-4 text-accent-600" aria-hidden="true" />
              Penilaian Uraian (Mode Guru)
            </p>
            <EssayGradingForm attempt={attempt} />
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
                        {isUser && !isCorrect ? (
                          <span className="ml-1 font-bold text-danger">· jawabanmu</span>
                        ) : null}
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
                  <Badge variant={graded ? 'success' : 'warning'}>
                    {graded ? `Skor ${score}/10` : 'Menunggu guru'}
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
