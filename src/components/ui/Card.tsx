import { forwardRef, type HTMLAttributes } from 'react'
import { cn } from '@/utils/cn'

export type CardVariant = 'default' | 'hero' | 'highlight' | 'subtle'

const variantClasses: Record<CardVariant, string> = {
  default: 'border border-line bg-surface text-ink shadow-card',
  hero: 'border border-primary-700 bg-gradient-to-br from-primary-900 via-primary-700 to-primary-600 text-white shadow-elevated',
  highlight: 'border border-accent-100 bg-accent-50 text-ink shadow-card',
  subtle: 'border border-line bg-subtle text-ink',
}

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant
}

export const Card = forwardRef<HTMLDivElement, CardProps>(function Card(
  { className, variant = 'default', ...props },
  ref,
) {
  return (
    <div
      ref={ref}
      className={cn('rounded-lg', variantClasses[variant], className)}
      {...props}
    />
  )
})

export function CardHeader({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('flex flex-col gap-1.5 p-5 pb-0', className)} {...props} />
}

export function CardTitle({ className, ...props }: HTMLAttributes<HTMLHeadingElement>) {
  return <h3 className={cn('text-[17px] font-semibold leading-snug', className)} {...props} />
}

export function CardDescription({ className, ...props }: HTMLAttributes<HTMLParagraphElement>) {
  return <p className={cn('text-sm leading-relaxed text-ink-secondary', className)} {...props} />
}

export function CardContent({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('p-5', className)} {...props} />
}

export function CardFooter({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('flex flex-wrap items-center gap-2 p-5 pt-0', className)} {...props} />
}
