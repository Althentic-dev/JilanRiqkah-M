import type { HTMLAttributes } from 'react'
import { cn } from '@/utils/cn'

export type BadgeVariant =
  | 'default'
  | 'hayati'
  | 'non-hayati'
  | 'renewable'
  | 'non-renewable'
  | 'success'
  | 'warning'
  | 'danger'
  | 'neutral'
  | 'primary'
  | 'accent'

const variantClasses: Record<BadgeVariant, string> = {
  default: 'bg-subtle text-ink-secondary',
  hayati: 'bg-hayati-soft text-hayati',
  'non-hayati': 'bg-nonhayati-soft text-nonhayati',
  renewable: 'bg-renewable-soft text-renewable',
  'non-renewable': 'bg-nonrenewable-soft text-nonrenewable',
  success: 'bg-success-soft text-success',
  warning: 'bg-warning-soft text-warning',
  danger: 'bg-danger-soft text-danger',
  neutral: 'bg-subtle text-ink-secondary',
  primary: 'bg-primary-50 text-primary-700',
  accent: 'bg-accent-50 text-accent-700',
}

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant
}

export function Badge({ className, variant = 'default', ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-pill px-2.5 py-1 text-xs font-semibold leading-none',
        variantClasses[variant],
        className,
      )}
      {...props}
    />
  )
}
