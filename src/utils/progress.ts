import { flashcards } from '@/data/flashcardsData'
import { materialSections } from '@/data/learningMaterials'

export interface ProgressInput {
  completedMaterialIds: string[]
  masteredCardIds: string[]
  evaluationAttempts: number
  studentReflectionSaved: boolean
}

export interface Milestone {
  id: string
  label: string
  description: string
  completed: boolean
  to: string
}

export interface ProgressSummary {
  milestones: Milestone[]
  completedCount: number
  percent: number
}

export const FLASHCARDS_MASTERY_TARGET = 5

export function computeProgressSummary(input: ProgressInput): ProgressSummary {
  const materialsCompleted = materialSections.filter((section) =>
    input.completedMaterialIds.includes(section.id),
  ).length
  const masteredCards = input.masteredCardIds.length

  const milestones: Milestone[] = [
    {
      id: 'materi',
      label: 'Bahan Ajar',
      description: `${materialsCompleted}/${materialSections.length} bagian materi dipelajari`,
      completed: materialsCompleted === materialSections.length,
      to: '/materi',
    },
    {
      id: 'flashcards',
      label: 'Flashcards SDA',
      description: `${masteredCards}/${flashcards.length} kartu dipahami`,
      completed: masteredCards >= FLASHCARDS_MASTERY_TARGET,
      to: '/materi',
    },
    {
      id: 'evaluasi',
      label: 'Evaluasi Sumatif',
      description:
        input.evaluationAttempts > 0
          ? `${input.evaluationAttempts} percobaan selesai`
          : '10 pilihan ganda + 2 uraian',
      completed: input.evaluationAttempts > 0,
      to: '/evaluasi',
    },
    {
      id: 'refleksi',
      label: 'Refleksi Siswa',
      description: input.studentReflectionSaved ? 'Refleksi tersimpan' : 'Tuliskan 3 poin refleksimu',
      completed: input.studentReflectionSaved,
      to: '/refleksi',
    },
  ]

  const completedCount = milestones.filter((milestone) => milestone.completed).length
  const percent = Math.round((completedCount / milestones.length) * 100)

  return { milestones, completedCount, percent }
}
