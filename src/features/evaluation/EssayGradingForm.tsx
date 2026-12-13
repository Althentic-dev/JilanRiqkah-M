import { Save } from 'lucide-react'
import { useId, useState } from 'react'
import { Button } from '@/components/ui/Button'
import { Field, Textarea } from '@/components/ui/FormField'
import { NumberStepper } from '@/components/ui/NumberStepper'
import { useToast } from '@/components/ui/Toast'
import type { EvaluationAttemptRecord } from '@/db/database'
import { gradeEssay } from '@/db/repositories/evaluationRepository'

export function EssayGradingForm({ attempt }: { attempt: EvaluationAttemptRecord }) {
  const { toast } = useToast()
  const prefix = useId()
  const [q1, setQ1] = useState(String(attempt.essayScores.q1))
  const [q2, setQ2] = useState(String(attempt.essayScores.q2))
  const [feedback, setFeedback] = useState(attempt.feedback ?? '')
  const [saving, setSaving] = useState(false)

  if (attempt.id === undefined) return null

  const handleSave = async () => {
    const score1 = Number(q1)
    const score2 = Number(q2)
    if (
      !Number.isFinite(score1) ||
      !Number.isFinite(score2) ||
      score1 < 0 ||
      score1 > 10 ||
      score2 < 0 ||
      score2 > 10
    ) {
      toast({ title: 'Skor tidak valid', description: 'Isi skor 0-10 untuk tiap soal.', variant: 'error' })
      return
    }
    setSaving(true)
    try {
      await gradeEssay(attempt.id!, score1, score2, feedback.trim() || undefined)
      toast({
        title: 'Nilai uraian tersimpan',
        description: 'Nilai akhir diperbarui otomatis.',
        variant: 'success',
      })
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="space-y-3 rounded-md border border-line bg-canvas p-3">
      <p className="text-sm font-bold text-ink">Penilaian Uraian</p>
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label="Skor Uraian 1 (0-10)" htmlFor={`${prefix}-q1`}>
          <NumberStepper
            id={`${prefix}-q1`}
            label="skor uraian 1"
            value={q1}
            onChange={setQ1}
            min={0}
            max={10}
            step={0.5}
          />
        </Field>
        <Field label="Skor Uraian 2 (0-10)" htmlFor={`${prefix}-q2`}>
          <NumberStepper
            id={`${prefix}-q2`}
            label="skor uraian 2"
            value={q2}
            onChange={setQ2}
            min={0}
            max={10}
            step={0.5}
          />
        </Field>
      </div>
      <Field label="Umpan balik untuk siswa (opsional)" htmlFor={`${prefix}-feedback`}>
        <Textarea
          id={`${prefix}-feedback`}
          value={feedback}
          onChange={(event) => setFeedback(event.target.value)}
          maxLength={1000}
          className="min-h-[72px]"
          placeholder="Contoh: Jawaban sudah tepat, tambahkan satu contoh lagi."
        />
      </Field>
      <Button size="sm" onClick={() => void handleSave()} isLoading={saving}>
        <Save className="h-4 w-4" aria-hidden="true" />
        Simpan Nilai Uraian
      </Button>
    </div>
  )
}
