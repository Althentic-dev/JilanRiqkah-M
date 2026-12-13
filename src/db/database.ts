import Dexie, { type Table } from 'dexie'
import type { SdaOrigin, SdaRenewability } from '@/data/types'
import { ACTIVE_PROFILE_KEY, DB_NAME } from '@/utils/constants'

export interface ProfileRecord {
  id?: number
  studentName: string
  absentNumber: string
  groupName: string
  className: string
  members: [string, string, string, string]
  updatedAt: string
}

export interface LearningProgressRecord {
  id: string
  completed: boolean
  masteredCardIds: string[]
  updatedAt: string
}

export interface Lkpd1SubmissionRecord {
  id: 'lkpd-1'
  groupName: string
  classDate: string
  members: [string, string, string, string]
  activityA: Record<string, { origin?: SdaOrigin; renewability?: SdaRenewability }>
  activityB: Array<{ no: number; item: string; source: string; nature: string }>
  activityC: { q1: string; q2: string }
  checkedScoreA?: number
  updatedAt: string
}

export interface Lkpd2SubmissionRecord {
  id: 'lkpd-2'
  groupName: string
  classDate: string
  activityA: { q1: string; q2: string }
  activityB: Record<string, 'a' | 'b' | 'c' | ''>
  activityC: [string, string, string]
  checkedScoreB?: number
  updatedAt: string
}

export interface ClippingWorkRecord {
  id: 'lkpd-3'
  studentName: string
  classDate: string
  hayatiImageDataUrl: string
  hayatiDescription: string
  nonHayatiImageDataUrl: string
  nonHayatiDescription: string
  selfRubricCategoryScore?: number
  selfRubricNeatnessScore?: number
  updatedAt: string
}

export interface EvaluationAttemptRecord {
  id?: number
  studentName: string
  absentNumber: string
  dateLabel: string
  mcqAnswers: Record<number, 'A' | 'B' | 'C' | 'D'>
  essayAnswers: Record<number, string>
  mcqScore: number
  essayScores: { q1: number; q2: number }
  totalScore: number
  isEssayGraded: boolean
  submittedAt: string
}

export interface ReflectionRecord {
  id: 'student' | 'teacher'
  answers: [string, string, string]
  updatedAt: string
}

export class NusaAlamDatabase extends Dexie {
  profiles!: Table<ProfileRecord, number>
  learningProgress!: Table<LearningProgressRecord, string>
  lkpd1Submissions!: Table<Lkpd1SubmissionRecord, string>
  lkpd2Submissions!: Table<Lkpd2SubmissionRecord, string>
  clippingWorks!: Table<ClippingWorkRecord, string>
  evaluationAttempts!: Table<EvaluationAttemptRecord, number>
  reflections!: Table<ReflectionRecord, string>

  constructor(name = DB_NAME) {
    super(name)
    this.version(1).stores({
      profiles: '++id, updatedAt',
      learningProgress: 'id, completed',
      lkpd1Submissions: 'id, updatedAt',
      lkpd2Submissions: 'id, updatedAt',
      clippingWorks: 'id, updatedAt',
      evaluationAttempts: '++id, submittedAt, totalScore',
      reflections: 'id, updatedAt',
    })
  }
}

export const db = new NusaAlamDatabase()

function readActiveProfileId(): number | null {
  if (typeof window === 'undefined') return null
  const raw = window.localStorage.getItem(ACTIVE_PROFILE_KEY)
  if (!raw) return null
  const parsed = Number(raw)
  return Number.isFinite(parsed) ? parsed : null
}

export function setActiveProfileId(id: number) {
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(ACTIVE_PROFILE_KEY, String(id))
  }
}

let ensureProfilePromise: Promise<ProfileRecord> | null = null

async function createOrLoadDefaultProfile(): Promise<ProfileRecord> {
  const activeId = readActiveProfileId()
  if (activeId !== null) {
    const active = await db.profiles.get(activeId)
    if (active) return active
  }

  const first = await db.profiles.orderBy('updatedAt').first()
  if (first) {
    if (first.id !== undefined) setActiveProfileId(first.id)
    return first
  }

  const now = new Date().toISOString()
  const id = await db.profiles.add({
    studentName: 'Siswa Kelas IV',
    absentNumber: '',
    groupName: 'Kelompok 1',
    className: 'IV',
    members: ['', '', '', ''],
    updatedAt: now,
  })
  setActiveProfileId(id)
  const created = await db.profiles.get(id)
  if (!created) throw new Error('Gagal membuat profil default')
  return created
}

export function ensureDefaultProfile(): Promise<ProfileRecord> {
  if (!ensureProfilePromise) {
    ensureProfilePromise = createOrLoadDefaultProfile().finally(() => {
      ensureProfilePromise = null
    })
  }
  return ensureProfilePromise
}

export async function resetDatabase(): Promise<void> {
  await db.delete()
  await db.open()
}
