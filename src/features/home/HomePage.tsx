import {
  Award,
  BookOpen,
  Brain,
  ChevronRight,
  ClipboardCheck,
  Compass,
  GraduationCap,
  HeartHandshake,
  Leaf,
  NotebookPen,
  Palette,
  Quote,
  Sparkles,
  Target,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageHeader } from '@/components/common/PageHeader'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/Accordion'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import {
  assessmentPlan,
  followUpPlan,
  guidingQuestions,
  learningObjectives,
  meaningfulUnderstanding,
  moduleIdentity,
  pancasilaProfile,
} from '@/data/moduleInfo'
import { wiseMessage } from '@/data/learningMaterials'
import { useActiveProfile } from '@/hooks/useActiveProfile'
import { useProgressSummary } from '@/hooks/useProgressSummary'
import { HeroSummary } from './HeroSummary'
import { MeetingExplorer } from './MeetingExplorer'

const quickActions = [
  { to: '/materi', label: 'Materi & Flashcards', icon: BookOpen, tone: 'bg-primary-50 text-primary-700' },
  { to: '/lkpd', label: 'LKPD Interaktif', icon: ClipboardCheck, tone: 'bg-hayati-soft text-hayati' },
  { to: '/evaluasi', label: 'Evaluasi Sumatif', icon: Award, tone: 'bg-accent-50 text-accent-700' },
  { to: '/refleksi', label: 'Refleksi Belajar', icon: NotebookPen, tone: 'bg-nonhayati-soft text-nonhayati' },
]

const pancasilaIcons = [Sparkles, HeartHandshake, Brain, Palette]

export function HomePage() {
  const profile = useActiveProfile()
  const progress = useProgressSummary()

  return (
    <>
      <PageHeader
        eyebrow="Discovery Dashboard"
        title={`Halo, ${profile?.studentName ?? 'Siswa Kelas IV'}!`}
        description="Mengenal sumber daya alam dan pemanfaatannya dalam kehidupan sehari-hari — IPAS Fase B Kelas IV."
        actions={
          <Button asChild size="md">
            <Link to="/materi">
              Mulai belajar
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        }
      />

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <HeroSummary profile={profile} progress={progress} />
        </div>
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-1 xl:grid-cols-2">
          {quickActions.map((action) => (
            <Link
              key={action.to}
              to={action.to}
              className="group flex min-h-[44px] flex-col justify-between gap-2 rounded-lg border border-line bg-surface p-3.5 shadow-card transition-all hover:-translate-y-0.5 hover:border-primary-100 hover:shadow-elevated"
            >
              <span className={`flex h-9 w-9 items-center justify-center rounded-md ${action.tone}`}>
                <action.icon className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="text-xs font-bold leading-snug text-ink">{action.label}</span>
            </Link>
          ))}
        </div>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-4 w-4 text-primary-600" aria-hidden="true" />
              Tujuan Pembelajaran
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ol className="space-y-2.5">
              {learningObjectives.map((objective, index) => (
                <li key={objective} className="flex gap-2.5 text-sm leading-relaxed text-ink-secondary">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary-50 text-[11px] font-bold text-primary-700">
                    TP{index + 1}
                  </span>
                  <span>{objective}</span>
                </li>
              ))}
            </ol>
          </CardContent>
        </Card>

        <div className="flex flex-col gap-5">
          <Card variant="highlight">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Compass className="h-4 w-4 text-accent-600" aria-hidden="true" />
                Pemahaman Bermakna
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm leading-relaxed text-ink-secondary">{meaningfulUnderstanding}</CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-accent-600" aria-hidden="true" />
                Pertanyaan Pemantik
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Accordion type="single" collapsible className="flex flex-col gap-2">
                {guidingQuestions.map((question, index) => (
                  <AccordionItem key={question} value={`q-${index}`}>
                    <AccordionTrigger>Pemantik {index + 1}</AccordionTrigger>
                    <AccordionContent>
                      <p className="mb-2 font-medium text-ink">“{question}”</p>
                      <p className="text-xs text-ink-muted">
                        Diskusikan bersama kelompokmu, lalu temukan jawabannya di bagian Materi.
                      </p>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>
        </div>
      </div>

      <Card className="mt-5">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <HeartHandshake className="h-4 w-4 text-primary-600" aria-hidden="true" />
            Profil Pelajar Pancasila
          </CardTitle>
        </CardHeader>
        <CardContent className="grid gap-3 sm:grid-cols-2">
          {pancasilaProfile.map((dimension, index) => {
            const Icon = pancasilaIcons[index] ?? Sparkles
            return (
              <div key={dimension.dimension} className="rounded-md border border-line bg-canvas p-3">
                <p className="flex items-center gap-2 text-sm font-bold text-ink">
                  <span className="flex h-8 w-8 items-center justify-center rounded-md bg-primary-50 text-primary-700">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  {dimension.dimension}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">{dimension.manifestation}</p>
              </div>
            )
          })}
        </CardContent>
      </Card>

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
              <Button asChild variant="outline" size="sm" className="w-full">
                <Link to="/guru">
                  <GraduationCap className="h-4 w-4" aria-hidden="true" />
                  Panduan lengkap di Mode Guru
                </Link>
              </Button>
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

      <p className="mt-6 text-center text-[11px] leading-relaxed text-ink-muted">
        {moduleIdentity.topic} · {moduleIdentity.phase} {moduleIdentity.grade} · Disusun oleh{' '}
        {moduleIdentity.author} ({moduleIdentity.npm}) — {moduleIdentity.institution}
      </p>
    </>
  )
}
