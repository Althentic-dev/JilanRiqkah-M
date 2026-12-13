import { CircleCheck, CircleX } from 'lucide-react'
import { useState } from 'react'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { RadioCard } from '@/components/ui/FormField'

export interface ClassifyCategory {
  value: string
  label: string
}

export interface ClassifyItem {
  id: string
  text: string
  answer: string
}

interface ClassifyCardsProps {
  title: string
  instruction?: string
  items: ClassifyItem[]
  categories: ClassifyCategory[]
  onAllCorrect?: () => void
}

export function ClassifyCards({ title, instruction, items, categories, onAllCorrect }: ClassifyCardsProps) {
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [checked, setChecked] = useState(false)

  const score = items.filter((item) => answers[item.id] === item.answer).length
  const answered = items.filter((item) => answers[item.id]).length

  const select = (itemId: string, value: string) => {
    setChecked(false)
    setAnswers((prev) => ({ ...prev, [itemId]: value }))
  }

  const check = () => {
    setChecked(true)
    if (score === items.length) onAllCorrect?.()
  }

  return (
    <div className="rounded-md border border-line bg-canvas p-3">
      <div className="flex flex-wrap items-center justify-between gap-1.5">
        <p className="text-sm font-bold text-ink">{title}</p>
        <Badge variant={checked ? (score === items.length ? 'success' : 'warning') : 'neutral'}>
          {checked ? `Skor ${score}/${items.length}` : `${answered}/${items.length} dijawab`}
        </Badge>
      </div>
      {instruction ? <p className="mt-0.5 text-xs text-ink-secondary">{instruction}</p> : null}

      <ul className="mt-2 space-y-2">
        {items.map((item) => {
          const selected = answers[item.id]
          const isCorrect = checked ? selected === item.answer : null
          const correctLabel = categories.find((category) => category.value === item.answer)?.label
          return (
            <li key={item.id} className="rounded-md border border-line bg-surface p-2.5">
              <div className="flex flex-wrap items-center justify-between gap-1">
                <p className="text-sm font-semibold text-ink">{item.text}</p>
                {isCorrect === true ? (
                  <Badge variant="success">
                    <CircleCheck className="h-3 w-3" aria-hidden="true" />
                    Tepat
                  </Badge>
                ) : null}
                {isCorrect === false ? (
                  <Badge variant="danger">
                    <CircleX className="h-3 w-3" aria-hidden="true" />
                    Belum tepat
                  </Badge>
                ) : null}
              </div>
              <div className="mt-1.5 grid gap-1.5 sm:grid-cols-2">
                {categories.map((category) => (
                  <RadioCard
                    key={category.value}
                    name={`${title}-${item.id}`}
                    value={category.value}
                    label={category.label}
                    checked={selected === category.value}
                    onChange={() => select(item.id, category.value)}
                  />
                ))}
              </div>
              {isCorrect === false ? (
                <p className="mt-1.5 text-xs text-ink-secondary">
                  <strong>Kunci: </strong>
                  {correctLabel}
                </p>
              ) : null}
            </li>
          )
        })}
      </ul>

      <Button
        size="sm"
        variant="secondary"
        className="mt-2"
        onClick={check}
        disabled={answered < items.length}
      >
        Periksa Jawaban
      </Button>
    </div>
  )
}
