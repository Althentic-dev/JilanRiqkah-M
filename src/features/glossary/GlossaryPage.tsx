import { PageHeader } from '@/components/common/PageHeader'
import { Card, CardContent } from '@/components/ui/Card'

export function GlossaryPage() {
  return (
    <>
      <PageHeader
        eyebrow="Kamus Belajar"
        title="Glosarium & Daftar Pustaka"
        description="8 istilah penting sumber daya alam dan 3 referensi resmi modul."
      />
      <Card>
        <CardContent>
          <p className="text-sm text-ink-secondary">Glosarium dengan pencarian dan daftar pustaka akan tampil di sini.</p>
        </CardContent>
      </Card>
    </>
  )
}
