import { describe, expect, it } from 'vitest'
import { backupJsonSchema } from '@/db/schemas'
import { APP_ID } from '@/utils/constants'

const validBackup = {
  appId: APP_ID,
  schemaVersion: 1,
  exportedAt: '2026-12-13T00:00:00.000Z',
  data: {
    profiles: [],
    learningProgress: [],
    lkpd1Submissions: [],
    lkpd2Submissions: [],
    clippingWorks: [],
    evaluationAttempts: [],
    reflections: [],
  },
}

describe('backupJsonSchema', () => {
  it('menerima backup valid', () => {
    const result = backupJsonSchema.safeParse(validBackup)
    expect(result.success).toBe(true)
  })

  it('menolak appId yang salah', () => {
    const result = backupJsonSchema.safeParse({ ...validBackup, appId: 'aplikasi-lain' })
    expect(result.success).toBe(false)
  })

  it('menolak schemaVersion bukan bilangan bulat positif', () => {
    expect(backupJsonSchema.safeParse({ ...validBackup, schemaVersion: 0 }).success).toBe(false)
    expect(backupJsonSchema.safeParse({ ...validBackup, schemaVersion: 1.5 }).success).toBe(false)
  })

  it('menolak data tabel yang hilang', () => {
    const { data, ...rest } = validBackup
    const incomplete = { ...rest, data: { ...data, reflections: undefined } }
    const result = backupJsonSchema.safeParse(incomplete)
    expect(result.success).toBe(false)
  })

  it('menolak file yang bukan object backup', () => {
    expect(backupJsonSchema.safeParse({}).success).toBe(false)
    expect(backupJsonSchema.safeParse(null).success).toBe(false)
  })
})
