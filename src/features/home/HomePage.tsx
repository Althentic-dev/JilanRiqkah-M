import {
  ArrowRight,
  Award,
  BookOpen,
  ChevronRight,
  ClipboardCheck,
  Gamepad2,
  Layers,
  Leaf,
  NotebookPen,
  Puzzle,
  Quote,
  UserRound,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageHeader } from '@/components/common/PageHeader'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { ProgressBar, ProgressRing } from '@/components/ui/ProgressBar'
import { Skeleton } from '@/components/common/LoadingState'
import { assessmentPlan, followUpPlan } from '@/data/moduleInfo'
import { wiseMessage } from '@/data/learningMaterials'
import { useActiveProfile } from '@/hooks/useActiveProfile'
import { useJourney, type JourneyIcon, type JourneyStatus } from '@/hooks/useJourney'
import { MeetingExplorer } from './MeetingExplorer'

const iconMap: Record<JourneyIcon, typeof BookOpen> = {
  book: BookOpen,
  layers: Layers,
  award: Award,
  notebook: NotebookPen,
  puzzle: Puzzle,
  gamepad: Gamepad2,
}

const statusMeta: Record<
  JourneyStatus,
  { label: string; variant: 'neutral' | 'accent' | 'success' }
> = {
  not_started: { label: 'Belum dimulai', variant: 'neutral' },
  in_progress: { label: 'Sedang dikerjakan', variant: 'accent' },
  completed: { label: 'Selesai', variant: 'success' },
}

export function HomePage() {
  const profile = useActiveProfile()
  const journey = useJourney()

  const groups = journey ? [...new Set(journey.items.map((item) => item.group))] : []

  return (
    <>
      <PageHeader
        eyebrow="Peta perjalanan"
        title={`Halo, ${profile?.studentName ?? 'Siswa Kelas IV'}!`}
        description="Lanjutkan petualanganmu mengenal sumber daya alam. Semua progres tersimpan di perangkat ini."
        actions={
          <Button asChild size="md">
            <Link to={journey?.nextItem.to ?? '/materi'}>
              {journey ? `Lanjutkan: ${journey.nextItem.title}` : 'Mulai belajar'}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        }
      />

      <Card variant="hero" className="mb-5 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-wide text-primary-100">Progres keseluruhan</p>
            <p className="mt-0.5 text-3xl font-bold">{journey?.overallPercent ?? 0}%</p>
            <p className="mt-1 text-xs text-primary-100">
              {journey ? `${journey.completedCount} dari ${journey.items.length} bagian selesai` : 'Memuat progres…'}
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-1.5 text-[11px] text-white">
              <span className="inline-flex items-center gap-1 rounded-pill bg-white/15 px-2 py-1">
                <UserRound className="h-3 w-3" aria-hidden="true" />
                {profile?.groupName ?? 'Kelompok 1'}
              </span>
              <span className="rounded-pill bg-white/15 px-2 py-1">Kelas {profile?.className ?? 'IV'}</span>
              {profile?.absentNumber ? (
                <span className="rounded-pill bg-white/15 px-2 py-1">No. {profile.absentNumber}</span>
              ) : null}
            </div>
          </div>
          <ProgressRing value={journey?.overallPercent ?? 0} label="Progres keseluruhan" />
        </div>
      </Card>

      {journey ? (
        <div className="space-y-6">
          {groups.map((group) => (
            <section key={group} aria-labelledby={`journey-${group}`}>
              <h2
                id={`journey-${group}`}
                className="mb-2 text-xs font-bold uppercase tracking-wider text-ink-muted"
              >
                {group}
              </h2>
              <div className="grid gap-2.5 sm:grid-cols-2 xl:grid-cols-3">
                {journey.items
                  .filter((item) => item.group === group)
                  .map((item) => {
                    const Icon = iconMap[item.icon]
                    const meta = statusMeta[item.status]
                    return (
                      <Link
                        key={item.key}
                        to={item.to}
                        className="group flex min-w-0 flex-col rounded-lg border border-line bg-surface p-3.5 shadow-card transition hover:-translate-y-0.5 hover:border-primary-100 hover:shadow-elevated"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-primary-50 text-primary-700">
                            <Icon className="h-4 w-4" aria-hidden="true" />
                          </span>
                          <Badge variant={meta.variant}>{meta.label}</Badge>
                        </div>
                        <h3 className="mt-2 text-sm font-bold leading-snug text-ink group-hover:underline">
                          {item.title}
                        </h3>
                        <p className="mt-0.5 flex-1 text-xs leading-relaxed text-ink-muted">
                          {item.description}
                        </p>
                        <div className="mt-3 flex items-center justify-between gap-2">
                          <ProgressBar value={item.progressPercent} className="flex-1" />
                          <span className="text-[11px] font-bold text-ink-muted">{item.progressPercent}%</span>
                        </div>
                      </Link>
                    )
                  })}
              </div>
            </section>
          ))}
        </div>
      ) : (
        <div className="grid gap-2.5 sm:grid-cols-2 xl:grid-cols-3">
          {[0, 1, 2, 3, 4, 5].map((item) => (
            <Skeleton key={item} className="h-36" />
          ))}
        </div>
      )}

      <div className="mt-5 grid gap-5 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-primary-600" aria-hidden="true" />
              Alur Pertemuan 1 &amp; 2
            </CardTitle>
          </CardHeader>
          <CardContent>
            <MeetingExplorer />
          </CardContent>
        </Card>

        <div className="flex flex-col gap-5">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ClipboardCheck className="h-4 w-4 text-primary-600" aria-hidden="true" />
                Rencana Asesmen
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2.5">
              {assessmentPlan.map((item) => (
                <div key={item.type} className="text-xs leading-relaxed text-ink-secondary">
                  <Badge variant="primary" className="mb-1">
                    {item.type}
                  </Badge>
                  <p>{item.description}</p>
                </div>
              ))}
              <div className="rounded-md bg-subtle p-2.5 text-xs leading-relaxed text-ink-secondary">
                <p>
                  <strong className="text-ink">Pengayaan:</strong> {followUpPlan.enrichment}
                </p>
                <p className="mt-1">
                  <strong className="text-ink">Remedial:</strong> {followUpPlan.remedial}
                </p>
              </div>
            </CardContent>
          </Card>

          <Card variant="highlight">
            <CardContent className="flex gap-2.5">
              <Quote className="h-5 w-5 shrink-0 text-accent-600" aria-hidden="true" />
              <div>
                <p className="text-sm font-medium leading-relaxed text-ink">{wiseMessage}</p>
                <p className="mt-2 flex items-center gap-1 text-[11px] font-bold text-accent-700">
                  <Leaf className="h-3.5 w-3.5" aria-hidden="true" />
                  Pesan Bijak Kelestarian Alam
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <p className="mt-6 flex items-center justify-center gap-1 text-center text-[11px] leading-relaxed text-ink-muted">
        <ChevronRight className="h-3 w-3" aria-hidden="true" />
        Progres tersimpan otomatis di perangkat ini. Tidak ada akun atau sinkronisasi cloud.
      </p>
    </>
  )
}
