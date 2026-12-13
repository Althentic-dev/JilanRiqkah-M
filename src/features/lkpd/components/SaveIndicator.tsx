import { CircleAlert, CircleCheck, Loader2, Save } from 'lucide-react'
import type { AutosaveStatus } from '@/hooks/useAutosave'

const timeFormatter = new Intl.DateTimeFormat('id-ID', { hour: '2-digit', minute: '2-digit' })

export function SaveIndicator({ status, savedAt }: { status: AutosaveStatus; savedAt: string | null }) {
  if (status === 'saving') {
    return (
      <span className="inline-flex items-center gap-1 text-xs font-medium text-primary-700" role="status">
        <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
        Menyimpan…
      </span>
    )
  }
  if (status === 'saved') {
    return (
      <span className="inline-flex items-center gap-1 text-xs font-medium text-success" role="status">
        <CircleCheck className="h-3.5 w-3.5" aria-hidden="true" />
        Tersimpan otomatis{savedAt ? ` · ${timeFormatter.format(new Date(savedAt))}` : ''}
      </span>
    )
  }
  if (status === 'error') {
    return (
      <span className="inline-flex items-center gap-1 text-xs font-medium text-danger" role="alert">
        <CircleAlert className="h-3.5 w-3.5" aria-hidden="true" />
        Gagal menyimpan — coba tombol simpan.
      </span>
    )
  }
  return (
    <span className="inline-flex items-center gap-1 text-xs text-ink-muted">
      <Save className="h-3.5 w-3.5" aria-hidden="true" />
      Perubahan tersimpan otomatis
    </span>
  )
}
