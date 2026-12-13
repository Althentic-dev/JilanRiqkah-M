import { PageHeader } from '@/components/common/PageHeader'
import { Card, CardContent } from '@/components/ui/Card'

export function TeacherPage() {
  return (
    <>
      <PageHeader
        eyebrow="Panduan Pendidik"
        title="Mode Guru"
        description="Skenario pembelajaran, kunci jawaban, pedoman penskoran, dan rubrik penilaian."
      />
      <Card>
        <CardContent>
          <p className="text-sm text-ink-secondary">Konten Mode Guru akan tampil di sini.</p>
        </CardContent>
      </Card>
    </>
  )
}
