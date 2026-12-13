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

export const backupJsonSchema = z.object({
  appId: z.literal(APP_ID),
  schemaVersion: z.number().int().min(1),
  exportedAt: z.string(),
  data: z.object({
    profiles: z.array(z.any()),
    learningProgress: z.array(z.any()),
    // Data LKPD dari backup lama diterima lalu dibuang (fitur sudah dihentikan).
    lkpd1Submissions: z.array(z.any()).optional(),
    lkpd2Submissions: z.array(z.any()).optional(),
    clippingWorks: z.array(z.any()).optional(),
    evaluationAttempts: z.array(z.any()),
    reflections: z.array(z.any()),
    gameProgress: z.array(z.any()).optional(),
  }),
})

export type BackupJson = z.infer<typeof backupJsonSchema>
