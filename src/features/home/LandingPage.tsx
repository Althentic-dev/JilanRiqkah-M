import {
  ArrowRight,
  BookOpen,
  Download,
  Layers,
  MapPin,
  ShieldCheck,
  Sparkles,
  Target,
  WifiOff,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Card, CardContent } from '@/components/ui/Card'
import { useToast } from '@/components/ui/Toast'
import {
  guidingQuestions,
  learningObjectives,
  meaningfulUnderstanding,
  moduleIdentity,
} from '@/data/moduleInfo'
import { useInstallPrompt } from '@/hooks/useInstallPrompt'
import { SdaIllustration } from './SdaIllustration'

const highlights = [
  {
    icon: BookOpen,
    title: '4 Bagian Materi',
    description: 'Pengertian, klasifikasi, pemanfaatan, dan pelestarian SDA.',
  },
  {
    icon: Layers,
    title: '18 Flashcards',
    description: 'Kartu benda alam interaktif dengan filter kategori.',
  },
  {
    icon: Target,
    title: '10 PG + 2 Uraian',
    description: 'Evaluasi dengan nilai akhir maksimal 100 sesuai pedoman modul.',
  },
  {
    icon: ShieldCheck,
    title: 'Tanpa akun',
    description: 'Semua progres tersimpan di perangkatmu melalui IndexedDB.',
  },
]

export function LandingPage() {
  const { canInstall, installed, promptInstall } = useInstallPrompt()
  const { toast } = useToast()

  const handleInstall = async () => {
    const result = await promptInstall()
    if (result === 'unavailable') {
      toast({
        title: 'Belum bisa dipasang',
        description: 'Buka menu browser lalu pilih "Instal aplikasi" atau "Tambahkan ke layar utama".',
        variant: 'info',
      })
    }
  }

  return (
    <div className="min-h-dvh bg-canvas">
      <header className="mx-auto flex w-full max-w-content items-center justify-between gap-2 px-4 py-3 sm:px-6">
        <Link to="/" className="flex min-h-[44px] items-center gap-2 rounded-md px-1" aria-label="Beranda NusaAlam">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-gradient-to-br from-primary-900 to-primary-600 text-white">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="text-sm font-bold text-primary-700">NusaAlam</span>
        </Link>
        <div className="flex items-center gap-2">
          {canInstall ? (
            <Button size="sm" variant="outline" onClick={() => void handleInstall()}>
              <Download className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">Pasang aplikasi</span>
              <span className="sm:hidden">Pasang</span>
            </Button>
          ) : null}
          <Button asChild size="sm" variant="secondary">
            <Link to="/belajar">Masuk</Link>
          </Button>
        </div>
      </header>

      <main className="mx-auto w-full max-w-content px-4 pb-12 sm:px-6">
        <section className="grid items-center gap-5 rounded-xl border border-line bg-surface p-5 shadow-card sm:p-8 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="min-w-0">
            <div className="mb-3 flex flex-wrap gap-1.5">
              <Badge variant="primary">IPAS Kelas IV</Badge>
              <Badge variant="accent">Fase B</Badge>
              <Badge variant="neutral">Discovery Learning</Badge>
            </div>
            <h1 className="text-3xl font-bold leading-[1.1] text-primary-900 sm:text-4xl lg:text-[2.75rem]">
              NusaAlam
            </h1>
            <p className="mt-2 text-base font-bold text-accent-700 sm:text-lg">
              Mengenal sumber daya alam dan pemanfaatannya
            </p>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-secondary sm:text-base">
              Belajar sambil menjelajah! Pelajari jenis dan sifat sumber daya alam, temukan
              pemanfaatannya dalam kehidupan sehari-hari, lalu uji pemahamanmu lewat evaluasi yang seru.
            </p>
            <div className="mt-5 flex flex-col gap-2 sm:flex-row">
              <Button asChild size="lg">
                <Link to="/belajar">
                  Mulai petualangan
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to="/materi">
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  Baca materi dulu
                </Link>
              </Button>
            </div>
            {installed ? (
              <p className="mt-3 text-xs font-bold text-success">Aplikasi sudah terpasang di perangkat ini.</p>
            ) : null}
          </div>
          <SdaIllustration className="w-full" />
        </section>

        <section className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4" aria-label="Ringkasan isi">
          {highlights.map((item) => (
            <Card key={item.title} className="p-4">
              <span className="mb-2 inline-flex h-10 w-10 items-center justify-center rounded-md bg-primary-50 text-primary-700">
                <item.icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h2 className="text-sm font-bold text-ink">{item.title}</h2>
              <p className="mt-1 text-xs leading-relaxed text-ink-muted">{item.description}</p>
            </Card>
          ))}
        </section>

        <section className="mt-8 grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
          <Card>
            <CardContent>
              <h2 className="text-lg font-bold text-ink">Setelah belajar, kamu bisa…</h2>
              <ul className="mt-3 space-y-2.5">
                {learningObjectives.map((item, index) => (
                  <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-ink-secondary">
                    <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent-500 text-xs font-bold text-primary-900">
                      {index + 1}
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <div className="space-y-4">
            <Card variant="hero">
              <CardContent>
                <h2 className="text-lg font-bold">Belajar di mana saja</h2>
                <p className="mt-1 text-sm leading-relaxed text-primary-100">
                  Aplikasi ini bisa dipasang seperti aplikasi biasa. Setelah dibuka sekali, materi inti
                  tetap tersedia saat offline.
                </p>
                <p className="mt-3 flex items-start gap-2 text-xs font-semibold leading-relaxed text-accent-500">
                  <WifiOff className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  Data tetap di perangkat ini. Tidak ada akun, iklan, atau pengiriman data siswa.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent>
                <h2 className="text-sm font-bold text-ink">Tentang modul</h2>
                <dl className="mt-2 space-y-1 text-xs text-ink-muted">
                  <div className="flex justify-between gap-2">
                    <dt>Penyusun</dt>
                    <dd className="text-right font-bold text-ink">{moduleIdentity.author}</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt>NPM</dt>
                    <dd className="text-right font-bold text-ink">{moduleIdentity.npm}</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt>Institusi</dt>
                    <dd className="text-right font-bold text-ink">{moduleIdentity.institution}</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt>Tahun ajaran</dt>
                    <dd className="text-right font-bold text-ink">{moduleIdentity.academicYear}</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt>Alokasi</dt>
                    <dd className="text-right font-bold text-ink">{moduleIdentity.timeAllocation}</dd>
                  </div>
                </dl>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mt-8 grid gap-4 md:grid-cols-2">
          <Card variant="highlight">
            <CardContent>
              <h2 className="flex items-center gap-2 text-base font-bold text-ink">
                <Sparkles className="h-4 w-4 text-accent-600" aria-hidden="true" />
                Pemahaman Bermakna
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">{meaningfulUnderstanding}</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent>
              <h2 className="flex items-center gap-2 text-base font-bold text-ink">
                <MapPin className="h-4 w-4 text-primary-600" aria-hidden="true" />
                Pertanyaan Pemantik
              </h2>
              <ul className="mt-2 space-y-2">
                {guidingQuestions.map((question, index) => (
                  <li key={question} className="flex gap-2 text-sm leading-relaxed text-ink-secondary">
                    <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary-50 text-xs font-bold text-primary-700">
                      {index + 1}
                    </span>
                    <span className="italic">“{question}”</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </section>

        <footer className="mt-10 border-t border-line pt-4 text-center text-xs leading-relaxed text-ink-muted">
          <p className="font-bold text-primary-700">Modul Ajar IPAS Kelas IV SD, Kurikulum Merdeka</p>
          <p>
            Disusun oleh {moduleIdentity.author} ({moduleIdentity.npm}), {moduleIdentity.institution}
          </p>
        </footer>
      </main>
    </div>
  )
}
