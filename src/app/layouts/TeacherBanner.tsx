import { ArrowLeft, GraduationCap } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { useAppMode } from '@/hooks/useAppMode'

export function TeacherBanner() {
  const { isTeacher, setMode } = useAppMode()
  if (!isTeacher) return null

  return (
    <div className="border-b border-accent-100 bg-accent-50">
      <div className="mx-auto flex max-w-content flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-6">
        <p className="flex min-w-0 items-center gap-2 text-xs font-semibold text-accent-700">
          <GraduationCap className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span className="truncate">Mode Guru aktif — kunci jawaban &amp; rubrik terlihat</span>
        </p>
        <div className="flex items-center gap-1">
          <Button asChild variant="ghost" size="sm" className="text-accent-700">
            <Link to="/guru">Buka Mode Guru</Link>
          </Button>
          <Button variant="ghost" size="sm" className="text-accent-700" onClick={() => setMode('student')}>
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Mode Siswa
          </Button>
        </div>
      </div>
    </div>
  )
}
