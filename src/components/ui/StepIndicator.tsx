import { Check } from 'lucide-react'
import { cn } from '@/utils/cn'

export interface Step {
  id: string
  label: string
}

export interface StepIndicatorProps {
  steps: Step[]
  current: number
  onStepClick?: (index: number) => void
  className?: string
}

export function StepIndicator({ steps, current, onStepClick, className }: StepIndicatorProps) {
  return (
    <ol className={cn('flex w-full items-center gap-1', className)} aria-label="Tahapan">
      {steps.map((step, index) => {
        const isDone = index < current
        const isCurrent = index === current
        return (
          <li key={step.id} className="flex min-w-0 flex-1 items-center gap-1">
            <button
              type="button"
              onClick={() => onStepClick?.(index)}
              disabled={!onStepClick}
              aria-current={isCurrent ? 'step' : undefined}
              className={cn(
                'flex min-h-[44px] min-w-[44px] flex-1 items-center justify-center gap-1.5 rounded-md px-2 text-[11px] font-bold transition-colors sm:text-xs',
                isCurrent
                  ? 'bg-primary-600 text-white'
                  : isDone
                    ? 'bg-success-soft text-success'
                    : 'bg-subtle text-ink-muted',
                onStepClick ? 'cursor-pointer hover:opacity-90' : 'cursor-default',
              )}
            >
              <span
                className={cn(
                  'flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-[10px] font-bold',
                  isCurrent
                    ? 'border-white/40 bg-white/15'
                    : isDone
                      ? 'border-success/30 bg-success text-white'
                      : 'border-line bg-surface text-ink-muted',
                )}
                aria-hidden="true"
              >
                {isDone ? <Check className="h-3 w-3" /> : index + 1}
              </span>
              <span className="hidden truncate sm:inline">{step.label}</span>
            </button>
            {index < steps.length - 1 ? <span className="h-px w-3 shrink-0 bg-line" aria-hidden="true" /> : null}
          </li>
        )
      })}
    </ol>
  )
}
