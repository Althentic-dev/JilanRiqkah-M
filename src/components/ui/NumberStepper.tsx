import { Minus, Plus } from 'lucide-react'
import { cn } from '@/utils/cn'
import { Button } from './Button'

export interface NumberStepperProps {
  id?: string
  value: string
  onChange: (value: string) => void
  label: string
  min?: number
  max?: number
  step?: number
  className?: string
}

/**
 * Pengganti input number bawaan browser: tanpa spinner native,
 * dengan tombol kurang/tambah custom berukuran 44px.
 */
export function NumberStepper({
  id,
  value,
  onChange,
  label,
  min = 0,
  max = 10,
  step = 0.5,
  className,
}: NumberStepperProps) {
  const parsed = Number(value)
  const numeric = Number.isFinite(parsed) ? parsed : min
  const clamp = (next: number) => Math.min(max, Math.max(min, Math.round(next * 100) / 100))

  return (
    <div className={cn('flex items-stretch gap-1', className)}>
      <Button
        type="button"
        variant="outline"
        size="icon"
        onClick={() => onChange(String(clamp(numeric - step)))}
        disabled={numeric <= min}
        aria-label={`Kurangi ${label}`}
      >
        <Minus className="h-4 w-4" aria-hidden="true" />
      </Button>
      <input
        id={id}
        type="text"
        inputMode="decimal"
        value={value}
        onChange={(event) => {
          const next = event.target.value
          if (/^\d*(\.\d*)?$/.test(next)) onChange(next)
        }}
        onBlur={() => onChange(String(clamp(Number(value) || 0)))}
        aria-label={label}
        className="min-h-[44px] w-full min-w-0 rounded-md border border-line bg-surface px-3 text-center text-sm font-semibold text-ink focus:border-primary-600 focus:outline-none focus:ring-4 focus:ring-primary-100"
      />
      <Button
        type="button"
        variant="outline"
        size="icon"
        onClick={() => onChange(String(clamp(numeric + step)))}
        disabled={numeric >= max}
        aria-label={`Tambah ${label}`}
      >
        <Plus className="h-4 w-4" aria-hidden="true" />
      </Button>
    </div>
  )
}
