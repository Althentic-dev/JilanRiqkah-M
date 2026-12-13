import Dexie from 'dexie'
import { afterEach, describe, expect, it } from 'vitest'
import { NusaAlamDatabase } from '@/db/database'

const TEST_DB = 'NusaAlamDB-migration-test'

describe('migrasi database v1 ke v2 (penghapusan LKPD)', () => {
  afterEach(async () => {
    await Dexie.delete(TEST_DB)
  })

  it('menghapus tabel LKPD dan mempertahankan data lain', async () => {
    const legacy = new Dexie(TEST_DB)
    legacy.version(1).stores({
      profiles: '++id, updatedAt',
      learningProgress: 'id, completed',
      lkpd1Submissions: 'id, updatedAt',
      lkpd2Submissions: 'id, updatedAt',
      clippingWorks: 'id, updatedAt',
      evaluationAttempts: '++id, submittedAt, totalScore',
      reflections: 'id, updatedAt',
    })
    await legacy.open()
    await legacy.table('lkpd1Submissions').put({ id: 'lkpd-1', updatedAt: '2026-01-01T00:00:00.000Z' })
    await legacy.table('lkpd2Submissions').put({ id: 'lkpd-2', updatedAt: '2026-01-01T00:00:00.000Z' })
    await legacy.table('clippingWorks').put({ id: 'lkpd-3', updatedAt: '2026-01-01T00:00:00.000Z' })
    await legacy.table('learningProgress').put({
      id: 'flashcards',
      completed: true,
      masteredCardIds: ['pohon-jati'],
      updatedAt: '2026-01-01T00:00:00.000Z',
    })
    await legacy.table('reflections').put({
      id: 'student',
      answers: ['a', 'b', 'c'],
      updatedAt: '2026-01-01T00:00:00.000Z',
    })
    legacy.close()

    const upgraded = new NusaAlamDatabase(TEST_DB)
    await upgraded.open()

    expect(upgraded.tables.map((table) => table.name).sort()).toEqual([
      'evaluationAttempts',
      'gameProgress',
      'learningProgress',
      'profiles',
      'reflections',
    ])
    expect((await upgraded.learningProgress.get('flashcards'))?.masteredCardIds).toEqual(['pohon-jati'])
    expect((await upgraded.reflections.get('student'))?.answers).toEqual(['a', 'b', 'c'])
    upgraded.close()
  })
})
