import { CircleCheck, Sparkles } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { PageHeader } from '@/components/common/PageHeader'
import { LessonFooter } from '@/components/learning/LessonFooter'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Card, CardContent } from '@/components/ui/Card'
import { getMaterialBySlug, materialSections } from '@/data/learningMaterials'
import { useLearningProgress } from '@/hooks/useLearningProgress'
import { NotFoundPage } from '@/features/NotFoundPage'
import { MaterialSectionContent } from './MaterialSectionContent'

export function MaterialDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const section = slug ? getMaterialBySlug(slug) : undefined
  const progress = useLearningProgress()

  if (!section) return <NotFoundPage />

  const index = materialSections.findIndex((item) => item.id === section.id)
  const prev = materialSections[index - 1]
  const next = materialSections[index + 1]
  const completed = progress?.completedMaterialIds.includes(section.id) ?? false

  return (
    <>
      <PageHeader
        eyebrow={`Materi ${section.number} dari ${materialSections.length}`}
        title={section.title}
        description={section.description}
        breadcrumbs={[
          { label: 'Beranda', to: '/belajar' },
          { label: 'Materi', to: '/materi' },
          { label: section.title },
        ]}
        actions={
          completed ? (
            <Badge variant="success">
              <CircleCheck className="h-3 w-3" aria-hidden="true" />
              Selesai
            </Badge>
          ) : (
            <Badge variant="neutral">Belum selesai</Badge>
          )
        }
      />

      <Card>
        <CardContent>
          <MaterialSectionContent sectionId={section.id} />
        </CardContent>
      </Card>

      <LessonFooter
        contentKey={section.id}
        completed={completed}
        nextTo={next ? `/materi/${next.slug}` : '/evaluasi'}
        nextLabel={next ? next.title : 'Evaluasi Sumatif'}
        prevTo={prev ? `/materi/${prev.slug}` : '/materi'}
        prevLabel={prev ? prev.title : 'Daftar materi'}
      />

      <Card className="mt-4" variant="highlight">
        <CardContent className="flex flex-wrap items-center justify-between gap-2">
          <p className="flex items-center gap-2 text-sm font-medium text-ink">
            <Sparkles className="h-4 w-4 text-accent-600" aria-hidden="true" />
            Ingin latihan kartu benda alam?
          </p>
          <Button asChild size="sm" variant="accent">
            <Link to="/materi">Buka Flashcards</Link>
          </Button>
        </CardContent>
      </Card>
    </>
  )
}
