import { Brain, Compass, Puzzle, Search, type LucideIcon } from 'lucide-react'
import type { GameKey } from '@/data/types'

export const gameOrder: GameKey[] = ['wheel', 'detective', 'matching', 'quiz']

export const gameMeta: Record<
  GameKey,
  { title: string; description: string; icon: LucideIcon; to: string }
> = {
  wheel: {
    title: 'Roda Putar Interaksi',
    description: 'Putar roda dan jawab tantangan istilah SDA yang didapat.',
    icon: Compass,
    to: '/media/game/wheel',
  },
  detective: {
    title: 'Detektif SDA',
    description: 'Baca petunjuk, lalu tebak sumber daya alam yang dimaksud.',
    icon: Search,
    to: '/media/game/detective',
  },
  matching: {
    title: 'Cocokkan Pasangan',
    description: 'Pasangkan istilah penting dengan definisinya.',
    icon: Puzzle,
    to: '/media/game/matching',
  },
  quiz: {
    title: 'Kuis Tantangan',
    description: 'Delapan soal pilihan ganda untuk menguji pemahaman.',
    icon: Brain,
    to: '/media/kuis',
  },
}
