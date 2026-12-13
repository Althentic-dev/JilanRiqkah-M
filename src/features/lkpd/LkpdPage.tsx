import { PageHeader } from '@/components/common/PageHeader'
import { Card, CardContent } from '@/components/ui/Card'

export function LkpdPage() {
  return (
    <>
      <PageHeader
        eyebrow="Lembar Kerja"
        title="LKPD Interaktif"
        description="Kerjakan LKPD 1, LKPD 2, dan LKPD 3 (Pengayaan) secara interaktif."
      />
      <Card>
        <CardContent>
          <p className="text-sm text-ink-secondary">Form LKPD 1–3 akan tampil di sini.</p>
        </CardContent>
      </Card>
    </>
  )
}
