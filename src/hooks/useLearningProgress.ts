import { useLiveQuery } from 'dexie-react-hooks'
import { db } from '@/db/database'
import { FLASHCARDS_PROGRESS_ID } from '@/db/repositories/progressRepository'

export interface LearningProgressSummary {
  completedMaterialIds: string[]
  masteredCardIds: string[]
}

export function useLearningProgress(): LearningProgressSummary | undefined {
  return useLiveQuery(async () => {
    const records = await db.learningProgress.toArray()
    return {
      completedMaterialIds: records.filter((record) => record.completed).map((record) => record.id),
      masteredCardIds:
        records.find((record) => record.id === FLASHCARDS_PROGRESS_ID)?.masteredCardIds ?? [],
    }
  }, [], undefined)
}
