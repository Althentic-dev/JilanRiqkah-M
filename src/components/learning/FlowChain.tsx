import { ArrowRight } from 'lucide-react'

export interface FlowStep {
  title: string
  description: string
}

export function FlowChain({ steps, label }: { steps: FlowStep[]; label: string }) {
  return (
    <ol aria-label={label} className="grid gap-2 sm:grid-cols-5">
      {steps.map((step, index) => (
        <li
          key={step.title}
          className="relative flex flex-col rounded-md border border-line bg-surface p-2.5 text-center sm:text-left"
        >
          <span className="mx-auto flex h-6 w-6 items-center justify-center rounded-full bg-primary-50 text-[11px] font-bold text-primary-700 sm:mx-0">
            {index + 1}
          </span>
          <p className="mt-1 text-xs font-bold text-ink">{step.title}</p>
          <p className="mt-0.5 text-[11px] leading-snug text-ink-secondary">{step.description}</p>
          {index < steps.length - 1 ? (
            <ArrowRight
              className="mx-auto mt-1 h-4 w-4 rotate-90 text-primary-600 sm:absolute sm:-right-3 sm:top-1/2 sm:mt-0 sm:-translate-y-1/2 sm:rotate-0"
              aria-hidden="true"
            />
          ) : null}
        </li>
      ))}
    </ol>
  )
}
