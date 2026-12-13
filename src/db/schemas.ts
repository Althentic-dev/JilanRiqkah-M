import { z } from 'zod'
import { APP_ID } from '@/utils/constants'

export const sdaOriginSchema = z.enum(['hayati', 'non-hayati'])
export const sdaRenewabilitySchema = z.enum(['dapat-diperbarui', 'tidak-dapat-diperbarui'])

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

export const lkpd1Schema = z.object({
  groupName: z.string().max(80),
  classDate: z.string().max(80),
  members: z.tuple([z.string().max(80), z.string().max(80), z.string().max(80), z.string().max(80)]),
  activityA: z.record(
    z.string(),
    z.object({
      origin: sdaOriginSchema.optional(),
      renewability: sdaRenewabilitySchema.optional(),
    }),
  ),
  activityB: z
    .array(
      z.object({
        no: z.number().int().min(1).max(3),
        item: z.string().max(200),
        source: z.string().max(200),
        nature: z.string().max(200),
      }),
    )
    .length(3),
  activityC: z.object({
    q1: z.string().max(1000),
    q2: z.string().max(1000),
  }),
})

export const lkpd2Schema = z.object({
  groupName: z.string().max(80),
  classDate: z.string().max(80),
  activityA: z.object({
    q1: z.string().max(1000),
    q2: z.string().max(1000),
  }),
  activityB: z.record(z.string(), z.enum(['a', 'b', 'c', ''])),
  activityC: z.tuple([z.string().max(300), z.string().max(300), z.string().max(300)]),
})

export const clippingSchema = z.object({
  studentName: z.string().max(80),
  classDate: z.string().max(80),
  hayatiImageDataUrl: z.string(),
  hayatiDescription: z.string().max(1000),
  nonHayatiImageDataUrl: z.string(),
  nonHayatiDescription: z.string().max(1000),
  selfRubricCategoryScore: z.number().int().min(1).max(4).optional(),
  selfRubricNeatnessScore: z.number().int().min(1).max(4).optional(),
})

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
    lkpd1Submissions: z.array(z.any()),
    lkpd2Submissions: z.array(z.any()),
    clippingWorks: z.array(z.any()),
    evaluationAttempts: z.array(z.any()),
    reflections: z.array(z.any()),
  }),
})

export type BackupJson = z.infer<typeof backupJsonSchema>
