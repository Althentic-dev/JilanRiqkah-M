import { db, type LearningProgressRecord } from '../database'

export const FLASHCARDS_PROGRESS_ID = 'flashcards'

async function upsertProgress(
  id: string,
  patch: Partial<Pick<LearningProgressRecord, 'completed' | 'masteredCardIds'>>,
): Promise<LearningProgressRecord> {
  return db.transaction('rw', db.learningProgress, async () => {
    const existing = await db.learningProgress.get(id)
    const next: LearningProgressRecord = {
      id,
      completed: patch.completed ?? existing?.completed ?? false,
      masteredCardIds: patch.masteredCardIds ?? existing?.masteredCardIds ?? [],
      updatedAt: new Date().toISOString(),
    }
    await db.learningProgress.put(next)
    return next
  })
}

export async function markMaterialCompleted(materialId: string, completed = true) {
  return upsertProgress(materialId, { completed })
}

export async function setFlashcardMastered(cardId: string, mastered: boolean) {
  const existing = await db.learningProgress.get(FLASHCARDS_PROGRESS_ID)
  const ids = new Set(existing?.masteredCardIds ?? [])
  if (mastered) ids.add(cardId)
  else ids.delete(cardId)
  return upsertProgress(FLASHCARDS_PROGRESS_ID, { masteredCardIds: [...ids] })
}

export async function listProgress(): Promise<LearningProgressRecord[]> {
  return db.learningProgress.toArray()
}
