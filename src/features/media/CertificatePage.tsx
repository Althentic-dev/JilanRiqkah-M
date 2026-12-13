import { ArrowLeft, Award, Info, Printer, Star, Trophy } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageHeader } from '@/components/common/PageHeader'
import { StarRating } from '@/components/media/StarRating'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Card, CardContent } from '@/components/ui/Card'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { useActiveProfile } from '@/hooks/useActiveProfile'
import { useGameProgress } from '@/hooks/useGameProgress'
import { CERTIFICATE_STAR_THRESHOLD, MAX_TOTAL_STARS } from '@/utils/games'
import { formatDateId } from '@/utils/formatters'
import { gameMeta, gameOrder } from './game-meta'

export function CertificatePage() {
  const profile = useActiveProfile()
  const { byGame, totalStars, points } = useGameProgress()
  const eligible = totalStars >= CERTIFICATE_STAR_THRESHOLD

  return (
    <>
      <PageHeader
        eyebrow="Media Digital"
        title="Sertifikat Pencapaian"
        description={`Kumpulkan minimal ${CERTIFICATE_STAR_THRESHOLD} dari ${MAX_TOTAL_STARS} bintang untuk membuka sertifikat belajar.`}
        breadcrumbs={[
          { label: 'Beranda', to: '/belajar' },
          { label: 'Media Digital', to: '/media' },
          { label: 'Sertifikat' },
        ]}
        actions={
          eligible ? (
            <Button onClick={() => window.print()}>
              <Printer className="h-4 w-4" aria-hidden="true" />
              Cetak / simpan PDF
            </Button>
          ) : (
            <Badge variant="warning">Belum terbuka</Badge>
          )
        }
      />

      {!eligible ? (
        <Card className="mx-auto max-w-2xl text-center">
          <CardContent>
            <span className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-full bg-subtle text-ink-muted">
              <Award className="h-8 w-8" aria-hidden="true" />
            </span>
            <h2 className="mt-2 text-xl font-bold text-ink">Sertifikat masih terkunci</h2>
            <p className="mt-1 text-sm text-ink-secondary">
              Kamu punya <strong>{totalStars}</strong> bintang. Butuh {CERTIFICATE_STAR_THRESHOLD} bintang
              untuk membukanya. Mainkan tantangan berikut untuk menambah bintang.
            </p>
            <ProgressBar
              value={(totalStars / CERTIFICATE_STAR_THRESHOLD) * 100}
              className="mx-auto mt-3 max-w-sm"
              label="Menuju sertifikat"
              tone="accent"
            />
            <ul className="mx-auto mt-4 max-w-md space-y-1.5 text-left">
              {gameOrder.map((key) => {
                const meta = gameMeta[key]
                return (
                  <li key={key} className="flex items-center gap-2 rounded-sm bg-canvas px-3 py-2">
                    <meta.icon className="h-4 w-4 shrink-0 text-primary-600" aria-hidden="true" />
                    <span className="min-w-0 flex-1 text-sm font-bold text-ink">{meta.title}</span>
                    <StarRating stars={byGame.get(key)?.bestStars ?? 0} size={13} />
                    <Button asChild size="sm" variant="ghost">
                      <Link to={meta.to}>Main</Link>
                    </Button>
                  </li>
                )
              })}
            </ul>
            <Button asChild variant="outline" className="mt-4">
              <Link to="/media">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Kembali ke Media Digital
              </Link>
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div>
          <article
            data-testid="certificate"
            className="relative mx-auto max-w-3xl overflow-hidden rounded-xl border-[10px] border-double border-primary-700 bg-surface p-5 text-center shadow-card sm:p-10 print:max-w-none print:border-4 print:shadow-none"
          >
            <div className="pointer-events-none absolute inset-3 rounded-lg border border-accent-500" aria-hidden="true" />
            <div className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-accent-100" aria-hidden="true" />
            <div className="pointer-events-none absolute -bottom-16 -left-16 h-44 w-44 rounded-full bg-primary-50" aria-hidden="true" />

            <div className="relative">
              <div className="mx-auto mb-2 inline-flex h-14 w-14 items-center justify-center rounded-full bg-primary-700 text-accent-500">
                <Award className="h-7 w-7" aria-hidden="true" />
              </div>
              <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-accent-700">NusaAlam</p>
              <h2 className="mt-1 font-serif text-3xl font-bold text-primary-900 sm:text-4xl">
                Sertifikat Pencapaian
              </h2>
              <p className="mt-3 text-xs text-ink-muted">Diberikan dengan bangga kepada</p>
              <p className="mt-1 text-2xl font-bold text-primary-900 sm:text-3xl">
                {profile?.studentName ?? 'Siswa'}
              </p>
              {profile?.className ? (
                <p className="text-sm font-bold text-ink-muted">Kelas {profile.className}</p>
              ) : null}
              <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-ink">
                atas keberhasilan menyelesaikan rangkaian <strong>Media Digital</strong> pembelajaran
                “Mengenal Sumber Daya Alam dan Pemanfaatannya” dengan koleksi{' '}
                <strong>
                  {totalStars} dari {MAX_TOTAL_STARS} bintang
                </strong>{' '}
                ({points} poin).
              </p>

              <div className="mx-auto mt-4 flex max-w-md flex-wrap items-center justify-center gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-50 px-3 py-1.5 text-xs font-bold text-accent-700">
                  <Star className="h-3.5 w-3.5" aria-hidden="true" /> {totalStars} bintang
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-50 px-3 py-1.5 text-xs font-bold text-primary-700">
                  <Trophy className="h-3.5 w-3.5" aria-hidden="true" /> {points} poin
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-success-soft px-3 py-1.5 text-xs font-bold text-success">
                  <Award className="h-3.5 w-3.5" aria-hidden="true" /> 4 tantangan
                </span>
              </div>

              <div className="mt-8 flex flex-col items-center justify-between gap-5 text-xs sm:flex-row sm:items-end">
                <div className="text-center sm:text-left">
                  <p className="font-bold text-ink-muted">Tanggal</p>
                  <p className="font-bold text-primary-900">{formatDateId()}</p>
                </div>
                <div className="text-center">
                  <p className="font-serif text-lg italic text-primary-900">NusaAlam</p>
                  <div className="mx-auto mt-0.5 h-px w-44 bg-line" />
                  <p className="mt-0.5 font-bold text-ink-muted">Sertifikat belajar digital</p>
                </div>
              </div>
            </div>
          </article>

          <p className="mx-auto mt-3 flex max-w-3xl items-start gap-1.5 text-[11px] leading-relaxed text-ink-muted print:hidden">
            <Info className="mt-0.5 h-3 w-3 shrink-0" aria-hidden="true" />
            Ini adalah sertifikat pencapaian belajar dari aplikasi, bukan sertifikat resmi sekolah. Data
            bintang tersimpan di perangkat ini; gunakan tombol cetak untuk menyimpan sebagai PDF.
          </p>

          <div className="mx-auto mt-4 flex max-w-3xl flex-wrap justify-center gap-2 print:hidden">
            <Button onClick={() => window.print()}>
              <Printer className="h-4 w-4" aria-hidden="true" />
              Cetak / simpan PDF
            </Button>
            <Button asChild variant="outline">
              <Link to="/media/bintang">
                <Star className="h-4 w-4" aria-hidden="true" />
                Koleksi bintang
              </Link>
            </Button>
          </div>
        </div>
      )}
    </>
  )
}
