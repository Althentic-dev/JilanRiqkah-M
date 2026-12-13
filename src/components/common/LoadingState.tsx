import { AlertTriangle, Loader2 } from 'lucide-react'
import type { ReactNode } from 'react'
import { cn } from '@/utils/cn'

export function LoadingState({ label = 'Memuat data…', className }: { label?: string; className?: string }) {
  return (
    <div className={cn('flex items-center justify-center gap-2 py-10 text-sm text-ink-secondary', className)} role="status">
      <Loader2 className="h-5 w-5 animate-spin text-primary-600" aria-hidden="true" />
      {label}
    </div>
  )
}

export function Skeleton({ className }: { className?: string }) {
  return (
    <div className={cn('relative overflow-hidden rounded-md bg-subtle', className)} aria-hidden="true">
      <div className="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-white/60 to-transparent" />
    </div>
  )
}

export interface ErrorStateProps {
  title?: string
  description?: string
  action?: ReactNode
  className?: string
}

export function ErrorState({
  title = 'Terjadi kesalahan',
  description = 'Silakan coba lagi atau muat ulang halaman.',
  action,
  className,
}: ErrorStateProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-start gap-2 rounded-lg border border-[rgba(220,38,38,0.3)] bg-danger-soft px-4 py-4 text-sm',
        className,
      )}
      role="alert"
    >
      <p className="flex items-center gap-2 font-bold text-ink">
        <AlertTriangle className="h-4 w-4 text-danger" aria-hidden="true" />
        {title}
      </p>
      <p className="text-xs leading-relaxed text-ink-secondary">{description}</p>
      {action}
    </div>
  )
}
