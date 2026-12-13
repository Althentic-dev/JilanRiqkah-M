import { useLiveQuery } from 'dexie-react-hooks'
import type { GameKey } from '@/data/types'
import { db, type GameProgressRecord } from '@/db/database'
import { ACTIVE_PROFILE_KEY } from '@/utils/constants'
import { pointsForStars } from '@/utils/games'

export interface GameProgressSummary {
  byGame: Map<GameKey, GameProgressRecord>
  totalStars: number
  points: number
  played: number
}

const EMPTY: GameProgressSummary = {
  byGame: new Map(),
  totalStars: 0,
  points: 0,
  played: 0,
}

export function useGameProgress(): GameProgressSummary {
  return useLiveQuery(async () => {
    const raw = window.localStorage.getItem(ACTIVE_PROFILE_KEY)
    const profileId = raw ? Number(raw) : Number.NaN
    const records = Number.isFinite(profileId)
      ? await db.gameProgress.where('profileId').equals(profileId).toArray()
      : []

    const byGame = new Map<GameKey, GameProgressRecord>()
    for (const record of records) byGame.set(record.gameKey, record)
    const totalStars = records.reduce((total, record) => total + record.bestStars, 0)

    return {
      byGame,
      totalStars,
      points: pointsForStars(totalStars),
      played: records.filter((record) => record.plays > 0).length,
    }
  }, [], EMPTY)
}
