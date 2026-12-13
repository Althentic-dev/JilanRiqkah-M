import { useState } from 'react'
import { GameShell } from '@/components/media/GameShell'
import { PlayQuestionCard } from '@/components/media/PlayQuestionCard'
import { Badge } from '@/components/ui/Badge'
import { detectiveQuestions } from '@/data/games'
import { useGameResult } from '@/hooks/useGameResult'
import { useGameSound } from '@/hooks/useGameSound'
import { shuffle, starsForCorrect } from '@/utils/games'

const ROUNDS = 5

export function DetectiveGame() {
  const [questions, setQuestions] = useState(() => shuffle(detectiveQuestions).slice(0, ROUNDS))
  const [index, setIndex] = useState(0)
  const [selected, setSelected] = useState<string | undefined>()
  const [checked, setChecked] = useState(false)
  const [correct, setCorrect] = useState(0)
  const { result, saving, finish, reset } = useGameResult('detective')
  const { play } = useGameSound()

  const question = questions[index]
  const isLast = index === ROUNDS - 1

  const check = () => {
    setChecked(true)
    if (selected === question.answer) {
      setCorrect((value) => value + 1)
      play('correct')
    } else {
      play('wrong')
    }
  }

  const next = () => {
    if (isLast) {
      void finish({
        stars: starsForCorrect(correct, ROUNDS),
        score: Math.round((correct / ROUNDS) * 100),
        correct,
        total: ROUNDS,
      })
      play('win')
      return
    }
    setIndex((value) => value + 1)
    setSelected(undefined)
    setChecked(false)
  }

  const replay = () => {
    setQuestions(shuffle(detectiveQuestions).slice(0, ROUNDS))
    setIndex(0)
    setSelected(undefined)
    setChecked(false)
    setCorrect(0)
    reset()
  }

  return (
    <GameShell
      gameKey="detective"
      title="Detektif SDA"
      description="Baca petunjuk tentang sumber daya alam, lalu tebak benda alam yang dimaksud."
      result={result}
      saving={saving}
      onReplay={replay}
    >
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <Badge variant="primary">
          Kasus {index + 1} dari {ROUNDS}
        </Badge>
        <Badge variant="success">{correct} benar</Badge>
      </div>
      <PlayQuestionCard
        question={question}
        selected={selected}
        onSelect={setSelected}
        checked={checked}
        onCheck={check}
        onNext={next}
        nextLabel={isLast ? 'Selesai' : 'Kasus berikutnya'}
      />
    </GameShell>
  )
}
