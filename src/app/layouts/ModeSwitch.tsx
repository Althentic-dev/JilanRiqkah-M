import { GraduationCap, UserRound } from 'lucide-react'
import { useState } from 'react'
import { ConfirmDialog } from '@/components/common/ConfirmDialog'
import { Button } from '@/components/ui/Button'
import { useToast } from '@/components/ui/Toast'
import { useAppMode } from '@/hooks/useAppMode'

export function ModeSwitch({ compact = false }: { compact?: boolean }) {
  const { mode, setMode } = useAppMode()
  const { toast } = useToast()
  const [confirmOpen, setConfirmOpen] = useState(false)
  const isTeacher = mode === 'teacher'

  const handleClick = () => {
    if (isTeacher) {
      setMode('student')
      toast({ title: 'Kembali ke Mode Siswa', description: 'Kunci jawaban disembunyikan kembali.', variant: 'info' })
    } else {
      setConfirmOpen(true)
    }
  }

  return (
    <>
      <Button
        variant={isTeacher ? 'accent' : 'secondary'}
        size={compact ? 'icon' : 'md'}
        onClick={handleClick}
        aria-label={isTeacher ? 'Kembali ke Mode Siswa' : 'Aktifkan Mode Guru'}
        aria-pressed={isTeacher}
        data-testid="mode-switch"
      >
        {isTeacher ? (
          <GraduationCap className="h-4 w-4" aria-hidden="true" />
        ) : (
          <UserRound className="h-4 w-4" aria-hidden="true" />
        )}
        {compact ? null : <span>{isTeacher ? 'Mode Guru' : 'Mode Siswa'}</span>}
      </Button>

      <ConfirmDialog
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
        title="Aktifkan Mode Guru?"
        description="Mode Guru menampilkan kunci jawaban, pedoman penskoran, dan rubrik penilaian. Aktifkan hanya jika kamu guru atau sedang didampingi guru."
        confirmLabel="Ya, aktifkan"
        onConfirm={() => {
          setMode('teacher')
          toast({
            title: 'Mode Guru aktif',
            description: 'Kunci jawaban dan rubrik kini dapat dibuka di halaman Mode Guru.',
            variant: 'success',
          })
        }}
      />
    </>
  )
}
