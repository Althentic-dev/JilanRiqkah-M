import {
  Award,
  BookOpen,
  Brain,
  Check,
  Download,
  Gamepad2,
  Home,
  Layers,
  Rocket,
  ShieldCheck,
  Sparkles,
  Star,
  Target,
} from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { SoundToggle } from '@/components/media/SoundToggle'
import { Button } from '@/components/ui/Button'
import { Card, CardContent } from '@/components/ui/Card'
import { Input } from '@/components/ui/FormField'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { useToast } from '@/components/ui/Toast'
import {
  guidingQuestions,
  learningObjectives,
  meaningfulUnderstanding,
  moduleIdentity,
} from '@/data/moduleInfo'
import { saveProfile } from '@/db/repositories/profileRepository'
import { useActiveProfile } from '@/hooks/useActiveProfile'
import { useGameProgress } from '@/hooks/useGameProgress'
import { useInstallPrompt } from '@/hooks/useInstallPrompt'
import { CERTIFICATE_STAR_THRESHOLD, MAX_TOTAL_STARS } from '@/utils/games'
import { SdaIllustration } from './SdaIllustration'

const quickLinks = [
  { to: '/belajar', label: 'Beranda', icon: Home },
  { to: '/materi', label: 'Materi', icon: BookOpen },
  { to: '/media', label: 'Petualangan Game', icon: Gamepad2 },
  { to: '/media/kuis', label: 'Kuis Tantangan', icon: Brain },
  { to: '/media/bintang', label: 'Koleksi Bintang', icon: Star },
  { to: '/media/sertifikat', label: 'Sertifikat', icon: Award },
]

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

function QuickPill({ to, label, icon: Icon }: (typeof quickLinks)[number]) {
  return (
    <Link
      to={to}
      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-pill border-2 border-primary-100 bg-surface px-3.5 py-2 text-xs font-bold text-primary-900 shadow-card transition hover:-translate-y-0.5 hover:border-primary-500 hover:bg-primary-50 sm:text-sm"
    >
      <Icon className="h-4 w-4 shrink-0 text-primary-600" aria-hidden="true" />
      {label}
    </Link>
  )
}

export function LandingPage() {
  const profile = useActiveProfile()
  const navigate = useNavigate()
  const { toast } = useToast()
  const { totalStars, points } = useGameProgress()
  const { canInstall, installed, promptInstall } = useInstallPrompt()
  const [name, setName] = useState<string | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const currentName = name ?? profile?.studentName ?? ''
  const trimmedName = currentName.trim()
  const nameSaved = Boolean(profile && trimmedName.length > 0 && trimmedName === profile.studentName)

  const persistName = async (value: string) => {
    const trimmed = value.trim()
    if (!profile || !trimmed || trimmed === profile.studentName) return
    await saveProfile(
      {
        studentName: trimmed,
        absentNumber: profile.absentNumber,
        groupName: profile.groupName,
        className: profile.className,
        members: profile.members,
      },
      profile.id,
    )
  }

  useEffect(() => {
    if (name === null || !profile) return
    const trimmed = name.trim()
    if (!trimmed || trimmed === profile.studentName) return
    const timer = setTimeout(() => {
      void saveProfile(
        {
          studentName: trimmed,
          absentNumber: profile.absentNumber,
          groupName: profile.groupName,
          className: profile.className,
          members: profile.members,
        },
        profile.id,
      )
    }, 600)
    return () => clearTimeout(timer)
  }, [name, profile])

  const handleStart = async () => {
    if (!trimmedName) {
      toast({ title: 'Nama wajib diisi', description: 'Tulis namamu dulu, ya.', variant: 'error' })
      inputRef.current?.focus()
      return
    }
    await persistName(trimmedName)
    navigate('/belajar')
  }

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
      <div className="bg-gradient-to-b from-primary-50 via-canvas to-canvas">
        <main className="mx-auto w-full max-w-3xl px-4 pb-12 pt-5 sm:px-6">
          <section aria-label="Menu cepat" className="flex flex-col items-center gap-2">
            <div className="flex flex-wrap justify-center gap-2">
              <QuickPill {...quickLinks[0]} />
              <QuickPill {...quickLinks[1]} />
            </div>
            <QuickPill {...quickLinks[2]} />
            <div className="flex flex-wrap justify-center gap-2">
              <QuickPill {...quickLinks[3]} />
              <QuickPill {...quickLinks[4]} />
            </div>
            <div className="flex flex-wrap justify-center gap-2">
              <QuickPill {...quickLinks[5]} />
              <SoundToggle
                alwaysShowLabel
                className="border-2 border-accent-500 bg-accent-50 text-accent-700 hover:bg-accent-100"
              />
            </div>
          </section>

          <div className="mx-auto mt-3 max-w-md text-center">
            <p className="inline-flex items-center gap-1.5 text-base font-bold text-primary-900">
              <Star className="h-4 w-4 fill-accent-500 text-accent-500" aria-hidden="true" />
              {totalStars}/{MAX_TOTAL_STARS}
              <span className="text-ink-muted">|</span>
              {points} poin
            </p>
            <ProgressBar
              value={(totalStars / MAX_TOTAL_STARS) * 100}
              className="mt-1.5"
              tone="accent"
              label="Koleksi bintang"
            />
            <p className="mt-1 text-[10px] font-medium text-ink-muted">
              Sertifikat terbuka di {CERTIFICATE_STAR_THRESHOLD} bintang
            </p>
          </div>

          <section className="mt-4 rounded-xl border border-line bg-surface p-5 shadow-card sm:p-6">
            <div className="grid items-center gap-4 lg:grid-cols-[1fr_210px]">
              <div className="min-w-0 text-center lg:text-left">
                <div className="flex items-center justify-center gap-2 lg:justify-start">
                  <span className="flex h-9 w-9 items-center justify-center rounded-md bg-gradient-to-br from-primary-900 to-primary-600 text-white">
                    <Sparkles className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="text-xs font-bold uppercase tracking-wide text-primary-700">NusaAlam</span>
                </div>

                <h1 className="mt-2 text-2xl font-bold text-primary-900 sm:text-3xl">
                  Siapa namamu, petualang?
                </h1>

                <div className="mt-3">
                  <label htmlFor="landing-name" className="sr-only">
                    Nama petualang
                  </label>
                  <Input
                    ref={inputRef}
                    id="landing-name"
                    value={currentName}
                    onChange={(event) => setName(event.target.value)}
                    onBlur={() => void persistName(currentName)}
                    maxLength={80}
                    placeholder="Tulis namamu"
                    className="h-12 rounded-lg border-2 border-accent-500 text-center text-base focus:border-accent-600 focus:ring-accent-100"
                  />
                </div>

                <Button
                  size="lg"
                  variant="accent"
                  className="mt-3 w-full sm:w-auto"
                  onClick={() => void handleStart()}
                >
                  <Rocket className="h-4 w-4" aria-hidden="true" />
                  Mulai Petualangan
                </Button>

                <p className="mt-1.5 flex items-center justify-center gap-1 text-[11px] text-ink-muted lg:justify-start">
                  {trimmedName ? (
                    <>
                      <Check className="h-3 w-3 text-success" aria-hidden="true" />
                      {nameSaved ? 'Nama tersimpan di profil lokal.' : 'Nama tersimpan otomatis.'}
                    </>
                  ) : (
                    'Isi nama untuk memulai.'
                  )}
                </p>

                <div className="mt-4 space-y-0.5 text-xs leading-relaxed text-ink-secondary">
                  <p>
                    {moduleIdentity.subject} Fase B, Kelas IV SD, {moduleIdentity.semester}
                  </p>
                  <p>
                    <strong className="text-ink">Bab:</strong> {moduleIdentity.topic}
                  </p>
                  <p>
                    <strong className="text-ink">Penyusun:</strong> {moduleIdentity.author}
                  </p>
                </div>

                {canInstall && !installed ? (
                  <Button variant="ghost" size="sm" className="mt-2" onClick={() => void handleInstall()}>
                    <Download className="h-4 w-4" aria-hidden="true" />
                    Pasang aplikasi
                  </Button>
                ) : installed ? (
                  <p className="mt-2 text-[11px] font-bold text-success">Aplikasi sudah terpasang.</p>
                ) : null}
              </div>

              <SdaIllustration className="mx-auto w-full max-w-[210px]" />
            </div>
          </section>

          <section className="mt-4 rounded-xl border border-line bg-surface p-5 shadow-card">
            <h2 className="text-center text-lg font-bold text-primary-900">Tujuan petualanganmu</h2>
            <ul className="mt-3 space-y-2">
              {learningObjectives.map((objective, index) => (
                <li key={objective} className="flex gap-2.5 text-sm leading-relaxed text-ink-secondary">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent-50 text-[11px] font-bold text-accent-700">
                    {index + 1}
                  </span>
                  {objective}
                </li>
              ))}
            </ul>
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

          <section className="mt-6 grid gap-4 md:grid-cols-2">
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
                  <Target className="h-4 w-4 text-primary-600" aria-hidden="true" />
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
    </div>
  )
}
