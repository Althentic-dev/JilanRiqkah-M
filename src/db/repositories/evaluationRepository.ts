import { computeEssayTotal, computeTotalScore, clampEssayScore } from '@/utils/scoring'
import { db, type EvaluationAttemptRecord } from '../database'

export type EvaluationAttemptDraft = Omit<EvaluationAttemptRecord, 'id' | 'submittedAt'>

export async function addAttempt(draft: EvaluationAttemptDraft): Promise<number> {
  return db.evaluationAttempts.add({ ...draft, submittedAt: new Date().toISOString() })
}

export async function listAttempts(): Promise<EvaluationAttemptRecord[]> {
  return db.evaluationAttempts.orderBy('submittedAt').reverse().toArray()
}

export async function gradeEssay(
  id: number,
  q1: number,
  q2: number,
): Promise<EvaluationAttemptRecord | undefined> {
  const attempt = await db.evaluationAttempts.get(id)
  if (!attempt) return undefined
  const essayScores = { q1: clampEssayScore(q1), q2: clampEssayScore(q2) }
  const totalScore = computeTotalScore(attempt.mcqScore, computeEssayTotal(essayScores.q1, essayScores.q2))
  await db.evaluationAttempts.update(id, { essayScores, totalScore, isEssayGraded: true })
  return db.evaluationAttempts.get(id)
}

export async function deleteAttempt(id: number): Promise<void> {
  await db.evaluationAttempts.delete(id)
}
