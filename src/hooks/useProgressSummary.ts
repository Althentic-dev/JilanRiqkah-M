import { useLiveQuery } from 'dexie-react-hooks'
import { db } from '@/db/database'
import { FLASHCARDS_PROGRESS_ID } from '@/db/repositories/progressRepository'
import { computeProgressSummary, type ProgressSummary } from '@/utils/progress'

export function useProgressSummary(): ProgressSummary | undefined {
  return useLiveQuery(async () => {
    const [progress, attemptCount, studentReflection] = await Promise.all([
      db.learningProgress.toArray(),
      db.evaluationAttempts.count(),
      db.reflections.get('student'),
    ])

    return computeProgressSummary({
      completedMaterialIds: progress.filter((item) => item.completed).map((item) => item.id),
      masteredCardIds:
        progress.find((item) => item.id === FLASHCARDS_PROGRESS_ID)?.masteredCardIds ?? [],
      evaluationAttempts: attemptCount,
      studentReflectionSaved: Boolean(studentReflection),
    })
  }, [], undefined)
}
