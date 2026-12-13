import { Volume2, VolumeX } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { useGameSound } from '@/hooks/useGameSound'

export function SoundToggle() {
  const { enabled, toggle } = useGameSound()
  return (
    <Button
      variant="outline"
      size="sm"
      className="min-w-[44px]"
      onClick={toggle}
      aria-pressed={enabled}
      aria-label={enabled ? 'Matikan suara' : 'Nyalakan suara'}
    >
      {enabled ? <Volume2 className="h-4 w-4" aria-hidden="true" /> : <VolumeX className="h-4 w-4" aria-hidden="true" />}
      <span className="hidden sm:inline">{enabled ? 'Suara aktif' : 'Suara mati'}</span>
    </Button>
  )
}
