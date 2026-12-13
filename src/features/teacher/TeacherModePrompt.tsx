import { GraduationCap } from 'lucide-react'
import { useState } from 'react'
import { ConfirmDialog } from '@/components/common/ConfirmDialog'
import { Button } from '@/components/ui/Button'
import { Card, CardContent } from '@/components/ui/Card'
import { useToast } from '@/components/ui/Toast'
import { useAppMode } from '@/hooks/useAppMode'

interface TeacherModePromptProps {
  title?: string
  description?: string
}

export function TeacherModePrompt({
  title = 'Khusus untuk Guru',
  description = 'Aktifkan Mode Guru untuk membuka kunci jawaban, pedoman penskoran, rubrik penilaian, skenario mengajar, dan refleksi guru.',
}: TeacherModePromptProps) {
  const { setMode } = useAppMode()
  const { toast } = useToast()
  const [open, setOpen] = useState(false)

  return (
    <Card>
      <CardContent className="flex flex-col items-start gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-md bg-accent-50 text-accent-700">
          <GraduationCap className="h-5 w-5" aria-hidden="true" />
        </span>
        <div>
          <p className="text-sm font-bold text-ink">{title}</p>
          <p className="mt-1 text-sm leading-relaxed text-ink-secondary">{description}</p>
        </div>
        <Button onClick={() => setOpen(true)}>
          <GraduationCap className="h-4 w-4" aria-hidden="true" />
          Aktifkan Mode Guru
        </Button>
      </CardContent>

      <ConfirmDialog
        open={open}
        onOpenChange={setOpen}
        title="Aktifkan Mode Guru?"
        description="Mode Guru menampilkan kunci jawaban dan rubrik penilaian. Aktifkan hanya jika kamu guru atau didampingi guru."
        confirmLabel="Ya, aktifkan"
        onConfirm={() => {
          setMode('teacher')
          toast({ title: 'Mode Guru aktif', variant: 'success' })
        }}
      />
    </Card>
  )
}
