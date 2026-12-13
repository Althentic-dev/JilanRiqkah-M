import { PageHeader } from '@/components/common/PageHeader'
import { Card, CardContent } from '@/components/ui/Card'

export function ReflectionPage() {
  return (
    <>
      <PageHeader
        eyebrow="Renungan Belajar"
        title="Refleksi Pembelajaran"
        description="Tuliskan refleksi peserta didik, dan refleksi guru saat Mode Guru aktif."
      />
      <Card>
        <CardContent>
          <p className="text-sm text-ink-secondary">Form refleksi akan tampil di sini.</p>
        </CardContent>
      </Card>
    </>
  )
}
