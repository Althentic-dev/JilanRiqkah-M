import { useLiveQuery } from 'dexie-react-hooks'
import { db } from '@/db/database'
import { FLASHCARDS_PROGRESS_ID } from '@/db/repositories/progressRepository'
import { computeProgressSummary, type ProgressSummary } from '@/utils/progress'

export function useProgressSummary(): ProgressSummary | undefined {
  return useLiveQuery(async () => {
    const [progress, lkpd1, lkpd2, attemptCount, studentReflection] = await Promise.all([
      db.learningProgress.toArray(),
      db.lkpd1Submissions.get('lkpd-1'),
      db.lkpd2Submissions.get('lkpd-2'),
      db.evaluationAttempts.count(),
      db.reflections.get('student'),
    ])

    return computeProgressSummary({
      completedMaterialIds: progress.filter((item) => item.completed).map((item) => item.id),
      masteredCardIds:
        progress.find((item) => item.id === FLASHCARDS_PROGRESS_ID)?.masteredCardIds ?? [],
      lkpd1Saved: Boolean(lkpd1),
      lkpd2Saved: Boolean(lkpd2),
      evaluationAttempts: attemptCount,
      studentReflectionSaved: Boolean(studentReflection),
    })
  }, [], undefined)
}
