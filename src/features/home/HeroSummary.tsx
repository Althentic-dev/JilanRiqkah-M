import { CircleCheck, Circle, Pencil } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { ProfileRecord } from '@/db/database'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { ProgressRing } from '@/components/ui/ProgressBar'
import type { ProgressSummary } from '@/utils/progress'
import { cn } from '@/utils/cn'

interface HeroSummaryProps {
  profile?: ProfileRecord
  progress?: ProgressSummary
}

export function HeroSummary({ profile, progress }: HeroSummaryProps) {
  const members = profile?.members.filter((member) => member.trim().length > 0) ?? []

  return (
    <Card variant="hero" className="p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0 flex-1">
          <span className="inline-flex rounded-pill bg-white/15 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-white">
            Profil belajar lokal
          </span>
          <h2 className="mt-3 break-words text-2xl font-bold leading-tight">
            {profile?.studentName ?? 'Siswa Kelas IV'}
          </h2>
          <p className="mt-1 text-sm text-primary-100">
            {profile?.groupName ?? 'Kelompok 1'} · Kelas {profile?.className ?? 'IV'}
            {profile?.absentNumber ? ` · No. Absen ${profile.absentNumber}` : ''}
          </p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {members.length > 0 ? (
              members.map((member, index) => (
                <span key={`${member}-${index}`} className="rounded-pill bg-white/10 px-2 py-1 text-[11px] text-white">
                  {index + 1}. {member}
                </span>
              ))
            ) : (
              <span className="text-[11px] text-primary-100">
                Lengkapi nama anggota kelompok di halaman Pengaturan.
              </span>
            )}
          </div>
        </div>
        <ProgressRing value={progress?.percent ?? 0} label="Progres belajar keseluruhan" />
      </div>

      <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-3">
        {(progress?.milestones ?? []).map((milestone) => (
          <Link
            key={milestone.id}
            to={milestone.to}
            className={cn(
              'flex min-h-[44px] items-center gap-2 rounded-md border border-white/15 px-2.5 py-2 text-[11px] leading-tight transition-colors',
              milestone.completed ? 'bg-white/15' : 'bg-white/5 hover:bg-white/10',
            )}
          >
            {milestone.completed ? (
              <CircleCheck className="h-4 w-4 shrink-0 text-accent-500" aria-hidden="true" />
            ) : (
              <Circle className="h-4 w-4 shrink-0 text-white/40" aria-hidden="true" />
            )}
            <span className="min-w-0">
              <span className="block truncate font-semibold text-white">{milestone.label}</span>
              <span className="block truncate text-primary-100">{milestone.description}</span>
            </span>
          </Link>
        ))}
      </div>

      <Button asChild variant="accent" size="sm" className="mt-4">
        <Link to="/pengaturan">
          <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
          Edit profil belajar
        </Link>
      </Button>
    </Card>
  )
}
