import { useState } from 'react'
import type { GameKey } from '@/data/types'
import { recordGameResult, type GameRun } from '@/db/repositories/gameRepository'
import { useActiveProfile } from './useActiveProfile'

export function useGameResult(gameKey: GameKey) {
  const profile = useActiveProfile()
  const [result, setResult] = useState<GameRun | null>(null)
  const [saving, setSaving] = useState(false)

  const finish = async (run: GameRun) => {
    if (profile?.id === undefined) {
      setResult(run)
      return
    }
    setSaving(true)
    try {
      await recordGameResult(profile.id, gameKey, run)
      setResult(run)
    } finally {
      setSaving(false)
    }
  }

  const reset = () => setResult(null)

  return { result, saving, finish, reset }
}
