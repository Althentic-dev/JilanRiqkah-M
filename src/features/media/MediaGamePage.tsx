import type { ComponentType } from 'react'
import { useParams } from 'react-router-dom'
import { NotFoundPage } from '@/features/NotFoundPage'
import { DetectiveGame } from './games/DetectiveGame'
import { MatchingGame } from './games/MatchingGame'
import { WheelGame } from './games/WheelGame'

const gameComponents: Record<string, ComponentType> = {
  wheel: WheelGame,
  detective: DetectiveGame,
  matching: MatchingGame,
}

export function MediaGamePage() {
  const { gameKey } = useParams<{ gameKey: string }>()
  const Game = gameKey ? gameComponents[gameKey] : undefined
  if (!Game) return <NotFoundPage />
  return <Game />
}
