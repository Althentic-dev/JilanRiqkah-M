import { useLiveQuery } from 'dexie-react-hooks'
import { Award, ChevronDown, ChevronUp, ClipboardCheck, Clock, Users } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { EmptyState } from '@/components/common/EmptyState'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Card, CardContent } from '@/components/ui/Card'
import { essayQuestions } from '@/data/evaluationQuestions'
import { listFinishedAttempts } from '@/db/repositories/evaluationRepository'
import { formatDateTimeId } from '@/utils/formatters'
import { EssayGradingForm } from '@/features/evaluation/EssayGradingForm'

export function TeacherGradingPanel() {
  const attempts = useLiveQuery(() => listFinishedAttempts(), [], [])
  const [openId, setOpenId] = useState<number | null>(null)

  const stats = useMemo(() => {
    const graded = attempts.filter((attempt) => attempt.status === 'graded').length
    const pending = attempts.filter((attempt) => attempt.status === 'submitted').length
    const average = attempts.length
      ? Math.round(attempts.reduce((sum, attempt) => sum + attempt.totalScore, 0) / attempts.length)
      : 0
    return { total: attempts.length, graded, pending, average }
  }, [attempts])

  if (attempts.length === 0) {
    return (
      <EmptyState
        title="Belum ada evaluasi"
        description="Hasil evaluasi yang dikirim pada perangkat ini akan tampil di sini untuk dinilai."
        action={
          <Button asChild>
            <Link to="/evaluasi">Buka evaluasi</Link>
          </Button>
        }
      />
    )
  }

  const statCards = [
    { icon: Users, label: 'Percobaan', value: stats.total },
    { icon: Clock, label: 'Menunggu uraian', value: stats.pending },
    { icon: Award, label: 'Sudah dinilai', value: stats.graded },
    { icon: ClipboardCheck, label: 'Rata-rata', value: stats.average },
  ]

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {statCards.map((item) => (
          <Card key={item.label}>
            <CardContent className="p-3">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-primary-50 text-primary-700">
                <item.icon className="h-4 w-4" aria-hidden="true" />
              </span>
              <p className="mt-1 text-xl font-bold text-primary-700">{item.value}</p>
              <p className="text-[11px] font-bold text-ink-muted">{item.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {attempts.map((attempt) => {
        const open = openId === attempt.id
        return (
          <Card key={attempt.id}>
            <CardContent className="p-3.5">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-sm font-bold text-ink">{attempt.studentName}</p>
                  <p className="text-[11px] text-ink-muted">
                    {formatDateTimeId(attempt.submittedAt || attempt.updatedAt)}
                    {attempt.absentNumber ? ` · No. ${attempt.absentNumber}` : ''}
                  </p>
                </div>
                <div className="flex flex-wrap gap-1">
                  <Badge variant={attempt.status === 'graded' ? 'success' : 'warning'}>
                    {attempt.status === 'graded' ? 'Sudah dinilai' : 'Menunggu uraian'}
                  </Badge>
                  <Badge variant="primary">Total {attempt.totalScore}/100</Badge>
                </div>
              </div>
              <p className="mt-1 text-xs text-ink-secondary">
                PG {attempt.mcqScore}/80 · Uraian{' '}
                {attempt.status === 'graded'
                  ? `${attempt.essayScores.q1 + attempt.essayScores.q2}/20`
                  : 'belum dinilai'}
              </p>
              <Button
                size="sm"
                variant="ghost"
                className="mt-1.5"
                onClick={() => setOpenId(open ? null : (attempt.id ?? null))}
                aria-expanded={open}
              >
                {open ? (
                  <ChevronUp className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <ChevronDown className="h-4 w-4" aria-hidden="true" />
                )}
                {open ? 'Sembunyikan' : 'Lihat jawaban & nilai uraian'}
              </Button>

              {open ? (
                <div className="mt-2 space-y-2 border-t border-line pt-2">
                  {essayQuestions.map((question) => (
                    <div key={question.id} className="rounded-sm bg-canvas p-2.5">
                      <p className="text-xs font-bold text-ink">
                        Uraian {question.id}: {question.question}
                      </p>
                      <p className="mt-1 text-sm whitespace-pre-wrap text-ink-secondary">
                        {attempt.essayAnswers[question.id]?.trim() || 'Tidak dijawab.'}
                      </p>
                      <p className="mt-1 text-[11px] leading-relaxed text-ink-muted">
                        <strong>Kunci/pedoman:</strong> {question.expectedAnswer} ({question.scoringBreakdown})
                      </p>
                    </div>
                  ))}
                  <EssayGradingForm attempt={attempt} />
                </div>
              ) : null}
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
