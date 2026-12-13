import { ArrowRight, BookMarked, BookOpen, Layers } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageHeader } from '@/components/common/PageHeader'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Card, CardContent } from '@/components/ui/Card'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { materialSections } from '@/data/learningMaterials'
import { useLearningProgress } from '@/hooks/useLearningProgress'
import { FlashcardDeck } from './FlashcardDeck'

export function MaterialsHubPage() {
  const progress = useLearningProgress()
  const completed = progress?.completedMaterialIds ?? []
  const mastered = progress?.masteredCardIds ?? []
  const percent = Math.round((completed.length / materialSections.length) * 100)

  return (
    <>
      <PageHeader
        eyebrow="Bahan Ajar"
        title="Materi & Flashcards SDA"
        description="Pelajari sumber daya alam hayati dan non-hayati, sifat ketersediaannya, pemanfaatan, dan upaya pelestarian."
        breadcrumbs={[{ label: 'Beranda', to: '/belajar' }, { label: 'Materi' }]}
        actions={
          <div className="flex flex-wrap gap-1.5">
            <Badge variant="primary">
              <BookOpen className="h-3 w-3" aria-hidden="true" />
              {completed.length}/{materialSections.length} materi
            </Badge>
            <Badge variant="accent">
              <Layers className="h-3 w-3" aria-hidden="true" />
              {mastered.length} kartu paham
            </Badge>
          </div>
        }
      />

      <Card className="mb-4">
        <CardContent>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-sm font-bold text-ink">Progres bahan ajar</p>
              <p className="text-xs text-ink-secondary">
                {completed.length} dari {materialSections.length} bagian selesai dipelajari.
              </p>
            </div>
            <span className="text-lg font-bold text-primary-700">{percent}%</span>
          </div>
          <ProgressBar value={percent} className="mt-2" label="Progres materi" />
        </CardContent>
      </Card>

      <div className="grid gap-3 sm:grid-cols-2">
        {materialSections.map((section) => {
          const done = completed.includes(section.id)
          return (
            <Link
              key={section.id}
              to={`/materi/${section.slug}`}
              className="group flex flex-col rounded-lg border border-line bg-surface p-4 shadow-card transition hover:-translate-y-0.5 hover:border-primary-100 hover:shadow-elevated"
            >
              <div className="flex items-start justify-between gap-2">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-600 text-sm font-bold text-white">
                  {section.number}
                </span>
                <Badge variant={done ? 'success' : 'neutral'}>{done ? 'Selesai' : 'Belum'}</Badge>
              </div>
              <h2 className="mt-2 text-sm font-bold leading-snug text-ink group-hover:underline">
                {section.title}
              </h2>
              <p className="mt-0.5 flex-1 text-xs leading-relaxed text-ink-muted">{section.description}</p>
              <span className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-primary-700">
                Buka materi
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </Link>
          )
        })}
      </div>

      <Card className="mt-4" variant="highlight">
        <CardContent className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <BookMarked className="h-4 w-4 text-accent-600" aria-hidden="true" />
            <p className="text-sm font-medium text-ink">Lihat ringkasan lengkap Modul Ajar, CP, rubrik, dan asesmen.</p>
          </div>
          <Button asChild size="sm" variant="accent">
            <Link to="/modul">Buka Modul Ajar</Link>
          </Button>
        </CardContent>
      </Card>

      <div className="mt-4">
        <FlashcardDeck masteredCardIds={mastered} />
      </div>
    </>
  )
}
