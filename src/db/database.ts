import Dexie, { type Table } from 'dexie'
import type { GameKey } from '@/data/types'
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
  status: 'in_progress' | 'submitted' | 'graded'
  feedback?: string
  submittedAt: string
  updatedAt: string
  gradedAt?: string
}

export interface ReflectionRecord {
  id: 'student' | 'teacher'
  answers: [string, string, string]
  updatedAt: string
}

export interface GameProgressRecord {
  id: string
  profileId: number
  gameKey: GameKey
  bestStars: number
  bestScore: number
  plays: number
  lastPlayedAt: string
  updatedAt: string
}

export class NusaAlamDatabase extends Dexie {
  profiles!: Table<ProfileRecord, number>
  learningProgress!: Table<LearningProgressRecord, string>
  evaluationAttempts!: Table<EvaluationAttemptRecord, number>
  reflections!: Table<ReflectionRecord, string>
  gameProgress!: Table<GameProgressRecord, string>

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

    // v2: fitur LKPD dihentikan. Tabel lama dihapus dari IndexedDB setelah migrasi.
    this.version(2).stores({
      lkpd1Submissions: null,
      lkpd2Submissions: null,
      clippingWorks: null,
    })

    // v3: koleksi bintang Media Digital.
    this.version(3).stores({
      gameProgress: 'id, profileId, gameKey, bestStars, updatedAt',
    })

    // v4: status attempt evaluasi (in_progress, submitted, graded) dan umpan balik guru.
    this.version(4)
      .stores({
        evaluationAttempts: '++id, submittedAt, totalScore, status',
      })
      .upgrade(async (transaction) => {
        await transaction
          .table('evaluationAttempts')
          .toCollection()
          .modify((row: { status?: string; isEssayGraded?: boolean; submittedAt?: string; updatedAt?: string }) => {
            if (!row.status) row.status = row.isEssayGraded ? 'graded' : 'submitted'
            if (!row.updatedAt) row.updatedAt = row.submittedAt ?? new Date().toISOString()
          })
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
