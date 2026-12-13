import { Star } from 'lucide-react'
import { cn } from '@/utils/cn'

interface StarRatingProps {
  stars: number
  max?: number
  size?: number
  className?: string
  label?: string
}

export function StarRating({ stars, max = 3, size = 16, className, label }: StarRatingProps) {
  return (
    <span
      className={cn('inline-flex items-center gap-0.5', className)}
      role="img"
      aria-label={label ?? `${stars} dari ${max} bintang`}
    >
      {Array.from({ length: max }).map((_, index) => (
        <Star
          key={index}
          width={size}
          height={size}
          className={index < stars ? 'fill-accent-500 text-accent-500' : 'text-line-strong'}
          aria-hidden="true"
        />
      ))}
    </span>
  )
}
