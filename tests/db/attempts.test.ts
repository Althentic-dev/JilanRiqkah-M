import { beforeEach, describe, expect, it } from 'vitest'
import { db } from '@/db/database'
import {
  getInProgressAttempt,
  getOrCreateAttempt,
  gradeEssay,
  listFinishedAttempts,
  saveAttemptAnswers,
  submitAttempt,
} from '@/db/repositories/evaluationRepository'
import { resetTestDatabase } from '../helpers/db'

const identity = { studentName: 'Jilan', absentNumber: '1', dateLabel: '14 Desember 2026' }

describe('siklus attempt evaluasi', () => {
  beforeEach(async () => {
    await resetTestDatabase()
  })

  it('membuat, melanjutkan, mengirim, dan menilai uraian', async () => {
    const attempt = await getOrCreateAttempt(identity)
    expect(attempt.id).toBeDefined()
    expect(attempt.status).toBe('in_progress')
    expect(await getInProgressAttempt()).toMatchObject({ id: attempt.id })

    const resumed = await getOrCreateAttempt(identity)
    expect(resumed.id).toBe(attempt.id)
    expect(await db.evaluationAttempts.count()).toBe(1)

    await saveAttemptAnswers(attempt.id!, {
      mcqAnswers: { 1: 'A', 2: 'B' },
      essayAnswers: { 1: 'Jawaban uraian' },
    })
    await submitAttempt(attempt.id!, 80)

    const submitted = await db.evaluationAttempts.get(attempt.id!)
    expect(submitted?.status).toBe('submitted')
    expect(submitted?.mcqScore).toBe(80)
    expect(submitted?.totalScore).toBe(80)

    const graded = await gradeEssay(attempt.id!, 10, 10, 'Jawaban sudah tepat.')
    expect(graded?.status).toBe('graded')
    expect(graded?.totalScore).toBe(100)
    expect(graded?.feedback).toBe('Jawaban sudah tepat.')

    const finished = await listFinishedAttempts()
    expect(finished).toHaveLength(1)
    expect(finished[0].status).toBe('graded')
  })

  it('membatasi skor uraian pada 0 sampai 10', async () => {
    const attempt = await getOrCreateAttempt(identity)
    await submitAttempt(attempt.id!, 40)
    const graded = await gradeEssay(attempt.id!, 15, -3)
    expect(graded?.essayScores).toEqual({ q1: 10, q2: 0 })
    expect(graded?.totalScore).toBe(50)
  })
})
