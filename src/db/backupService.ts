import { ACTIVE_PROFILE_KEY, APP_ID, SCHEMA_VERSION } from '@/utils/constants'
import {
  db,
  ensureDefaultProfile,
  type EvaluationAttemptRecord,
  type GameProgressRecord,
  type LearningProgressRecord,
  type ProfileRecord,
  type ReflectionRecord,
} from './database'
import { backupJsonSchema, type BackupJson } from './schemas'

export async function buildBackup(): Promise<BackupJson> {
  const [profiles, learningProgress, evaluationAttempts, reflections, gameProgress] = await Promise.all([
    db.profiles.toArray(),
    db.learningProgress.toArray(),
    db.evaluationAttempts.toArray(),
    db.reflections.toArray(),
    db.gameProgress.toArray(),
  ])

  return {
    appId: APP_ID,
    schemaVersion: SCHEMA_VERSION,
    exportedAt: new Date().toISOString(),
    data: {
      profiles,
      learningProgress,
      evaluationAttempts,
      reflections,
      gameProgress,
    },
  }
}

export function buildBackupFilename(date = new Date()): string {
  return `nusaalam-backup-${date.toISOString().slice(0, 10)}.json`
}

export async function exportBackupFile(): Promise<string> {
  const backup = await buildBackup()
  const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' })
  const filename = buildBackupFilename()
  const url = URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = filename
  document.body.appendChild(anchor)
  anchor.click()
  anchor.remove()
  URL.revokeObjectURL(url)
  return filename
}

export interface ImportSummary {
  profiles: number
  learningProgress: number
  evaluationAttempts: number
  reflections: number
  gameProgress: number
}

export async function importBackup(raw: string): Promise<ImportSummary> {
  let parsed: unknown
  try {
    parsed = JSON.parse(raw)
  } catch {
    throw new Error('File bukan JSON yang valid.')
  }

  const result = backupJsonSchema.safeParse(parsed)
  if (!result.success) {
    throw new Error('Format backup tidak sesuai. Pastikan file berasal dari aplikasi NusaAlam.')
  }
  const backup = result.data

  await db.transaction(
    'rw',
    [db.profiles, db.learningProgress, db.evaluationAttempts, db.reflections, db.gameProgress],
    async () => {
      await Promise.all([
        db.profiles.clear(),
        db.learningProgress.clear(),
        db.evaluationAttempts.clear(),
        db.reflections.clear(),
        db.gameProgress.clear(),
      ])
      await db.profiles.bulkAdd(backup.data.profiles as ProfileRecord[])
      await db.learningProgress.bulkAdd(backup.data.learningProgress as LearningProgressRecord[])
      await db.evaluationAttempts.bulkAdd(backup.data.evaluationAttempts as EvaluationAttemptRecord[])
      await db.reflections.bulkAdd(backup.data.reflections as ReflectionRecord[])
      await db.gameProgress.bulkAdd((backup.data.gameProgress ?? []) as GameProgressRecord[])
    },
  )

  if (typeof window !== 'undefined') {
    window.localStorage.removeItem(ACTIVE_PROFILE_KEY)
  }
  await ensureDefaultProfile()

  return {
    profiles: backup.data.profiles.length,
    learningProgress: backup.data.learningProgress.length,
    evaluationAttempts: backup.data.evaluationAttempts.length,
    reflections: backup.data.reflections.length,
    gameProgress: (backup.data.gameProgress ?? []).length,
  }
}

export async function resetLocalData(): Promise<void> {
  await db.transaction('rw', db.tables, async () => {
    await Promise.all(db.tables.map((table) => table.clear()))
  })
  if (typeof window !== 'undefined') {
    window.localStorage.removeItem(ACTIVE_PROFILE_KEY)
  }
  await ensureDefaultProfile()
}
