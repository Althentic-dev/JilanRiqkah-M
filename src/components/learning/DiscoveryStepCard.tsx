import type { ReactNode } from 'react'
import { Badge } from '@/components/ui/Badge'

interface DiscoveryStepCardProps {
  step: number
  phase: string
  durationMinutes?: number
  isLast?: boolean
  children: ReactNode
}

export function DiscoveryStepCard({
  step,
  phase,
  durationMinutes,
  isLast = false,
  children,
}: DiscoveryStepCardProps) {
  return (
    <li className="relative pb-4 pl-10 last:pb-0">
      {!isLast ? (
        <span className="absolute bottom-0 left-4 top-8 w-px bg-line" aria-hidden="true" />
      ) : null}
      <span className="absolute left-0 top-0 flex h-8 w-8 items-center justify-center rounded-full bg-primary-600 text-sm font-bold text-white">
        {step}
      </span>
      <div className="rounded-lg border border-line bg-surface p-4 shadow-card">
        <header className="mb-2 flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-sm font-bold text-ink">{phase}</h2>
          {durationMinutes !== undefined ? (
            <Badge variant="primary">{durationMinutes} menit</Badge>
          ) : null}
        </header>
        <div className="space-y-2 text-sm leading-relaxed text-ink-secondary">{children}</div>
      </div>
    </li>
  )
}
