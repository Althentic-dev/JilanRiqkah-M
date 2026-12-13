import type { ReactNode } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'

interface LkpdSectionProps {
  number: string
  title: string
  description?: string
  badge?: ReactNode
  action?: ReactNode
  children: ReactNode
}

export function LkpdSection({ number, title, description, badge, action, children }: LkpdSectionProps) {
  return (
    <Card>
      <CardHeader className="flex-row flex-wrap items-start justify-between gap-2">
        <div className="flex min-w-0 items-start gap-2.5">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary-600 text-xs font-bold text-white">
            {number}
          </span>
          <div className="min-w-0">
            <CardTitle className="break-words">{title}</CardTitle>
            {description ? <p className="mt-0.5 text-xs leading-relaxed text-ink-secondary">{description}</p> : null}
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          {badge}
          {action}
        </div>
      </CardHeader>
      <CardContent className="space-y-4">{children}</CardContent>
    </Card>
  )
}

export function InstructionNote({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-md border border-primary-100 bg-primary-50 px-3 py-2 text-xs leading-relaxed text-primary-900">
      {children}
    </div>
  )
}

export function FieldLabel({ children, htmlFor }: { children: ReactNode; htmlFor?: string }) {
  return (
    <label htmlFor={htmlFor} className="mb-1 block text-xs font-semibold text-ink">
      {children}
    </label>
  )
}

export function ScoreBadge({ score, maxScore }: { score: number; maxScore: number }) {
  const perfect = score === maxScore
  return (
    <Badge variant={perfect ? 'success' : score > 0 ? 'warning' : 'danger'}>
      Skor {score}/{maxScore}
    </Badge>
  )
}
