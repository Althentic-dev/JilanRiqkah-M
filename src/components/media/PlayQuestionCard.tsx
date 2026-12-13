import { CircleCheck, CircleX } from 'lucide-react'
import type { GameQuestion } from '@/data/games'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { cn } from '@/utils/cn'

interface PlayQuestionCardProps {
  question: GameQuestion
  selected?: string
  onSelect: (key: string) => void
  checked: boolean
  onCheck: () => void
  onNext: () => void
  nextLabel: string
}

export function PlayQuestionCard({
  question,
  selected,
  onSelect,
  checked,
  onCheck,
  onNext,
  nextLabel,
}: PlayQuestionCardProps) {
  const isCorrect = selected === question.answer

  return (
    <div className="rounded-lg border border-line bg-surface p-4 shadow-card">
      <p className="text-sm font-bold leading-relaxed text-ink sm:text-base">{question.prompt}</p>

      <div role="radiogroup" aria-label="Pilihan jawaban" className="mt-3 space-y-2">
        {question.options.map((option) => {
          const isAnswer = option.key === question.answer
          const isSelected = option.key === selected
          return (
            <button
              key={option.key}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => onSelect(option.key)}
              disabled={checked}
              className={cn(
                'flex min-h-[48px] w-full items-start gap-3 rounded-md border-2 px-3 py-2.5 text-left text-sm transition',
                checked && isAnswer
                  ? 'border-success bg-success-soft text-ink'
                  : checked && isSelected
                    ? 'border-danger bg-danger-soft text-ink'
                    : isSelected
                      ? 'border-primary-600 bg-primary-50 text-primary-900'
                      : 'border-line bg-surface text-ink-secondary hover:border-line-strong',
              )}
            >
              <span
                className={cn(
                  'inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold',
                  checked && isAnswer
                    ? 'bg-success text-white'
                    : checked && isSelected
                      ? 'bg-danger text-white'
                      : isSelected
                        ? 'bg-primary-600 text-white'
                        : 'bg-subtle text-ink-muted',
                )}
                aria-hidden="true"
              >
                {option.key}
              </span>
              <span className="leading-relaxed">{option.text}</span>
            </button>
          )
        })}
      </div>

      {checked ? (
        <div className="mt-3 space-y-2">
          <Badge variant={isCorrect ? 'success' : 'danger'}>
            {isCorrect ? (
              <CircleCheck className="h-3 w-3" aria-hidden="true" />
            ) : (
              <CircleX className="h-3 w-3" aria-hidden="true" />
            )}
            {isCorrect ? 'Jawaban tepat!' : `Belum tepat. Kunci: ${question.answer}`}
          </Badge>
          {question.explanation ? (
            <p className="rounded-sm bg-primary-50 px-2.5 py-2 text-xs leading-relaxed text-primary-900">
              {question.explanation}
            </p>
          ) : null}
          <Button size="sm" onClick={onNext}>
            {nextLabel}
          </Button>
        </div>
      ) : (
        <Button size="sm" className="mt-3" onClick={onCheck} disabled={!selected}>
          Periksa Jawaban
        </Button>
      )}
    </div>
  )
}
