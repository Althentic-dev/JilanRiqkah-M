import { Badge } from '@/components/ui/Badge'
import { PageHeader } from '@/components/common/PageHeader'
import { AssessmentFlow } from './AssessmentFlow'

export function EvaluationPage() {
  return (
    <>
      <PageHeader
        eyebrow="Asesmen Sumatif"
        title="Evaluasi Sumatif"
        description="10 soal pilihan ganda dan 2 soal uraian. Nilai akhir maksimal 100 (PG × 8 + uraian maks 20)."
        actions={<Badge variant="accent">12 soal</Badge>}
      />
      <AssessmentFlow />
    </>
  )
}
