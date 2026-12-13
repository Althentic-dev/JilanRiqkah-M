import { forwardRef, type HTMLAttributes, type ReactNode } from 'react'
import { useAutofocusHeading } from '@/hooks/useAutofocusHeading'
import { cn } from '@/utils/cn'
import { Breadcrumb, type BreadcrumbItem } from '@/components/ui/Breadcrumb'

export interface PageHeaderProps extends HTMLAttributes<HTMLDivElement> {
  title: string
  description?: ReactNode
  eyebrow?: string
  actions?: ReactNode
  breadcrumbs?: BreadcrumbItem[]
}

export const PageHeader = forwardRef<HTMLDivElement, PageHeaderProps>(function PageHeader(
  { title, description, eyebrow, actions, breadcrumbs, className, ...props },
  ref,
) {
  const headingRef = useAutofocusHeading<HTMLHeadingElement>()

  return (
    <div ref={ref} className={cn('mb-5', className)} {...props}>
      {breadcrumbs ? <Breadcrumb items={breadcrumbs} /> : null}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          {eyebrow ? (
            <p className="mb-1 text-xs font-bold uppercase tracking-wide text-primary-600">{eyebrow}</p>
          ) : null}
          <h1
            ref={headingRef}
            tabIndex={-1}
            className="text-balance rounded-sm text-2xl font-bold leading-tight text-ink outline-none"
          >
            {title}
          </h1>
          {description ? (
            <p className="mt-1 max-w-2xl text-sm leading-relaxed text-ink-secondary">{description}</p>
          ) : null}
        </div>
        {actions ? <div className="flex shrink-0 flex-wrap gap-2">{actions}</div> : null}
      </div>
    </div>
  )
})
