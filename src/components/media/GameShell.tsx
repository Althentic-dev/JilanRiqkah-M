import type { ReactNode } from 'react'
import { PageHeader } from '@/components/common/PageHeader'
import { Badge } from '@/components/ui/Badge'
import type { GameKey } from '@/data/types'
import type { GameRun } from '@/db/repositories/gameRepository'
import { useGameProgress } from '@/hooks/useGameProgress'
import { GameResultPanel } from './GameResultPanel'
import { SoundToggle } from './SoundToggle'
import { StarRating } from './StarRating'

interface GameShellProps {
  gameKey: GameKey
  title: string
  description: string
  result: GameRun | null
  saving: boolean
  onReplay: () => void
  children: ReactNode
}

export function GameShell({
  gameKey,
  title,
  description,
  result,
  saving,
  onReplay,
  children,
}: GameShellProps) {
  const { byGame } = useGameProgress()
  const best = byGame.get(gameKey)?.bestStars ?? 0

  return (
    <div>
      <PageHeader
        eyebrow="Media Digital"
        title={title}
        description={description}
        breadcrumbs={[
          { label: 'Beranda', to: '/belajar' },
          { label: 'Media Digital', to: '/media' },
          { label: title },
        ]}
        actions={
          <div className="flex flex-wrap items-center gap-2">
            <SoundToggle />
            <Badge variant="accent">
              Terbaik <StarRating stars={best} size={12} label={`Terbaik ${best} dari 3 bintang`} />
            </Badge>
          </div>
        }
      />
      {result ? (
        <GameResultPanel result={result} saving={saving} onReplay={onReplay} />
      ) : (
        children
      )}
    </div>
  )
}
