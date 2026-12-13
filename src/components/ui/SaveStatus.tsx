import { CircleAlert, CircleCheck, Loader2, RefreshCw } from 'lucide-react'
import { Button } from './Button'
import type { AutosaveStatus } from '@/hooks/useAutosave'

export interface SaveStatusProps {
  state: AutosaveStatus
  savedAt?: string | null
  error?: string | null
  onRetry?: () => void
  className?: string
}

const timeFormatter = new Intl.DateTimeFormat('id-ID', { hour: '2-digit', minute: '2-digit' })

export function SaveStatus({ state, savedAt, error, onRetry, className }: SaveStatusProps) {
  if (state === 'saving') {
    return (
      <p className={`flex min-h-[44px] items-center gap-1.5 text-xs font-medium text-primary-700 ${className ?? ''}`} role="status">
        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
        Menyimpan…
      </p>
    )
  }
  if (state === 'saved') {
    return (
      <p className={`flex min-h-[44px] items-center gap-1.5 text-xs font-medium text-success ${className ?? ''}`} role="status">
        <CircleCheck className="h-4 w-4" aria-hidden="true" />
        Tersimpan{savedAt ? ` pukul ${timeFormatter.format(new Date(savedAt))}` : ''}
      </p>
    )
  }
  if (state === 'error') {
    return (
      <div className={`flex min-h-[44px] flex-wrap items-center gap-2 text-xs font-medium text-danger ${className ?? ''}`} role="alert">
        <CircleAlert className="h-4 w-4" aria-hidden="true" />
        {error ?? 'Gagal menyimpan.'}
        {onRetry ? (
          <Button size="sm" variant="outline" onClick={onRetry}>
            <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
            Coba lagi
          </Button>
        ) : null}
      </div>
    )
  }
  return <p className={`min-h-[44px] text-xs text-ink-muted ${className ?? ''}`}>Perubahan tersimpan otomatis.</p>
}
