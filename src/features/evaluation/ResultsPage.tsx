import { useLiveQuery } from 'dexie-react-hooks'
import { Target } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useState } from 'react'
import { EmptyState } from '@/components/common/EmptyState'
import { LoadingState } from '@/components/common/LoadingState'
import { PageHeader } from '@/components/common/PageHeader'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { listFinishedAttempts } from '@/db/repositories/evaluationRepository'
import { AttemptHistory } from './AttemptHistory'
import { EvaluationResult } from './EvaluationResult'

export function ResultsPage() {
  const attempts = useLiveQuery(() => listFinishedAttempts(), [], undefined)
  const [selectedId, setSelectedId] = useState<number | null>(null)

  if (attempts === undefined) return <LoadingState label="Memuat hasil evaluasi…" />

  if (attempts.length === 0) {
    return (
      <>
        <PageHeader
          eyebrow="Hasil evaluasi"
          title="Hasil Belajar"
          description="Belum ada evaluasi yang dikirim pada perangkat ini."
          breadcrumbs={[{ label: 'Beranda', to: '/belajar' }, { label: 'Hasil' }]}
        />
        <EmptyState
          title="Belum ada hasil"
          description="Kerjakan evaluasi sumatif terlebih dahulu untuk melihat skor dan pembahasan."
          icon={<Target className="h-6 w-6" aria-hidden="true" />}
          action={
            <Button asChild>
              <Link to="/evaluasi">Buka evaluasi</Link>
            </Button>
          }
        />
      </>
    )
  }

  const selected = attempts.find((attempt) => attempt.id === selectedId) ?? attempts[0]

  return (
    <>
      <PageHeader
        eyebrow="Hasil evaluasi"
        title="Hasil Belajar"
        description={`${attempts.length} percobaan tersimpan di perangkat ini.`}
        breadcrumbs={[
          { label: 'Beranda', to: '/belajar' },
          { label: 'Evaluasi', to: '/evaluasi' },
          { label: 'Hasil' },
        ]}
        actions={<Badge variant="primary">Terakhir {selected.totalScore}/100</Badge>}
      />

      {selected.id !== undefined ? <EvaluationResult attemptId={selected.id} /> : null}

      <section className="mt-6" aria-labelledby="riwayat-nilai">
        <h2 id="riwayat-nilai" className="mb-2 text-lg font-bold text-ink">
          Riwayat Nilai
        </h2>
        <AttemptHistory attempts={attempts} onSelect={(id) => setSelectedId(id)} />
      </section>
    </>
  )
}
