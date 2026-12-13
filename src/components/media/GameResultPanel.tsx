import { ArrowRight, RotateCcw } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { GameRun } from '@/db/repositories/gameRepository'
import { Button } from '@/components/ui/Button'
import { Card, CardContent } from '@/components/ui/Card'
import { StarRating } from './StarRating'

interface GameResultPanelProps {
  result: GameRun
  saving: boolean
  onReplay: () => void
}

export function GameResultPanel({ result, saving, onReplay }: GameResultPanelProps) {
  return (
    <Card variant="hero">
      <CardContent className="text-center">
        <p className="text-xs font-bold uppercase tracking-wide text-primary-100">Tantangan selesai</p>
        <StarRating
          stars={result.stars}
          size={36}
          className="mt-2 justify-center"
          label={`${result.stars} dari 3 bintang`}
        />
        <p className="mt-2 text-4xl font-bold">
          {result.score}
          <span className="text-lg text-primary-100">/100</span>
        </p>
        {result.correct !== undefined && result.total !== undefined ? (
          <p className="mt-0.5 text-xs text-primary-100">
            {result.correct} dari {result.total} jawaban tepat
          </p>
        ) : null}
        <p className="mt-2 text-xs text-primary-100">
          {saving ? 'Menyimpan koleksi bintang…' : 'Bintang terbaikmu tersimpan di perangkat ini.'}
        </p>
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          <Button variant="accent" onClick={onReplay}>
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Main lagi
          </Button>
          <Button asChild variant="secondary">
            <Link to="/media">
              Kembali ke Media
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
