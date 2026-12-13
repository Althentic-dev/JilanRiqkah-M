import { ACTIVE_PROFILE_KEY } from '@/utils/constants'
import { db, ensureDefaultProfile, setActiveProfileId, type ProfileRecord } from '../database'
import type { ProfileFormValues } from '../schemas'

export async function listProfiles(): Promise<ProfileRecord[]> {
  return db.profiles.orderBy('updatedAt').reverse().toArray()
}

export async function getActiveProfileRecord(): Promise<ProfileRecord | undefined> {
  const raw = typeof window !== 'undefined' ? window.localStorage.getItem(ACTIVE_PROFILE_KEY) : null
  const id = raw ? Number(raw) : Number.NaN
  if (Number.isFinite(id)) {
    const profile = await db.profiles.get(id)
    if (profile) return profile
  }
  const first = await db.profiles.orderBy('updatedAt').first()
  if (first?.id !== undefined) setActiveProfileId(first.id)
  return first
}

export async function saveProfile(values: ProfileFormValues, id?: number): Promise<number> {
  const now = new Date().toISOString()
  if (id !== undefined) {
    await db.profiles.update(id, { ...values, updatedAt: now })
    setActiveProfileId(id)
    return id
  }
  const newId = await db.profiles.add({ ...values, updatedAt: now })
  setActiveProfileId(newId)
  return newId
}

export { ensureDefaultProfile, setActiveProfileId }
