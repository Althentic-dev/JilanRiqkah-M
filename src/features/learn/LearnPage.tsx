import { PageHeader } from '@/components/common/PageHeader'
import { Card, CardContent } from '@/components/ui/Card'

export function LearnPage() {
  return (
    <>
      <PageHeader
        eyebrow="Bahan Ajar"
        title="Materi & Flashcards SDA"
        description="Pelajari sumber daya alam hayati dan non-hayati, sifat ketersediaannya, pemanfaatan, dan upaya pelestarian."
      />
      <Card>
        <CardContent>
          <p className="text-sm text-ink-secondary">Materi lengkap dan kartu flashcard interaktif akan tampil di sini.</p>
        </CardContent>
      </Card>
    </>
  )
}
