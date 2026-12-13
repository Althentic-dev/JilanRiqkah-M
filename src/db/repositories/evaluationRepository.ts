import { computeEssayTotal, computeTotalScore, clampEssayScore } from '@/utils/scoring'
import { db, type EvaluationAttemptRecord } from '../database'

export interface AttemptIdentity {
  studentName: string
  absentNumber: string
  dateLabel: string
}

export interface AttemptAnswers {
  mcqAnswers: Record<number, 'A' | 'B' | 'C' | 'D'>
  essayAnswers: Record<number, string>
}

export async function getInProgressAttempt(): Promise<EvaluationAttemptRecord | undefined> {
  return db.evaluationAttempts.where('status').equals('in_progress').last()
}

export async function getOrCreateAttempt(identity: AttemptIdentity): Promise<EvaluationAttemptRecord> {
  const existing = await getInProgressAttempt()
  const now = new Date().toISOString()
  if (existing?.id !== undefined) {
    await db.evaluationAttempts.update(existing.id, { ...identity, updatedAt: now })
    const updated = await db.evaluationAttempts.get(existing.id)
    if (updated) return updated
  }

  const id = await db.evaluationAttempts.add({
    ...identity,
    mcqAnswers: {},
    essayAnswers: {},
    mcqScore: 0,
    essayScores: { q1: 0, q2: 0 },
    totalScore: 0,
    status: 'in_progress',
    submittedAt: '',
    updatedAt: now,
  })
  const created = await db.evaluationAttempts.get(id)
  if (!created) throw new Error('Gagal membuat percobaan evaluasi.')
  return created
}

export async function saveAttemptAnswers(id: number, answers: AttemptAnswers): Promise<void> {
  await db.evaluationAttempts.update(id, { ...answers, updatedAt: new Date().toISOString() })
}

export async function submitAttempt(
  id: number,
  mcqScore: number,
): Promise<EvaluationAttemptRecord | undefined> {
  const now = new Date().toISOString()
  await db.evaluationAttempts.update(id, {
    mcqScore,
    totalScore: mcqScore,
    status: 'submitted',
    submittedAt: now,
    updatedAt: now,
  })
  return db.evaluationAttempts.get(id)
}

export async function gradeEssay(
  id: number,
  q1: number,
  q2: number,
  feedback?: string,
): Promise<EvaluationAttemptRecord | undefined> {
  const attempt = await db.evaluationAttempts.get(id)
  if (!attempt) return undefined
  const essayScores = { q1: clampEssayScore(q1), q2: clampEssayScore(q2) }
  const now = new Date().toISOString()
  await db.evaluationAttempts.update(id, {
    essayScores,
    totalScore: computeTotalScore(attempt.mcqScore, computeEssayTotal(essayScores.q1, essayScores.q2)),
    status: 'graded',
    feedback,
    gradedAt: now,
    updatedAt: now,
  })
  return db.evaluationAttempts.get(id)
}

export async function listAttempts(): Promise<EvaluationAttemptRecord[]> {
  const attempts = await db.evaluationAttempts.toArray()
  return attempts.sort((a, b) => (b.submittedAt || b.updatedAt).localeCompare(a.submittedAt || a.updatedAt))
}

export async function listFinishedAttempts(): Promise<EvaluationAttemptRecord[]> {
  return (await listAttempts()).filter((attempt) => attempt.status !== 'in_progress')
}

export async function getLatestFinishedAttempt(): Promise<EvaluationAttemptRecord | undefined> {
  const attempts = await listFinishedAttempts()
  return attempts[0]
}

export async function deleteAttempt(id: number): Promise<void> {
  await db.evaluationAttempts.delete(id)
}
