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

export const MAX_BACKUP_BYTES = 5 * 1024 * 1024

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

export function parseBackupText(text: string): BackupJson {
  if (new Blob([text]).size > MAX_BACKUP_BYTES) {
    throw new Error('Ukuran file melebihi batas 5 MB.')
  }

  let parsed: unknown
  try {
    parsed = JSON.parse(text)
  } catch {
    throw new Error('File bukan JSON yang valid.')
  }

  const result = backupJsonSchema.safeParse(parsed)
  if (!result.success) {
    const issues = result.error.issues
      .slice(0, 5)
      .map((issue) => `${issue.path.join('.') || 'root'}: ${issue.message}`)
    throw new Error(`Format backup tidak sesuai. ${issues.join('; ')}`)
  }
  return result.data
}

export type ImportMode = 'merge' | 'replace'

export interface ImportSummary {
  mode: ImportMode
  added: number
  updated: number
  skipped: number
  profiles: number
}

interface MergeableRecord {
  id?: number | string
  updatedAt?: string
  submittedAt?: string
}

async function mergeStore(
  storeName: string,
  records: MergeableRecord[],
  summary: ImportSummary,
): Promise<void> {
  const table = db.table(storeName)
  for (const record of records) {
    if (record.id === undefined) continue
    const existing = (await table.get(record.id)) as MergeableRecord | undefined
    if (!existing) {
      await table.add(record)
      summary.added += 1
      continue
    }
    const incomingStamp = record.updatedAt ?? record.submittedAt ?? ''
    const existingStamp = existing.updatedAt ?? existing.submittedAt ?? ''
    if (incomingStamp > existingStamp) {
      await table.put(record)
      summary.updated += 1
    } else {
      summary.skipped += 1
    }
  }
}

export async function importBackup(raw: string, mode: ImportMode = 'replace'): Promise<ImportSummary> {
  const backup = parseBackupText(raw)
  const now = new Date().toISOString()

  const profiles = backup.data.profiles as ProfileRecord[]
  const learningProgress = backup.data.learningProgress as LearningProgressRecord[]
  const reflections = backup.data.reflections as ReflectionRecord[]
  const gameProgress = (backup.data.gameProgress ?? []) as GameProgressRecord[]
  const attempts = backup.data.evaluationAttempts.map((attempt) => ({
    ...attempt,
    status: attempt.status ?? (attempt.isEssayGraded ? 'graded' : 'submitted'),
    updatedAt: attempt.updatedAt ?? attempt.submittedAt ?? now,
  })) as EvaluationAttemptRecord[]

  const summary: ImportSummary = { mode, added: 0, updated: 0, skipped: 0, profiles: profiles.length }

  await db.transaction(
    'rw',
    [db.profiles, db.learningProgress, db.evaluationAttempts, db.reflections, db.gameProgress],
    async () => {
      if (mode === 'replace') {
        await Promise.all([
          db.profiles.clear(),
          db.learningProgress.clear(),
          db.evaluationAttempts.clear(),
          db.reflections.clear(),
          db.gameProgress.clear(),
        ])
        await db.profiles.bulkPut(profiles)
        await db.learningProgress.bulkPut(learningProgress)
        await db.evaluationAttempts.bulkPut(attempts)
        await db.reflections.bulkPut(reflections)
        await db.gameProgress.bulkPut(gameProgress)
        summary.added =
          profiles.length + learningProgress.length + attempts.length + reflections.length + gameProgress.length
        return
      }

      await mergeStore('profiles', profiles, summary)
      await mergeStore('learningProgress', learningProgress, summary)
      await mergeStore('evaluationAttempts', attempts, summary)
      await mergeStore('reflections', reflections, summary)
      await mergeStore('gameProgress', gameProgress, summary)
    },
  )

  if (typeof window !== 'undefined') {
    window.localStorage.removeItem(ACTIVE_PROFILE_KEY)
  }
  await ensureDefaultProfile()
  return summary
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
