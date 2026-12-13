import { cn } from '@/utils/cn'

export interface ProgressBarProps {
  value: number
  max?: number
  label?: string
  className?: string
  tone?: 'primary' | 'accent' | 'success'
}

export function ProgressBar({ value, max = 100, label, className, tone = 'primary' }: ProgressBarProps) {
  const safeMax = max <= 0 ? 100 : max
  const percent = Math.min(100, Math.max(0, Math.round((value / safeMax) * 100)))
  const toneClass =
    tone === 'accent' ? 'bg-accent-500' : tone === 'success' ? 'bg-success' : 'bg-primary-600'

  return (
    <div className={cn('w-full', className)}>
      {label ? (
        <div className="mb-1.5 flex items-center justify-between text-xs font-medium text-ink-secondary">
          <span>{label}</span>
          <span>{percent}%</span>
        </div>
      ) : null}
      <div
        className="h-2.5 w-full overflow-hidden rounded-pill bg-subtle"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={safeMax}
        aria-valuenow={Math.min(safeMax, Math.max(0, value))}
        aria-label={label ?? 'Progres'}
      >
        <div
          className={cn('h-full rounded-pill transition-[width] duration-500 ease-out', toneClass)}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  )
}

export interface ProgressRingProps {
  value: number
  max?: number
  size?: number
  strokeWidth?: number
  className?: string
  label?: string
}

export function ProgressRing({
  value,
  max = 100,
  size = 88,
  strokeWidth = 8,
  className,
  label,
}: ProgressRingProps) {
  const safeMax = max <= 0 ? 100 : max
  const percent = Math.min(100, Math.max(0, (value / safeMax) * 100))
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const dash = (percent / 100) * circumference

  return (
    <div
      className={cn('relative inline-flex items-center justify-center', className)}
      role="img"
      aria-label={label ?? `Progres ${Math.round(percent)} persen`}
    >
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          className="text-white/20"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={`${dash} ${circumference - dash}`}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
          className="text-accent-500 transition-all duration-700"
        />
      </svg>
      <span className="absolute text-lg font-bold" aria-hidden="true">
        {Math.round(percent)}%
      </span>
    </div>
  )
}
