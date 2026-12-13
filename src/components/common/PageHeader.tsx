import { forwardRef, type HTMLAttributes, type ReactNode } from 'react'
import { cn } from '@/utils/cn'

export interface PageHeaderProps extends HTMLAttributes<HTMLDivElement> {
  title: string
  description?: ReactNode
  eyebrow?: string
  actions?: ReactNode
}

export const PageHeader = forwardRef<HTMLDivElement, PageHeaderProps>(function PageHeader(
  { title, description, eyebrow, actions, className, ...props },
  ref,
) {
  return (
    <div ref={ref} className={cn('mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between', className)} {...props}>
      <div className="min-w-0">
        {eyebrow ? (
          <p className="mb-1 text-xs font-bold uppercase tracking-wide text-primary-600">{eyebrow}</p>
        ) : null}
        <h1 className="text-balance text-2xl font-bold leading-tight text-ink">{title}</h1>
        {description ? (
          <p className="mt-1 max-w-2xl text-sm leading-relaxed text-ink-secondary">{description}</p>
        ) : null}
      </div>
      {actions ? <div className="flex shrink-0 flex-wrap gap-2">{actions}</div> : null}
    </div>
  )
})
