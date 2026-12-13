import {
  Award,
  BookOpenCheck,
  ClipboardList,
  GraduationCap,
  KeyRound,
  Table2,
} from 'lucide-react'
import { PageHeader } from '@/components/common/PageHeader'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/Accordion'
import { Badge } from '@/components/ui/Badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/Tabs'
import {
  assessmentPlan,
  facilities,
  followUpPlan,
  learningOutcome,
  meetings,
  moduleIdentity,
  pancasilaProfile,
  priorKnowledge,
} from '@/data/moduleInfo'
import {
  essayQuestions,
  lkpdAnswerKeys,
  mcqAnswerKey,
  mcqQuestions,
  scoringGuideline,
} from '@/data/evaluationQuestions'
import { allRubrics, rubricScoreHeaders } from '@/data/rubricsData'
import { useAppMode } from '@/hooks/useAppMode'
import { MeetingExplorer } from '@/features/home/MeetingExplorer'
import { TeacherModePrompt } from './TeacherModePrompt'

const identityRows: Array<[string, string]> = [
  ['Nama Penyusun', moduleIdentity.author],
  ['NPM', moduleIdentity.npm],
  ['Institusi', moduleIdentity.institution],
  ['Nama Sekolah', moduleIdentity.school],
  ['Tahun Ajaran', moduleIdentity.academicYear],
  ['Mata Pelajaran', moduleIdentity.subject],
  ['Fase / Kelas / Semester', `${moduleIdentity.phase} / ${moduleIdentity.grade} / ${moduleIdentity.semester}`],
  ['Alokasi Waktu', moduleIdentity.timeAllocation],
  ['Model & Moda', `${moduleIdentity.model}; ${moduleIdentity.mode}`],
  ['Target Peserta Didik', moduleIdentity.targetStudents],
]

export function TeacherPage() {
  const { isTeacher } = useAppMode()

  if (!isTeacher) {
    return (
      <>
        <PageHeader
          eyebrow="Panduan Pendidik"
          title="Mode Guru"
          description="Skenario pembelajaran, kunci jawaban, pedoman penskoran, dan rubrik penilaian."
        />
        <TeacherModePrompt
          title="Mode Guru masih terkunci"
          description="Halaman ini berisi kunci jawaban dan rubrik penilaian. Aktifkan Mode Guru dengan konfirmasi untuk membukanya."
        />
      </>
    )
  }

  return (
    <>
      <PageHeader
        eyebrow="Panduan Pendidik"
        title="Mode Guru"
        description="Skenario Discovery Learning 2 pertemuan, kunci jawaban, pedoman penskoran, dan seluruh rubrik penilaian."
        actions={<Badge variant="accent">Mode Guru aktif</Badge>}
      />

      <Tabs defaultValue="skenario">
        <TabsList>
          <TabsTrigger value="skenario">
            <ClipboardList className="hidden h-4 w-4 sm:block" aria-hidden="true" />
            Skenario
          </TabsTrigger>
          <TabsTrigger value="kunci">
            <KeyRound className="hidden h-4 w-4 sm:block" aria-hidden="true" />
            Kunci Jawaban
          </TabsTrigger>
          <TabsTrigger value="rubrik">
            <Table2 className="hidden h-4 w-4 sm:block" aria-hidden="true" />
            Rubrik
          </TabsTrigger>
        </TabsList>

        <TabsContent value="skenario" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <GraduationCap className="h-4 w-4 text-primary-600" aria-hidden="true" />
                Informasi Umum Modul Ajar
              </CardTitle>
            </CardHeader>
            <CardContent>
              <dl className="grid gap-x-4 gap-y-2 sm:grid-cols-2">
                {identityRows.map(([label, value]) => (
                  <div key={label} className="text-xs leading-relaxed">
                    <dt className="font-bold uppercase tracking-wide text-ink-muted">{label}</dt>
                    <dd className="text-ink-secondary">{value}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-3 rounded-md bg-primary-50 p-3 text-xs leading-relaxed text-primary-900">
                <strong>Capaian Pembelajaran: </strong>
                {learningOutcome}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpenCheck className="h-4 w-4 text-primary-600" aria-hidden="true" />
                Skenario Pembelajaran Pertemuan 1 &amp; 2
              </CardTitle>
            </CardHeader>
            <CardContent>
              <MeetingExplorer />
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Rencana Asesmen</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-xs leading-relaxed text-ink-secondary">
                {assessmentPlan.map((item) => (
                  <div key={item.type}>
                    <Badge variant="primary" className="mb-1">
                      {item.type}
                    </Badge>
                    <p>{item.description}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Tindak Lanjut</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-xs leading-relaxed text-ink-secondary">
                <div className="rounded-md bg-success-soft p-2.5">
                  <p className="font-bold text-ink">Pengayaan</p>
                  <p>{followUpPlan.enrichment}</p>
                </div>
                <div className="rounded-md bg-warning-soft p-2.5">
                  <p className="font-bold text-ink">Remedial</p>
                  <p>{followUpPlan.remedial}</p>
                </div>
                <div className="rounded-md bg-subtle p-2.5">
                  <p className="font-bold text-ink">Kompetensi Awal</p>
                  <ul className="mt-1 list-disc pl-4">
                    {priorKnowledge.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Profil Pelajar Pancasila</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-xs leading-relaxed text-ink-secondary">
                {pancasilaProfile.map((item) => (
                  <div key={item.dimension}>
                    <p className="font-bold text-ink">{item.dimension}</p>
                    <p>{item.manifestation}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Sarana &amp; Prasarana</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-xs leading-relaxed text-ink-secondary">
                {facilities.map((item) => (
                  <div key={item.category}>
                    <p className="font-bold text-ink">{item.category}</p>
                    <p>{item.details}</p>
                  </div>
                ))}
                <p className="rounded-md bg-subtle p-2">
                  Total waktu modul: {moduleIdentity.timeAllocation} · {meetings.length} pertemuan.
                </p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="kunci" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <KeyRound className="h-4 w-4 text-primary-600" aria-hidden="true" />
                Kunci Pilihan Ganda
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="grid grid-cols-5 gap-2">
                {mcqAnswerKey.map((item) => (
                  <div key={item.id} className="rounded-md border border-line bg-canvas p-2 text-center">
                    <p className="text-[10px] font-medium text-ink-muted">No {item.id}</p>
                    <p className="text-lg font-bold text-primary-700">{item.answer}</p>
                  </div>
                ))}
              </div>
              <div className="rounded-md bg-accent-50 p-3 text-xs font-medium leading-relaxed text-accent-700">
                {scoringGuideline}
              </div>
              <Accordion type="single" collapsible>
                <AccordionItem value="pembahasan">
                  <AccordionTrigger>Pembahasan tiap soal pilihan ganda</AccordionTrigger>
                  <AccordionContent>
                    <ol className="space-y-2">
                      {mcqQuestions.map((question) => (
                        <li key={question.id}>
                          <strong>No {question.id} ({question.correctOption}):</strong> {question.explanation}
                        </li>
                      ))}
                    </ol>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Kunci &amp; Rincian Skor Uraian</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {essayQuestions.map((question) => (
                <div key={question.id} className="rounded-md border border-line bg-canvas p-3 text-xs leading-relaxed">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-bold text-ink">Uraian {question.id}</p>
                    <Badge variant="primary">Maks {question.maxScore}</Badge>
                  </div>
                  <p className="mt-1 text-ink-secondary">{question.question}</p>
                  <p className="mt-2 rounded-sm bg-success-soft p-2 text-ink">
                    <strong>Jawaban diharapkan: </strong>
                    {question.expectedAnswer}
                  </p>
                  <p className="mt-1 rounded-sm bg-warning-soft p-2 text-ink">
                    <strong>Rincian skor: </strong>
                    {question.scoringBreakdown}
                  </p>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Kunci LKPD 1 &amp; LKPD 2</CardTitle>
            </CardHeader>
            <CardContent>
              <dl className="divide-y divide-line">
                {lkpdAnswerKeys.map((item) => (
                  <div key={item.worksheet} className="py-2.5 first:pt-0 last:pb-0">
                    <dt className="text-xs font-bold text-ink">{item.worksheet}</dt>
                    <dd className="mt-0.5 text-xs leading-relaxed text-ink-secondary">{item.key}</dd>
                  </div>
                ))}
              </dl>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="rubrik" className="space-y-4">
          {allRubrics.map((rubric) => (
            <Card key={rubric.id}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="h-4 w-4 text-accent-600" aria-hidden="true" />
                  {rubric.title}
                </CardTitle>
                {rubric.description ? (
                  <p className="text-xs text-ink-secondary">{rubric.description}</p>
                ) : null}
              </CardHeader>
              <CardContent className="space-y-3">
                {rubric.rows.map((row) => (
                  <div key={row.aspect} className="rounded-md border border-line bg-canvas p-3">
                    <p className="text-sm font-bold text-ink">{row.aspect}</p>
                    <div className="mt-2 grid gap-2 md:grid-cols-3">
                      <div className="rounded-sm bg-success-soft p-2 text-xs leading-relaxed">
                        <p className="font-bold text-success">{rubricScoreHeaders.excellent}</p>
                        <p className="text-ink-secondary">{row.excellent}</p>
                      </div>
                      <div className="rounded-sm bg-primary-50 p-2 text-xs leading-relaxed">
                        <p className="font-bold text-primary-700">{rubricScoreHeaders.good}</p>
                        <p className="text-ink-secondary">{row.good}</p>
                      </div>
                      <div className="rounded-sm bg-warning-soft p-2 text-xs leading-relaxed">
                        <p className="font-bold text-warning">{rubricScoreHeaders.needsGuidance}</p>
                        <p className="text-ink-secondary">{row.needsGuidance}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          ))}
        </TabsContent>
      </Tabs>
    </>
  )
}
