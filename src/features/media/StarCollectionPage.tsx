import { Award, Crown, Flag, Gamepad2, Puzzle, Search, Star, Target, Trophy } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageHeader } from '@/components/common/PageHeader'
import { StarRating } from '@/components/media/StarRating'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Card, CardContent } from '@/components/ui/Card'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { useGameProgress } from '@/hooks/useGameProgress'
import { CERTIFICATE_STAR_THRESHOLD, MAX_TOTAL_STARS } from '@/utils/games'
import { formatDateTimeId } from '@/utils/formatters'
import { gameMeta, gameOrder } from './game-meta'

interface Achievement {
  id: string
  title: string
  description: string
  icon: typeof Star
  unlocked: boolean
}

export function StarCollectionPage() {
  const { byGame, totalStars, points, played } = useGameProgress()

  const achievements: Achievement[] = [
    {
      id: 'first-step',
      title: 'Langkah Pertama',
      description: 'Mainkan satu tantangan Media Digital.',
      icon: Flag,
      unlocked: played > 0,
    },
    {
      id: 'collector',
      title: 'Kolektor Bintang',
      description: 'Kumpulkan 6 bintang.',
      icon: Star,
      unlocked: totalStars >= 6,
    },
    {
      id: 'full-stars',
      title: 'Bintang Penuh',
      description: `Kumpulkan ${MAX_TOTAL_STARS} bintang dari semua tantangan.`,
      icon: Crown,
      unlocked: totalStars >= MAX_TOTAL_STARS,
    },
    {
      id: 'wheel-master',
      title: 'Pemutar Roda',
      description: 'Dapatkan 3 bintang di Roda Putar Interaksi.',
      icon: Gamepad2,
      unlocked: (byGame.get('wheel')?.bestStars ?? 0) === 3,
    },
    {
      id: 'detective-master',
      title: 'Detektif Ulung',
      description: 'Dapatkan 3 bintang di Detektif SDA.',
      icon: Search,
      unlocked: (byGame.get('detective')?.bestStars ?? 0) === 3,
    },
    {
      id: 'matching-master',
      title: 'Pencocok Hebat',
      description: 'Dapatkan 3 bintang di Cocokkan Pasangan.',
      icon: Puzzle,
      unlocked: (byGame.get('matching')?.bestStars ?? 0) === 3,
    },
    {
      id: 'quiz-master',
      title: 'Juara Kuis',
      description: 'Dapatkan 3 bintang di Kuis Tantangan.',
      icon: Target,
      unlocked: (byGame.get('quiz')?.bestStars ?? 0) === 3,
    },
    {
      id: 'certificate-ready',
      title: 'Siap Sertifikat',
      description: `Kumpulkan ${CERTIFICATE_STAR_THRESHOLD} bintang untuk membuka sertifikat.`,
      icon: Award,
      unlocked: totalStars >= CERTIFICATE_STAR_THRESHOLD,
    },
  ]

  const unlockedCount = achievements.filter((item) => item.unlocked).length

  return (
    <>
      <PageHeader
        eyebrow="Media Digital"
        title="Koleksi Bintang"
        description="Semua bintang dan lencana yang kamu kumpulkan dari mini-game, tersimpan di perangkat ini."
        breadcrumbs={[
          { label: 'Beranda', to: '/belajar' },
          { label: 'Media Digital', to: '/media' },
          { label: 'Koleksi Bintang' },
        ]}
        actions={
          <Badge variant="accent">
            {unlockedCount}/{achievements.length} lencana
          </Badge>
        }
      />

      <Card variant="hero" className="mb-4">
        <CardContent>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-wide text-accent-500">Total koleksi</p>
              <p className="mt-1 flex flex-wrap items-center gap-2 text-3xl font-bold">
                <Star className="h-7 w-7 fill-accent-500 text-accent-500" aria-hidden="true" />
                {totalStars}
                <span className="text-base text-primary-100">/ {MAX_TOTAL_STARS} bintang</span>
              </p>
              <p className="mt-1 text-xs text-primary-100">
                {points} poin · {played}/4 tantangan dimainkan
              </p>
            </div>
            <Button asChild variant="secondary" size="sm">
              <Link to="/media/sertifikat">
                <Award className="h-4 w-4" aria-hidden="true" />
                Sertifikat
              </Link>
            </Button>
          </div>
          <div className="mt-3">
            <ProgressBar value={(totalStars / MAX_TOTAL_STARS) * 100} tone="accent" label="Koleksi bintang" />
          </div>
        </CardContent>
      </Card>

      <section aria-labelledby="per-game" className="mb-4">
        <h2 id="per-game" className="mb-2 flex items-center gap-2 text-lg font-bold text-ink">
          <Gamepad2 className="h-5 w-5 text-primary-600" aria-hidden="true" />
          Bintang per tantangan
        </h2>
        <div className="space-y-2">
          {gameOrder.map((key) => {
            const meta = gameMeta[key]
            const progress = byGame.get(key)
            const stars = progress?.bestStars ?? 0
            return (
              <Card key={key}>
                <CardContent className="flex flex-wrap items-center gap-3 p-3.5">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-primary-50 text-primary-700">
                    <meta.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="truncate text-sm font-bold text-ink">{meta.title}</h3>
                    <p className="text-[11px] text-ink-muted">
                      {progress?.plays
                        ? `${progress.plays}× dimainkan · skor terbaik ${progress.bestScore} · ${formatDateTimeId(progress.lastPlayedAt)}`
                        : 'Belum dimainkan'}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <StarRating stars={stars} />
                    <Button asChild size="sm" variant="outline">
                      <Link to={meta.to}>Main</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </section>

      <section aria-labelledby="achievements">
        <h2 id="achievements" className="mb-2 flex items-center gap-2 text-lg font-bold text-ink">
          <Trophy className="h-5 w-5 text-accent-600" aria-hidden="true" />
          Lencana pencapaian
        </h2>
        <div className="grid gap-2.5 sm:grid-cols-2 xl:grid-cols-4">
          {achievements.map((achievement) => (
            <Card
              key={achievement.id}
              className={achievement.unlocked ? 'border-accent-100 bg-accent-50' : 'opacity-80'}
            >
              <CardContent className="flex items-start gap-2 p-3.5">
                <span
                  className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
                    achievement.unlocked ? 'bg-accent-500 text-primary-900' : 'bg-subtle text-ink-muted'
                  }`}
                >
                  <achievement.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <h3 className="text-sm font-bold text-ink">{achievement.title}</h3>
                  <p className="text-[11px] leading-snug text-ink-muted">{achievement.description}</p>
                  <p
                    className={`mt-1 text-[10px] font-bold uppercase ${
                      achievement.unlocked ? 'text-success' : 'text-ink-muted'
                    }`}
                  >
                    {achievement.unlocked ? 'Terbuka' : 'Terkunci'}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </>
  )
}
