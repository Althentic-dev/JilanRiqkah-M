import { Award, Gamepad2, Lightbulb, ShieldCheck, Star } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageHeader } from '@/components/common/PageHeader'
import { SoundToggle } from '@/components/media/SoundToggle'
import { StarRating } from '@/components/media/StarRating'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { useGameProgress } from '@/hooks/useGameProgress'
import {
  CERTIFICATE_STAR_THRESHOLD,
  MAX_STARS_PER_GAME,
  MAX_TOTAL_STARS,
} from '@/utils/games'
import { gameMeta, gameOrder } from './game-meta'

const quickLinks = [
  { to: '/belajar', label: 'Dashboard' },
  { to: '/materi', label: 'Materi' },
  { to: '/media', label: 'Media Digital' },
  { to: '/media/kuis', label: 'Kuis Tantangan' },
  { to: '/media/bintang', label: 'Koleksi Bintang' },
  { to: '/media/sertifikat', label: 'Sertifikat' },
]

export function MediaHubPage() {
  const { byGame, totalStars, points, played } = useGameProgress()
  const certificatePercent = Math.min(100, Math.round((totalStars / CERTIFICATE_STAR_THRESHOLD) * 100))

  return (
    <>
      <PageHeader
        eyebrow="Media Digital"
        title="Ruang Bermain & Tantangan"
        description="Kumpulkan bintang lewat mini-game dan kuis interaksi sumber daya alam. Semua tersimpan di perangkat ini."
        breadcrumbs={[{ label: 'Beranda', to: '/belajar' }, { label: 'Media Digital' }]}
        actions={<Badge variant="accent">4 tantangan</Badge>}
      />

      <Card className="mb-4">
        <CardContent className="flex flex-wrap items-center gap-1.5">
          {quickLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="inline-flex min-h-[44px] items-center rounded-pill border-2 border-primary-100 bg-surface px-3.5 text-xs font-bold text-primary-700 transition hover:border-primary-500 hover:bg-primary-50"
            >
              {link.label}
            </Link>
          ))}
          <SoundToggle />
        </CardContent>
      </Card>

      <Card variant="hero" className="mb-4">
        <CardContent>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <p className="text-xs font-bold uppercase tracking-wide text-accent-500">Koleksi bintang</p>
              <p className="mt-0.5 flex flex-wrap items-center gap-2 text-2xl font-bold">
                <StarRating stars={3} size={22} className="shrink-0" label="Tiga bintang" />
                {totalStars}/{MAX_TOTAL_STARS}
                <span className="text-sm font-bold text-primary-100">| {points} poin</span>
              </p>
              <p className="mt-1 text-xs text-primary-100">
                {played} dari 4 tantangan pernah dimainkan. Bintang terbaik per game disimpan untuk profil ini.
              </p>
            </div>
            <Button asChild variant="secondary" size="sm" className="shrink-0">
              <Link to="/media/bintang">
                <Star className="h-4 w-4" aria-hidden="true" />
                Lihat koleksi
              </Link>
            </Button>
          </div>
          <div className="mt-4 rounded-md bg-white/10 p-2.5">
            <div className="mb-1 flex items-center justify-between gap-2 text-[11px] font-bold text-primary-100">
              <span>Menuju sertifikat</span>
              <span>
                {Math.min(totalStars, CERTIFICATE_STAR_THRESHOLD)}/{CERTIFICATE_STAR_THRESHOLD} bintang
              </span>
            </div>
            <ProgressBar value={certificatePercent} tone="accent" />
          </div>
        </CardContent>
      </Card>

      <section aria-labelledby="game-list">
        <h2 id="game-list" className="mb-2 flex items-center gap-2 text-lg font-bold text-ink">
          <Gamepad2 className="h-5 w-5 text-primary-600" aria-hidden="true" />
          Petualangan Game
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {gameOrder.map((key) => {
            const meta = gameMeta[key]
            const progress = byGame.get(key)
            const stars = progress?.bestStars ?? 0
            return (
              <Card key={key} className="flex flex-col">
                <CardContent className="flex flex-1 flex-col">
                  <div className="flex items-start justify-between gap-2">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-md bg-primary-50 text-primary-700">
                      <meta.icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <StarRating
                      stars={stars}
                      max={MAX_STARS_PER_GAME}
                      label={`Bintang terbaik ${stars} dari 3`}
                    />
                  </div>
                  <h3 className="mt-2 text-sm font-bold text-ink">{meta.title}</h3>
                  <p className="mt-0.5 flex-1 text-xs leading-relaxed text-ink-muted">{meta.description}</p>
                  <p className="mt-2 text-[11px] font-bold text-ink-muted">
                    {progress?.plays ? `Dimainkan ${progress.plays}× · skor ${progress.bestScore}` : 'Belum dimainkan'}
                  </p>
                  <Button asChild size="sm" className="mt-2 w-full" variant={stars > 0 ? 'outline' : 'primary'}>
                    <Link to={meta.to}>{stars > 0 ? 'Main lagi' : 'Mainkan'}</Link>
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </section>

      <div className="mt-4 grid gap-3 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Lightbulb className="h-4 w-4 text-accent-600" aria-hidden="true" />
              Cara mendapat bintang
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-1 text-xs leading-relaxed text-ink-secondary">
              <li className="flex gap-1.5">
                <Star className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-500" aria-hidden="true" />
                Setiap tantangan memberi maksimal 3 bintang.
              </li>
              <li className="flex gap-1.5">
                <Star className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-500" aria-hidden="true" />
                Bintang terbaik disimpan; bermain lagi tidak menurunkan koleksimu.
              </li>
              <li className="flex gap-1.5">
                <Award className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-500" aria-hidden="true" />
                Kumpulkan {CERTIFICATE_STAR_THRESHOLD} bintang untuk membuka sertifikat.
              </li>
            </ul>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-success" aria-hidden="true" />
              Tanpa akun, tetap tersimpan
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xs leading-relaxed text-ink-secondary">
              Bintang disimpan di IndexedDB browser ini bersama data profil lokal. Tidak ada leaderboard
              online atau pengiriman data siswa. Menghapus data situs akan menghapus koleksi bintang, jadi
              buat backup dari Pengaturan.
            </p>
          </CardContent>
        </Card>
      </div>
    </>
  )
}
