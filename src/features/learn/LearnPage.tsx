import { BookOpen, Layers } from 'lucide-react'
import { PageHeader } from '@/components/common/PageHeader'
import { Badge } from '@/components/ui/Badge'
import { useLearningProgress } from '@/hooks/useLearningProgress'
import { materialSections } from '@/data/learningMaterials'
import { FlashcardDeck } from './FlashcardDeck'
import { MaterialExplorer } from './MaterialExplorer'

export function LearnPage() {
  const progress = useLearningProgress()
  const completed = progress?.completedMaterialIds ?? []
  const mastered = progress?.masteredCardIds ?? []

  return (
    <>
      <PageHeader
        eyebrow="Bahan Ajar"
        title="Materi & Flashcards SDA"
        description="Pelajari sumber daya alam hayati dan non-hayati, sifat ketersediaannya, pemanfaatan, dan upaya pelestarian."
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
      <div className="space-y-5">
        <MaterialExplorer completedIds={completed} />
        <FlashcardDeck masteredCardIds={mastered} />
      </div>
    </>
  )
}
