import { PageHeader } from '@/components/common/PageHeader'
import { Card, CardContent } from '@/components/ui/Card'

export function HomePage() {
  return (
    <>
      <PageHeader
        eyebrow="Discovery Dashboard"
        title="Petualangan Sumber Daya Alam"
        description="Mengenal sumber daya alam dan pemanfaatannya dalam kehidupan sehari-hari — IPAS Fase B Kelas IV."
      />
      <Card>
        <CardContent>
          <p className="text-sm text-ink-secondary">
            Ringkasan progres, tujuan pembelajaran, dan alur pertemuan akan tampil di sini.
          </p>
        </CardContent>
      </Card>
    </>
  )
}
