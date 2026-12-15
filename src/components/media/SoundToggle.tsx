import { Volume2, VolumeX } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { useGameSound } from '@/hooks/useGameSound'
import { cn } from '@/utils/cn'

interface SoundToggleProps {
  alwaysShowLabel?: boolean
  className?: string
}

export function SoundToggle({ alwaysShowLabel = false, className }: SoundToggleProps) {
  const { enabled, toggle } = useGameSound()
  return (
    <Button
      variant="outline"
      size="sm"
      className={cn('min-w-[44px]', className)}
      onClick={toggle}
      aria-pressed={enabled}
      aria-label={enabled ? 'Matikan suara' : 'Nyalakan suara'}
    >
      {enabled ? (
        <Volume2 className="h-4 w-4" aria-hidden="true" />
      ) : (
        <VolumeX className="h-4 w-4" aria-hidden="true" />
      )}
      <span className={alwaysShowLabel ? 'inline' : 'hidden sm:inline'}>Suara: {enabled ? 'aktif' : 'mati'}</span>
    </Button>
  )
}
