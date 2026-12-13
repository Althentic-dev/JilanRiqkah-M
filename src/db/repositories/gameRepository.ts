import type { GameKey } from '@/data/types'
import { db, type GameProgressRecord } from '../database'

export interface GameRun {
  stars: number
  score: number
  correct?: number
  total?: number
}

export async function recordGameResult(
  profileId: number,
  gameKey: GameKey,
  run: GameRun,
): Promise<GameProgressRecord> {
  const id = `${profileId}:${gameKey}`
  return db.transaction('rw', db.gameProgress, async () => {
    const existing = await db.gameProgress.get(id)
    const now = new Date().toISOString()
    const record: GameProgressRecord = {
      id,
      profileId,
      gameKey,
      bestStars: Math.max(existing?.bestStars ?? 0, run.stars),
      bestScore: Math.max(existing?.bestScore ?? 0, run.score),
      plays: (existing?.plays ?? 0) + 1,
      lastPlayedAt: now,
      updatedAt: now,
    }
    await db.gameProgress.put(record)
    return record
  })
}

export async function listGameProgress(): Promise<GameProgressRecord[]> {
  return db.gameProgress.toArray()
}
