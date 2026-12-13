import { Award, ChevronRight } from 'lucide-react'
import { EmptyState } from '@/components/common/EmptyState'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import type { EvaluationAttemptRecord } from '@/db/database'
import { formatDateTimeId } from '@/utils/formatters'

interface AttemptHistoryProps {
  attempts: EvaluationAttemptRecord[]
  onSelect: (id: number) => void
}

export function AttemptHistory({ attempts, onSelect }: AttemptHistoryProps) {
  if (attempts.length === 0) {
    return (
      <EmptyState
        title="Belum ada riwayat evaluasi"
        description="Kerjakan Evaluasi Sumatif pertamamu, lalu riwayat dan nilainya akan tampil di sini."
        icon={<Award className="h-6 w-6" aria-hidden="true" />}
      />
    )
  }

  return (
    <ul className="space-y-2">
      {attempts.map((attempt) => (
        <li
          key={attempt.id}
          className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-line bg-surface p-3"
        >
          <div className="min-w-0">
            <p className="text-sm font-bold text-ink">
              Nilai {attempt.totalScore}/100
              <Badge variant={attempt.totalScore >= 70 ? 'success' : 'warning'} className="ml-2">
                {attempt.totalScore >= 70 ? 'Tuntas' : 'Perlu latihan'}
              </Badge>
            </p>
            <p className="mt-0.5 text-xs text-ink-secondary">
              {attempt.studentName} · {formatDateTimeId(attempt.submittedAt)}
            </p>
            <p className="mt-0.5 text-[11px] text-ink-muted">
              PG {attempt.mcqScore}/80 · Uraian{' '}
              {attempt.status === 'graded'
                ? `${attempt.essayScores.q1 + attempt.essayScores.q2}/20`
                : 'menunggu penilaian guru'}
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => attempt.id !== undefined && onSelect(attempt.id)}
            aria-label={`Lihat hasil evaluasi nilai ${attempt.totalScore}`}
          >
            Lihat hasil
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </li>
      ))}
    </ul>
  )
}
