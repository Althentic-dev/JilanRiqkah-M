import { db, type ReflectionRecord } from '../database'

export type ReflectionId = 'student' | 'teacher'

export async function getReflection(id: ReflectionId): Promise<ReflectionRecord | undefined> {
  return db.reflections.get(id)
}

export async function saveReflection(
  id: ReflectionId,
  answers: [string, string, string],
): Promise<ReflectionRecord> {
  const record: ReflectionRecord = { id, answers, updatedAt: new Date().toISOString() }
  await db.reflections.put(record)
  return record
}
