import { z } from 'zod'
import { APP_ID } from '@/utils/constants'

export const profileSchema = z.object({
  studentName: z
    .string()
    .trim()
    .min(1, 'Nama siswa wajib diisi.')
    .max(80, 'Nama siswa maksimal 80 karakter.'),
  absentNumber: z.string().trim().max(20, 'Nomor absen maksimal 20 karakter.'),
  groupName: z.string().trim().min(1, 'Nama kelompok wajib diisi.').max(80),
  className: z.string().trim().min(1, 'Kelas wajib diisi.').max(20),
  members: z.tuple([z.string().max(80), z.string().max(80), z.string().max(80), z.string().max(80)]),
})

export type ProfileFormValues = z.infer<typeof profileSchema>

export const evaluationSubmitSchema = z.object({
  studentName: z.string().trim().min(1, 'Nama peserta wajib diisi.').max(80),
  absentNumber: z.string().trim().max(20),
  dateLabel: z.string().trim().min(1, 'Tanggal wajib diisi.').max(80),
  mcqAnswers: z.record(z.string(), z.enum(['A', 'B', 'C', 'D'])),
  essayAnswers: z.record(z.string(), z.string().max(2000)),
})

export type EvaluationSubmitValues = z.infer<typeof evaluationSubmitSchema>

export const essayScoresSchema = z.object({
  q1: z.coerce.number().min(0).max(10),
  q2: z.coerce.number().min(0).max(10),
})

const isoString = z.string().min(1).max(60)

export const profileRecordSchema = z.object({
  id: z.number().int().optional(),
  studentName: z.string().min(1).max(100),
  absentNumber: z.string().max(20).default(''),
  groupName: z.string().min(1).max(100),
  className: z.string().min(1).max(20),
  members: z.array(z.string().max(100)).length(4),
  updatedAt: isoString,
})

export const learningProgressRecordSchema = z.object({
  id: z.string().min(1).max(100),
  completed: z.boolean(),
  masteredCardIds: z.array(z.string().max(100)).default([]),
  updatedAt: isoString,
})

export const reflectionRecordSchema = z.object({
  id: z.enum(['student', 'teacher']),
  answers: z.array(z.string().max(5000)).length(3),
  updatedAt: isoString,
})

export const evaluationAttemptRecordSchema = z.object({
  id: z.number().int().optional(),
  studentName: z.string().min(1).max(100),
  absentNumber: z.string().max(20).default(''),
  dateLabel: z.string().max(80).default(''),
  mcqAnswers: z.record(z.string(), z.enum(['A', 'B', 'C', 'D'])),
  essayAnswers: z.record(z.string(), z.string().max(5000)),
  mcqScore: z.number().min(0).max(80),
  essayScores: essayScoresSchema,
  totalScore: z.number().min(0).max(100),
  status: z.enum(['in_progress', 'submitted', 'graded']).optional(),
  isEssayGraded: z.boolean().optional(),
  feedback: z.string().max(2000).optional(),
  submittedAt: z.string().max(60).default(''),
  updatedAt: isoString.optional(),
  gradedAt: isoString.optional(),
})

export const gameProgressRecordSchema = z.object({
  id: z.string().min(1).max(100),
  profileId: z.number().int(),
  gameKey: z.enum(['wheel', 'detective', 'matching', 'quiz']),
  bestStars: z.number().int().min(0).max(3),
  bestScore: z.number().min(0).max(100),
  plays: z.number().int().min(1),
  lastPlayedAt: isoString,
  updatedAt: isoString,
})

export const backupJsonSchema = z.object({
  appId: z.literal(APP_ID),
  schemaVersion: z.number().int().min(1),
  exportedAt: z.string(),
  data: z.object({
    profiles: z.array(profileRecordSchema),
    learningProgress: z.array(learningProgressRecordSchema),
    // Data LKPD dari backup lama diterima lalu dibuang (fitur sudah dihentikan).
    lkpd1Submissions: z.array(z.any()).optional(),
    lkpd2Submissions: z.array(z.any()).optional(),
    clippingWorks: z.array(z.any()).optional(),
    evaluationAttempts: z.array(evaluationAttemptRecordSchema),
    reflections: z.array(reflectionRecordSchema),
    gameProgress: z.array(gameProgressRecordSchema).optional(),
  }),
})

export type BackupJson = z.infer<typeof backupJsonSchema>
