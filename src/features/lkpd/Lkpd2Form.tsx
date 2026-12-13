import { useLiveQuery } from 'dexie-react-hooks'
import { Save } from 'lucide-react'
import { useState } from 'react'
import { LoadingState } from '@/components/common/LoadingState'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Field, Input, Textarea } from '@/components/ui/FormField'
import { Select } from '@/components/ui/Select'
import { useToast } from '@/components/ui/Toast'
import {
  lkpd2ActionPlanPrompt,
  lkpd2AnalysisQuestions,
  lkpd2CaseStudy,
  lkpd2LeftItems,
  lkpd2RightOptions,
} from '@/data/lkpdTemplates'
import { getLkpd2, saveLkpd2, type Lkpd2Draft } from '@/db/repositories/lkpdRepository'
import type { Lkpd2SubmissionRecord } from '@/db/database'
import { useActiveProfile } from '@/hooks/useActiveProfile'
import { useAutosave } from '@/hooks/useAutosave'
import { formatDateId } from '@/utils/formatters'
import { checkLkpd2ActivityB, type Lkpd2CheckResult } from '@/utils/scoring'
import { LkpdSection, ScoreBadge } from './components/LkpdSection'
import { SaveIndicator } from './components/SaveIndicator'

type PairValue = 'a' | 'b' | 'c' | ''

interface Lkpd2State {
  groupName: string
  classDate: string
  activityA: { q1: string; q2: string }
  activityB: Record<'1' | '2' | '3', PairValue>
  activityC: [string, string, string]
  checkedScoreB?: number
}

const pairingOptions = lkpd2RightOptions.map((option) => ({
  value: option.id,
  label: `${option.id}. ${option.label}`,
}))

function fromRecord(record: Lkpd2SubmissionRecord): Lkpd2State {
  return {
    groupName: record.groupName,
    classDate: record.classDate,
    activityA: record.activityA,
    activityB: {
      '1': record.activityB['1'] ?? '',
      '2': record.activityB['2'] ?? '',
      '3': record.activityB['3'] ?? '',
    },
    activityC: record.activityC,
    checkedScoreB: record.checkedScoreB,
  }
}

function defaultState(profile: { groupName: string; className: string } | undefined): Lkpd2State {
  return {
    groupName: profile?.groupName ?? '',
    classDate: profile ? `${profile.className} / ${formatDateId()}` : '',
    activityA: { q1: '', q2: '' },
    activityB: { '1': '', '2': '', '3': '' },
    activityC: ['', '', ''],
  }
}

function toDraft(state: Lkpd2State): Lkpd2Draft {
  return {
    groupName: state.groupName,
    classDate: state.classDate,
    activityA: state.activityA,
    activityB: state.activityB,
    activityC: state.activityC,
    checkedScoreB: state.checkedScoreB,
  }
}

export function Lkpd2Form() {
  const profile = useActiveProfile()
  const saved = useLiveQuery(async () => (await getLkpd2()) ?? null, [])
  const [draft, setDraft] = useState<Lkpd2State | null>(null)
  const [checkResult, setCheckResult] = useState<Lkpd2CheckResult | null>(null)
  const { toast } = useToast()

  const baseState: Lkpd2State | null = saved
    ? fromRecord(saved)
    : saved === null && profile
      ? defaultState(profile)
      : null
  const form = draft ?? baseState

  const autosave = useAutosave(
    draft,
    async (value) => {
      if (!value) return
      await saveLkpd2(toDraft(value))
    },
    draft !== null,
  )

  if (!form) {
    return <LoadingState label="Menyiapkan LKPD 2…" />
  }

  const current = form
  const displayedCheck =
    checkResult ??
    (draft === null && saved?.checkedScoreB !== undefined
      ? checkLkpd2ActivityB(saved.activityB)
      : null)

  const update = (patch: Partial<Lkpd2State>) => setDraft({ ...(draft ?? current), ...patch })

  const setPair = (id: '1' | '2' | '3', value: PairValue) => {
    setCheckResult(null)
    const base = draft ?? current
    setDraft({
      ...base,
      checkedScoreB: undefined,
      activityB: { ...base.activityB, [id]: value },
    })
  }

  const handleCheck = async () => {
    const result = checkLkpd2ActivityB(current.activityB)
    setCheckResult(result)
    const next = { ...(draft ?? current), checkedScoreB: result.score }
    setDraft(next)
    await saveLkpd2(toDraft(next))
    toast({
      title: `Skor penjodohan ${result.score}/3`,
      description:
        result.score === result.maxScore
          ? 'Semua pasangan tepat!'
          : 'Masih ada pasangan yang belum tepat, coba periksa lagi.',
      variant: result.score === result.maxScore ? 'success' : 'info',
    })
  }

  const handleSave = async () => {
    await saveLkpd2(toDraft(current))
    toast({ title: 'LKPD 2 tersimpan', description: 'Jawabanmu aman di perangkat ini.', variant: 'success' })
  }

  const setActionStep = (index: number, value: string) => {
    const base = draft ?? current
    const next = [...base.activityC] as [string, string, string]
    next[index] = value
    setDraft({ ...base, activityC: next })
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-line bg-surface px-3 py-2">
        <SaveIndicator status={autosave.status} savedAt={autosave.savedAt} />
        <Button size="sm" onClick={() => void handleSave()}>
          <Save className="h-4 w-4" aria-hidden="true" />
          Simpan LKPD 2
        </Button>
      </div>

      <LkpdSection number="ID" title="Identitas Kelompok" description="Isi nama kelompok dan kelas/tanggal.">
        <div className="grid gap-3 sm:grid-cols-2">
          <Field label="Nama Kelompok" htmlFor="lkpd2-group">
            <Input
              id="lkpd2-group"
              value={form.groupName}
              onChange={(event) => update({ groupName: event.target.value })}
              placeholder="Contoh: Kelompok 1"
            />
          </Field>
          <Field label="Kelas / Tanggal" htmlFor="lkpd2-date">
            <Input
              id="lkpd2-date"
              value={form.classDate}
              onChange={(event) => update({ classDate: event.target.value })}
              placeholder="IV / 13 Desember 2026"
            />
          </Field>
        </div>
      </LkpdSection>

      <Card variant="highlight">
        <CardHeader className="flex-row flex-wrap items-center justify-between gap-2">
          <CardTitle>{lkpd2CaseStudy.title}</CardTitle>
          <Badge variant="accent">Studi Kasus · {lkpd2CaseStudy.location}</Badge>
        </CardHeader>
        <CardContent>
          <blockquote className="border-l-4 border-accent-500 pl-3 text-sm italic leading-relaxed text-ink">
            “{lkpd2CaseStudy.text}”
          </blockquote>
        </CardContent>
      </Card>

      <LkpdSection number="A" title="Analisis Studi Kasus" description="Jawab berdasarkan teks studi kasus Desa Asri.">
        {lkpd2AnalysisQuestions.map((question, index) => {
          const key = index === 0 ? 'q1' : 'q2'
          return (
            <Field key={key} label={`${index + 1}. ${question}`} htmlFor={`lkpd2-a-${key}`}>
              <Textarea
                id={`lkpd2-a-${key}`}
                value={form.activityA[key]}
                onChange={(event) => update({ activityA: { ...form.activityA, [key]: event.target.value } })}
                placeholder="Tulis jawabanmu di sini…"
                maxLength={1000}
              />
            </Field>
          )
        })}
      </LkpdSection>

      <LkpdSection
        number="B"
        title="Menghubungkan SDA dengan Hasil Pemanfaatannya"
        description="Pasangkan jenis SDA di sebelah kiri dengan hasil pemanfaatannya menggunakan pilihan yang tersedia."
        badge={displayedCheck ? <ScoreBadge score={displayedCheck.score} maxScore={displayedCheck.maxScore} /> : null}
        action={
          <Button size="sm" variant="secondary" onClick={() => void handleCheck()}>
            Cek Penjodohan
          </Button>
        }
      >
        <div className="space-y-3">
          {lkpd2LeftItems.map((item) => {
            const result = displayedCheck?.results.find((entry) => entry.id === item.id)
            const selectedLabel = lkpd2RightOptions.find((option) => option.id === form.activityB[item.id])?.label
            return (
              <div key={item.id} className="rounded-md border border-line bg-canvas p-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm font-bold text-ink">
                    {item.id}. {item.label}
                  </p>
                  {result ? (
                    <Badge variant={result.correct ? 'success' : 'danger'}>
                      {result.correct ? 'Tepat' : 'Belum tepat'}
                    </Badge>
                  ) : null}
                </div>
                <div className="mt-2">
                  <Select
                    aria-label={`Hasil pemanfaatan untuk ${item.label}`}
                    value={form.activityB[item.id] || undefined}
                    onValueChange={(value) => setPair(item.id, value as PairValue)}
                    options={pairingOptions}
                    placeholder="Pilih hasil pemanfaatan…"
                  />
                </div>
                {result && !result.correct ? (
                  <p className="mt-1.5 text-xs text-ink-secondary">
                    <strong>Kunci: </strong>
                    {result.expected}. {lkpd2RightOptions.find((option) => option.id === result.expected)?.label}
                  </p>
                ) : selectedLabel ? (
                  <p className="mt-1.5 text-xs text-ink-muted">Dipilih: {selectedLabel}</p>
                ) : null}
              </div>
            )
          })}
        </div>
      </LkpdSection>

      <LkpdSection number="C" title="Action Plan Pelestarian Alam di Sekolah" description={lkpd2ActionPlanPrompt}>
        <div className="space-y-2">
          {form.activityC.map((step, index) => (
            <Field key={index} label={`Langkah ${index + 1}`} htmlFor={`lkpd2-c-${index}`}>
              <Input
                id={`lkpd2-c-${index}`}
                value={step}
                onChange={(event) => setActionStep(index, event.target.value)}
                placeholder={
                  index === 0
                    ? 'Contoh: Mematikan keran air setelah mencuci tangan'
                    : 'Tuliskan langkah hemat SDA…'
                }
                maxLength={300}
              />
            </Field>
          ))}
        </div>
      </LkpdSection>
    </div>
  )
}
