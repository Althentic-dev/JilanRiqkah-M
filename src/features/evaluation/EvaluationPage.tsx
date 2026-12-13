import { PageHeader } from '@/components/common/PageHeader'
import { Card, CardContent } from '@/components/ui/Card'

export function EvaluationPage() {
  return (
    <>
      <PageHeader
        eyebrow="Asesmen Sumatif"
        title="Evaluasi Sumatif"
        description="10 soal pilihan ganda dan 2 soal uraian dengan nilai akhir maksimal 100."
      />
      <Card>
        <CardContent>
          <p className="text-sm text-ink-secondary">Kuis evaluasi dan riwayat nilai akan tampil di sini.</p>
        </CardContent>
      </Card>
    </>
  )
}
