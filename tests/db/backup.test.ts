import { beforeEach, describe, expect, it } from 'vitest'
import { buildBackup, importBackup, parseBackupText, resetLocalData } from '@/db/backupService'
import { db } from '@/db/database'
import { resetTestDatabase } from '../helpers/db'

async function seed(): Promise<void> {
  const now = new Date().toISOString()
  await db.profiles.add({
    studentName: 'Jilan',
    absentNumber: '1',
    groupName: 'Kelompok 1',
    className: 'IV',
    members: ['A', 'B', 'C', 'D'],
    updatedAt: now,
  })
  await db.learningProgress.put({
    id: 'materi-1',
    completed: true,
    masteredCardIds: [],
    updatedAt: now,
  })
  await db.reflections.put({ id: 'student', answers: ['a', 'b', 'c'], updatedAt: now })
  await db.gameProgress.put({
    id: '1:quiz',
    profileId: 1,
    gameKey: 'quiz',
    bestStars: 2,
    bestScore: 80,
    plays: 1,
    lastPlayedAt: now,
    updatedAt: now,
  })
}

describe('backupService', () => {
  beforeEach(async () => {
    await resetTestDatabase()
  })

  it('ekspor lalu impor replace memulihkan seluruh data', async () => {
    await seed()
    const backup = await buildBackup()
    expect(backup.schemaVersion).toBe(3)
    expect(backup.data.gameProgress).toHaveLength(1)

    await resetLocalData()
    expect(await db.learningProgress.count()).toBe(0)

    const summary = await importBackup(JSON.stringify(backup), 'replace')
    expect(summary.mode).toBe('replace')
    expect(await db.learningProgress.get('materi-1')).toMatchObject({ completed: true })
    expect(await db.gameProgress.get('1:quiz')).toMatchObject({ bestStars: 2 })
    expect((await db.reflections.get('student'))?.answers).toEqual(['a', 'b', 'c'])
  })

  it('merge mempertahankan record lokal yang lebih baru dan menambah yang hilang', async () => {
    await seed()
    const backup = await buildBackup()

    await db.learningProgress.put({
      id: 'materi-1',
      completed: false,
      masteredCardIds: [],
      updatedAt: '2999-01-01T00:00:00.000Z',
    })
    await db.reflections.delete('student')

    const summary = await importBackup(JSON.stringify(backup), 'merge')
    expect(summary.mode).toBe('merge')
    expect((await db.learningProgress.get('materi-1'))?.completed).toBe(false)
    expect(await db.reflections.get('student')).toBeTruthy()
    expect(summary.added).toBeGreaterThanOrEqual(1)
    expect(summary.skipped).toBeGreaterThanOrEqual(1)
  })

  it('menolak JSON rusak, appId salah, dan record tidak valid', async () => {
    expect(() => parseBackupText('{bukan json')).toThrow('bukan JSON')

    const backup = await buildBackup()
    expect(() => parseBackupText(JSON.stringify({ ...backup, appId: 'aplikasi-lain' }))).toThrow(
      'Format backup tidak sesuai',
    )

    const invalidRecord = {
      ...backup,
      data: {
        ...backup.data,
        learningProgress: [{ id: 'x', completed: 'bukan boolean', updatedAt: 'now' }],
      },
    }
    expect(() => parseBackupText(JSON.stringify(invalidRecord))).toThrow('Format backup tidak sesuai')
  })

  it('menerima backup lama yang masih berisi data LKPD lalu mengabaikannya', async () => {
    await seed()
    const backup = await buildBackup()
    const legacy = {
      ...backup,
      data: {
        ...backup.data,
        lkpd1Submissions: [{ id: 'lkpd-1' }],
        lkpd2Submissions: [{ id: 'lkpd-2' }],
        clippingWorks: [{ id: 'lkpd-3' }],
      },
    }
    const parsed = parseBackupText(JSON.stringify(legacy))
    expect(parsed.data.lkpd1Submissions).toHaveLength(1)
    const summary = await importBackup(JSON.stringify(legacy), 'replace')
    expect(summary.added).toBeGreaterThan(0)
  })
})
