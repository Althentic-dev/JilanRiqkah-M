import { Check } from 'lucide-react'
import { useState } from 'react'
import { GameShell } from '@/components/media/GameShell'
import { Badge } from '@/components/ui/Badge'
import { matchingPairs, type MatchingPair } from '@/data/games'
import { useGameResult } from '@/hooks/useGameResult'
import { useGameSound } from '@/hooks/useGameSound'
import { shuffle, starsForMistakes } from '@/utils/games'
import { cn } from '@/utils/cn'

const PAIRS_PER_ROUND = 6

interface Deck {
  pairs: MatchingPair[]
  terms: MatchingPair[]
  definitions: MatchingPair[]
}

function buildDeck(): Deck {
  const pairs = shuffle(matchingPairs).slice(0, PAIRS_PER_ROUND)
  return { pairs, terms: shuffle(pairs), definitions: shuffle(pairs) }
}

export function MatchingGame() {
  const [deck, setDeck] = useState<Deck>(buildDeck)
  const [selectedTerm, setSelectedTerm] = useState<string | null>(null)
  const [matched, setMatched] = useState<string[]>([])
  const [mistakes, setMistakes] = useState(0)
  const [wrong, setWrong] = useState(false)
  const { result, saving, finish, reset } = useGameResult('matching')
  const { play } = useGameSound()

  const chooseDefinition = (pairId: string) => {
    if (!selectedTerm || matched.includes(pairId)) return

    if (selectedTerm === pairId) {
      const nextMatched = [...matched, pairId]
      setMatched(nextMatched)
      setSelectedTerm(null)
      setWrong(false)
      play('correct')
      if (nextMatched.length === deck.pairs.length) {
        void finish({
          stars: starsForMistakes(mistakes),
          score: Math.round((nextMatched.length / deck.pairs.length) * 100),
          correct: nextMatched.length,
          total: deck.pairs.length,
        })
        play('win')
      }
    } else {
      setMistakes((value) => value + 1)
      setWrong(true)
      setSelectedTerm(null)
      play('wrong')
    }
  }

  const replay = () => {
    setDeck(buildDeck())
    setSelectedTerm(null)
    setMatched([])
    setMistakes(0)
    setWrong(false)
    reset()
  }

  return (
    <GameShell
      gameKey="matching"
      title="Cocokkan Pasangan"
      description="Pasangkan istilah sumber daya alam di kolom kiri dengan definisinya di kolom kanan."
      result={result}
      saving={saving}
      onReplay={replay}
    >
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <Badge variant="primary">
          {matched.length}/{deck.pairs.length} pasangan
        </Badge>
        <Badge variant={mistakes > 0 ? 'warning' : 'success'}>{mistakes} kesalahan</Badge>
      </div>
      <p className="mb-2 text-xs text-ink-secondary">
        Pilih satu istilah di kiri, lalu definisi yang cocok di kanan.
      </p>

      {wrong ? (
        <p role="status" className="mb-2 rounded-sm bg-danger-soft px-2.5 py-1.5 text-xs font-semibold text-danger">
          Pasangan belum tepat, coba lagi.
        </p>
      ) : null}

      <div className="grid gap-2 sm:grid-cols-2">
        <div className="space-y-1.5">
          {deck.terms.map((pair) => {
            const isMatched = matched.includes(pair.id)
            const isSelected = selectedTerm === pair.id
            return (
              <button
                key={pair.id}
                type="button"
                onClick={() => setSelectedTerm(pair.id)}
                disabled={isMatched}
                aria-pressed={isSelected}
                className={cn(
                  'flex min-h-[44px] w-full items-center justify-between gap-2 rounded-md border-2 px-3 py-2 text-left text-xs font-semibold transition',
                  isMatched
                    ? 'border-success bg-success-soft text-success'
                    : isSelected
                      ? 'border-primary-600 bg-primary-50 text-primary-900'
                      : 'border-line bg-surface text-ink hover:border-line-strong',
                )}
              >
                <span>{pair.term}</span>
                {isMatched ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : null}
              </button>
            )
          })}
        </div>
        <div className="space-y-1.5">
          {deck.definitions.map((pair) => {
            const isMatched = matched.includes(pair.id)
            return (
              <button
                key={pair.id}
                type="button"
                onClick={() => chooseDefinition(pair.id)}
                disabled={isMatched || !selectedTerm}
                className={cn(
                  'flex min-h-[44px] w-full items-start justify-between gap-2 rounded-md border-2 px-3 py-2 text-left text-xs leading-relaxed transition',
                  isMatched
                    ? 'border-success bg-success-soft text-success'
                    : 'border-line bg-surface text-ink-secondary hover:border-line-strong',
                )}
              >
                <span>{pair.definition}</span>
                {isMatched ? <Check className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" /> : null}
              </button>
            )
          })}
        </div>
      </div>
    </GameShell>
  )
}
