import { useLiveQuery } from 'dexie-react-hooks'
import { GraduationCap, NotebookPen, Save } from 'lucide-react'
import { useState } from 'react'
import { PageHeader } from '@/components/common/PageHeader'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Field, Textarea } from '@/components/ui/FormField'
import { useToast } from '@/components/ui/Toast'
import { studentReflectionQuestions, teacherReflectionQuestions } from '@/data/moduleInfo'
import { getReflection, saveReflection, type ReflectionId } from '@/db/repositories/reflectionRepository'
import { useAppMode } from '@/hooks/useAppMode'
import { formatDateTimeId } from '@/utils/formatters'
import { TeacherModePrompt } from '@/features/teacher/TeacherModePrompt'

type Answers = [string, string, string]

function ReflectionCard({
  id,
  title,
  description,
  questions,
}: {
  id: ReflectionId
  title: string
  description: string
  questions: string[]
}) {
  const saved = useLiveQuery(async () => (await getReflection(id)) ?? null, [id])
  const [draft, setDraft] = useState<Answers | null>(null)
  const [saving, setSaving] = useState(false)
  const { toast } = useToast()

  const answers: Answers = draft ?? saved?.answers ?? ['', '', '']

  const update = (index: number, value: string) => {
    const next = [...answers] as Answers
    next[index] = value
    setDraft(next)
  }

  const handleSave = async () => {
    setSaving(true)
    try {
      await saveReflection(id, answers)
      setDraft(null)
      toast({ title: `${title} tersimpan`, variant: 'success' })
    } finally {
      setSaving(false)
    }
  }

  return (
    <Card>
      <CardHeader className="flex-row flex-wrap items-start justify-between gap-2">
        <div>
          <CardTitle className="flex items-center gap-2">
            {id === 'student' ? (
              <NotebookPen className="h-4 w-4 text-primary-600" aria-hidden="true" />
            ) : (
              <GraduationCap className="h-4 w-4 text-accent-600" aria-hidden="true" />
            )}
            {title}
          </CardTitle>
          <p className="mt-0.5 text-xs text-ink-secondary">{description}</p>
        </div>
        {saved ? <Badge variant="success">Tersimpan {formatDateTimeId(saved.updatedAt)}</Badge> : <Badge variant="neutral">Belum diisi</Badge>}
      </CardHeader>
      <CardContent className="space-y-3">
        {questions.map((question, index) => (
          <Field key={question} label={`${index + 1}. ${question}`} htmlFor={`reflection-${id}-${index}`}>
            <Textarea
              id={`reflection-${id}-${index}`}
              value={answers[index]}
              onChange={(event) => update(index, event.target.value)}
              placeholder="Tulis refleksimu…"
              maxLength={1000}
            />
          </Field>
        ))}
        <Button size="sm" onClick={() => void handleSave()} isLoading={saving}>
          <Save className="h-4 w-4" aria-hidden="true" />
          Simpan Refleksi
        </Button>
      </CardContent>
    </Card>
  )
}

export function ReflectionPage() {
  const { isTeacher } = useAppMode()

  return (
    <>
      <PageHeader
        eyebrow="Renungan Belajar"
        title="Refleksi Pembelajaran"
        description="Refleksi peserta didik selalu tersedia; refleksi guru tampil saat Mode Guru aktif."
      />
      <div className="grid gap-4 lg:grid-cols-2">
        <ReflectionCard
          id="student"
          title="Refleksi Peserta Didik"
          description="Jawab dengan jujur setelah mengikuti pembelajaran."
          questions={studentReflectionQuestions}
        />
        {isTeacher ? (
          <ReflectionCard
            id="teacher"
            title="Refleksi Guru / Pendidik"
            description="Catatan perbaikan strategi mengajar."
            questions={teacherReflectionQuestions}
          />
        ) : (
          <TeacherModePrompt
            title="Refleksi Guru"
            description="Refleksi guru (3 poin) tersedia saat Mode Guru aktif. Aktifkan Mode Guru untuk menulis catatan perbaikan strategi pembelajaran."
          />
        )}
      </div>
    </>
  )
}
