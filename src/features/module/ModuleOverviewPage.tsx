import {
  Award,
  BookMarked,
  BookOpen,
  ClipboardList,
  Compass,
  GraduationCap,
  HeartHandshake,
  Lightbulb,
  ListChecks,
  Target,
  Wrench,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageHeader } from '@/components/common/PageHeader'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/Accordion'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import {
  assessmentPlan,
  facilities,
  followUpPlan,
  guidingQuestions,
  learningObjectives,
  learningOutcome,
  meaningfulUnderstanding,
  moduleIdentity,
  pancasilaProfile,
  priorKnowledge,
} from '@/data/moduleInfo'
import { allRubrics, rubricScoreHeaders } from '@/data/rubricsData'

const identityRows: Array<[string, string]> = [
  ['Penyusun', `${moduleIdentity.author} (NPM ${moduleIdentity.npm})`],
  ['Institusi', moduleIdentity.institution],
  ['Sekolah', moduleIdentity.school],
  ['Tahun ajaran', moduleIdentity.academicYear],
  ['Mata pelajaran', moduleIdentity.subject],
  ['Fase / Kelas', `${moduleIdentity.phase} / ${moduleIdentity.grade}`],
  ['Semester', moduleIdentity.semester],
  ['Alokasi', moduleIdentity.timeAllocation],
  ['Model / Moda', `${moduleIdentity.model} · ${moduleIdentity.mode}`],
  ['Target peserta', moduleIdentity.targetStudents],
]

export function ModuleOverviewPage() {
  return (
    <>
      <PageHeader
        eyebrow="Dokumen kurikulum"
        title="Modul Ajar"
        description="Informasi umum, capaian pembelajaran, tujuan, asesmen, dan rubrik dari modul sumber IPAS Kelas IV."
        breadcrumbs={[{ label: 'Beranda', to: '/belajar' }, { label: 'Modul Ajar' }]}
        actions={<Badge variant="primary">Fase B · Kelas IV</Badge>}
      />

      <Card className="mb-4">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <GraduationCap className="h-4 w-4 text-primary-600" aria-hidden="true" />
            Informasi Umum
          </CardTitle>
        </CardHeader>
        <CardContent>
          <dl className="grid gap-x-4 gap-y-1.5 text-sm sm:grid-cols-2">
            {identityRows.map(([label, value]) => (
              <div key={label} className="flex min-w-0 flex-col border-b border-line pb-1.5 sm:flex-row sm:gap-2">
                <dt className="shrink-0 text-xs font-bold text-ink-muted sm:w-32">{label}</dt>
                <dd className="min-w-0 font-semibold text-ink">{value}</dd>
              </div>
            ))}
            <div className="flex min-w-0 flex-col border-b border-line pb-1.5 sm:flex-row sm:gap-2 sm:col-span-2">
              <dt className="shrink-0 text-xs font-bold text-ink-muted sm:w-32">Topik</dt>
              <dd className="min-w-0 font-semibold text-ink">{moduleIdentity.topic}</dd>
            </div>
          </dl>
        </CardContent>
      </Card>

      <div className="grid gap-3 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-4 w-4 text-primary-600" aria-hidden="true" />
              Capaian Pembelajaran
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-[11px] font-bold uppercase tracking-wide text-accent-700">
              Elemen Pemahaman IPAS (Sains &amp; Sosial)
            </p>
            <p className="mt-1 text-sm leading-relaxed text-ink-secondary">{learningOutcome}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ListChecks className="h-4 w-4 text-primary-600" aria-hidden="true" />
              Kompetensi Awal
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-1.5">
              {priorKnowledge.map((item) => (
                <li key={item} className="flex gap-1.5 text-sm text-ink-secondary">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-success" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>

      <section className="mt-4" aria-labelledby="profil-pancasila">
        <h2 id="profil-pancasila" className="mb-2 flex items-center gap-2 text-base font-bold text-ink">
          <HeartHandshake className="h-4 w-4 text-primary-600" aria-hidden="true" />
          Profil Pelajar Pancasila
        </h2>
        <div className="grid gap-2.5 sm:grid-cols-2">
          {pancasilaProfile.map((item) => (
            <Card key={item.dimension} className="p-4">
              <Badge variant="accent">{item.dimension}</Badge>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">{item.manifestation}</p>
            </Card>
          ))}
        </div>
      </section>

      <Card className="mt-4">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BookOpen className="h-4 w-4 text-primary-600" aria-hidden="true" />
            Tujuan Pembelajaran
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ol className="list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-ink-secondary">
            {learningObjectives.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
        </CardContent>
      </Card>

      <div className="mt-3 grid gap-3 lg:grid-cols-2">
        <Card variant="hero">
          <CardContent>
            <h2 className="flex items-center gap-2 text-base font-bold">
              <Lightbulb className="h-4 w-4 text-accent-500" aria-hidden="true" />
              Pemahaman Bermakna
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-primary-100">{meaningfulUnderstanding}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent>
            <h2 className="flex items-center gap-2 text-base font-bold text-ink">
              <Compass className="h-4 w-4 text-primary-600" aria-hidden="true" />
              Pertanyaan Pemantik
            </h2>
            <ol className="mt-2 space-y-2">
              {guidingQuestions.map((question, index) => (
                <li key={question} className="flex gap-2 text-sm leading-relaxed text-ink-secondary">
                  <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent-50 text-xs font-bold text-accent-700">
                    {index + 1}
                  </span>
                  <span className="italic">“{question}”</span>
                </li>
              ))}
            </ol>
          </CardContent>
        </Card>
      </div>

      <Card className="mt-3">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Wrench className="h-4 w-4 text-primary-600" aria-hidden="true" />
            Sarana &amp; Prasarana
          </CardTitle>
        </CardHeader>
        <CardContent className="grid gap-2 sm:grid-cols-2">
          {facilities.map((item) => (
            <div key={item.category} className="rounded-md bg-subtle p-3">
              <p className="text-xs font-bold text-ink">{item.category}</p>
              <p className="mt-0.5 text-xs leading-relaxed text-ink-secondary">{item.details}</p>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card className="mt-3">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ClipboardList className="h-4 w-4 text-primary-600" aria-hidden="true" />
            Rencana Asesmen &amp; Tindak Lanjut
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2">
            {assessmentPlan.map((item) => (
              <li key={item.type} className="rounded-md bg-subtle p-2.5">
                <p className="text-sm font-bold text-ink">{item.type}</p>
                <p className="mt-0.5 text-xs leading-relaxed text-ink-secondary">{item.description}</p>
              </li>
            ))}
          </ul>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            <div className="rounded-md bg-success-soft p-2.5 text-xs leading-relaxed text-ink-secondary">
              <p className="font-bold text-ink">Pengayaan</p>
              {followUpPlan.enrichment}
            </div>
            <div className="rounded-md bg-warning-soft p-2.5 text-xs leading-relaxed text-ink-secondary">
              <p className="font-bold text-ink">Remedial</p>
              {followUpPlan.remedial}
            </div>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            <Button asChild size="sm" variant="outline">
              <Link to="/guru">
                <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                Panduan Mode Guru
              </Link>
            </Button>
            <Button asChild size="sm" variant="ghost">
              <Link to="/materi">
                <BookMarked className="h-3.5 w-3.5" aria-hidden="true" />
                Buka Materi
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>

      <section className="mt-5 space-y-2.5" aria-labelledby="rubrik">
        <h2 id="rubrik" className="flex items-center gap-2 text-base font-bold text-ink">
          <Award className="h-4 w-4 text-accent-600" aria-hidden="true" />
          Rubrik Penilaian
        </h2>
        <Accordion type="single" collapsible className="space-y-2">
          {allRubrics.map((rubric) => (
            <AccordionItem key={rubric.id} value={rubric.id}>
              <AccordionTrigger>{rubric.title}</AccordionTrigger>
              <AccordionContent>
                <div className="space-y-3">
                  {rubric.rows.map((row) => (
                    <div key={row.aspect} className="rounded-md border border-line bg-surface p-2.5">
                      <p className="text-xs font-bold text-ink">{row.aspect}</p>
                      <dl className="mt-1.5 space-y-1 text-xs leading-relaxed">
                        <div>
                          <dt className="font-bold text-success">{rubricScoreHeaders.excellent}</dt>
                          <dd className="text-ink-secondary">{row.excellent}</dd>
                        </div>
                        <div>
                          <dt className="font-bold text-primary-700">{rubricScoreHeaders.good}</dt>
                          <dd className="text-ink-secondary">{row.good}</dd>
                        </div>
                        <div>
                          <dt className="font-bold text-warning">{rubricScoreHeaders.needsGuidance}</dt>
                          <dd className="text-ink-secondary">{row.needsGuidance}</dd>
                        </div>
                      </dl>
                    </div>
                  ))}
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>
    </>
  )
}
