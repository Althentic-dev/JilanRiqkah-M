import { ACTIVE_PROFILE_KEY, APP_ID, SCHEMA_VERSION } from '@/utils/constants'
import {
  db,
  ensureDefaultProfile,
  type ClippingWorkRecord,
  type EvaluationAttemptRecord,
  type LearningProgressRecord,
  type Lkpd1SubmissionRecord,
  type Lkpd2SubmissionRecord,
  type ProfileRecord,
  type ReflectionRecord,
} from './database'
import { backupJsonSchema, type BackupJson } from './schemas'

export async function buildBackup(): Promise<BackupJson> {
  const [profiles, learningProgress, lkpd1Submissions, lkpd2Submissions, clippingWorks, evaluationAttempts, reflections] =
    await Promise.all([
      db.profiles.toArray(),
      db.learningProgress.toArray(),
      db.lkpd1Submissions.toArray(),
      db.lkpd2Submissions.toArray(),
      db.clippingWorks.toArray(),
      db.evaluationAttempts.toArray(),
      db.reflections.toArray(),
    ])

  return {
    appId: APP_ID,
    schemaVersion: SCHEMA_VERSION,
    exportedAt: new Date().toISOString(),
    data: {
      profiles,
      learningProgress,
      lkpd1Submissions,
      lkpd2Submissions,
      clippingWorks,
      evaluationAttempts,
      reflections,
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
  lkpd1Submissions: number
  lkpd2Submissions: number
  clippingWorks: number
  evaluationAttempts: number
  reflections: number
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
    [
      db.profiles,
      db.learningProgress,
      db.lkpd1Submissions,
      db.lkpd2Submissions,
      db.clippingWorks,
      db.evaluationAttempts,
      db.reflections,
    ],
    async () => {
      await Promise.all([
        db.profiles.clear(),
        db.learningProgress.clear(),
        db.lkpd1Submissions.clear(),
        db.lkpd2Submissions.clear(),
        db.clippingWorks.clear(),
        db.evaluationAttempts.clear(),
        db.reflections.clear(),
      ])
      await db.profiles.bulkAdd(backup.data.profiles as ProfileRecord[])
      await db.learningProgress.bulkAdd(backup.data.learningProgress as LearningProgressRecord[])
      await db.lkpd1Submissions.bulkAdd(backup.data.lkpd1Submissions as Lkpd1SubmissionRecord[])
      await db.lkpd2Submissions.bulkAdd(backup.data.lkpd2Submissions as Lkpd2SubmissionRecord[])
      await db.clippingWorks.bulkAdd(backup.data.clippingWorks as ClippingWorkRecord[])
      await db.evaluationAttempts.bulkAdd(backup.data.evaluationAttempts as EvaluationAttemptRecord[])
      await db.reflections.bulkAdd(backup.data.reflections as ReflectionRecord[])
    },
  )

  if (typeof window !== 'undefined') {
    window.localStorage.removeItem(ACTIVE_PROFILE_KEY)
  }
  await ensureDefaultProfile()

  return {
    profiles: backup.data.profiles.length,
    learningProgress: backup.data.learningProgress.length,
    lkpd1Submissions: backup.data.lkpd1Submissions.length,
    lkpd2Submissions: backup.data.lkpd2Submissions.length,
    clippingWorks: backup.data.clippingWorks.length,
    evaluationAttempts: backup.data.evaluationAttempts.length,
    reflections: backup.data.reflections.length,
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
