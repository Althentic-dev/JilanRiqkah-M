import { useLiveQuery } from 'dexie-react-hooks'
import { Award } from 'lucide-react'
import { useState } from 'react'
import { PageHeader } from '@/components/common/PageHeader'
import { Badge } from '@/components/ui/Badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/Tabs'
import { listAttempts } from '@/db/repositories/evaluationRepository'
import { AttemptHistory } from './AttemptHistory'
import { EvaluationResult } from './EvaluationResult'
import { SummativeQuiz } from './SummativeQuiz'

export function EvaluationPage() {
  const attempts = useLiveQuery(() => listAttempts(), [], [])
  const [activeAttemptId, setActiveAttemptId] = useState<number | null>(null)

  const bestScore = attempts.reduce((best, attempt) => Math.max(best, attempt.totalScore), 0)

  if (activeAttemptId !== null) {
    return <EvaluationResult attemptId={activeAttemptId} onBack={() => setActiveAttemptId(null)} />
  }

  return (
    <>
      <PageHeader
        eyebrow="Asesmen Sumatif"
        title="Evaluasi Sumatif"
        description="10 soal pilihan ganda dan 2 soal uraian. Nilai akhir maksimal 100 (PG × 8 + uraian maks 20)."
        actions={
          <div className="flex flex-wrap gap-1.5">
            <Badge variant="primary">
              <Award className="h-3 w-3" aria-hidden="true" />
              {attempts.length} percobaan
            </Badge>
            {attempts.length > 0 ? <Badge variant="accent">Terbaik {bestScore}/100</Badge> : null}
          </div>
        }
      />

      <Tabs defaultValue="quiz">
        <TabsList>
          <TabsTrigger value="quiz">Kerjakan</TabsTrigger>
          <TabsTrigger value="history">Riwayat ({attempts.length})</TabsTrigger>
        </TabsList>
        <TabsContent value="quiz">
          <SummativeQuiz onSubmitted={(attemptId) => setActiveAttemptId(attemptId)} />
        </TabsContent>
        <TabsContent value="history">
          <AttemptHistory attempts={attempts} onSelect={(id) => setActiveAttemptId(id)} />
        </TabsContent>
      </Tabs>
    </>
  )
}
