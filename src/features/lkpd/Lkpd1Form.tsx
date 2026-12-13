import { useLiveQuery } from 'dexie-react-hooks'
import { Save } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Field, Input, RadioCard, Textarea } from '@/components/ui/FormField'
import { Select } from '@/components/ui/Select'
import { useToast } from '@/components/ui/Toast'
import { lkpd1ActivityBDefault, lkpd1ItemsA, lkpd1ReflectionQuestions } from '@/data/lkpdTemplates'
import { originLabels, renewabilityLabels, type SdaOrigin, type SdaRenewability } from '@/data/types'
import { getLkpd1, saveLkpd1, type Lkpd1Draft } from '@/db/repositories/lkpdRepository'
import type { Lkpd1SubmissionRecord } from '@/db/database'
import { useActiveProfile } from '@/hooks/useActiveProfile'
import { useAutosave } from '@/hooks/useAutosave'
import { formatDateId } from '@/utils/formatters'
import { checkLkpd1ActivityA, type Lkpd1CheckResult } from '@/utils/scoring'
import { LoadingState } from '@/components/common/LoadingState'
import { IdentityFields } from './components/IdentityFields'
import { LkpdSection, ScoreBadge } from './components/LkpdSection'
import { SaveIndicator } from './components/SaveIndicator'

interface Lkpd1State {
  groupName: string
  classDate: string
  members: [string, string, string, string]
  activityA: Record<string, { origin?: SdaOrigin; renewability?: SdaRenewability }>
  activityB: Array<{ no: number; item: string; source: string; nature: string }>
  activityC: { q1: string; q2: string }
  checkedScoreA?: number
}

const natureOptions = [
  { value: 'SDA Dapat Diperbarui', label: 'SDA Dapat Diperbarui' },
  { value: 'SDA Tidak Dapat Diperbarui', label: 'SDA Tidak Dapat Diperbarui' },
]

function fromRecord(record: Lkpd1SubmissionRecord): Lkpd1State {
  return {
    groupName: record.groupName,
    classDate: record.classDate,
    members: record.members,
    activityA: record.activityA,
    activityB:
      record.activityB.length === 3
        ? record.activityB
        : [
            { ...lkpd1ActivityBDefault },
            { no: 2, item: '', source: '', nature: '' },
            { no: 3, item: '', source: '', nature: '' },
          ],
    activityC: record.activityC,
    checkedScoreA: record.checkedScoreA,
  }
}

function defaultState(profile: { groupName: string; className: string; members: [string, string, string, string] } | undefined): Lkpd1State {
  return {
    groupName: profile?.groupName ?? '',
    classDate: profile ? `${profile.className} / ${formatDateId()}` : '',
    members: profile?.members ?? ['', '', '', ''],
    activityA: {},
    activityB: [
      { ...lkpd1ActivityBDefault },
      { no: 2, item: '', source: '', nature: '' },
      { no: 3, item: '', source: '', nature: '' },
    ],
    activityC: { q1: '', q2: '' },
  }
}

function toDraft(state: Lkpd1State): Lkpd1Draft {
  return {
    groupName: state.groupName,
    classDate: state.classDate,
    members: state.members,
    activityA: state.activityA,
    activityB: state.activityB,
    activityC: state.activityC,
    checkedScoreA: state.checkedScoreA,
  }
}

export function Lkpd1Form() {
  const profile = useActiveProfile()
  const saved = useLiveQuery(async () => (await getLkpd1()) ?? null, [])
  const [draft, setDraft] = useState<Lkpd1State | null>(null)
  const [checkResult, setCheckResult] = useState<Lkpd1CheckResult | null>(null)
  const { toast } = useToast()

  const baseState: Lkpd1State | null = saved
    ? fromRecord(saved)
    : saved === null && profile
      ? defaultState(profile)
      : null
  const form = draft ?? baseState

  const autosave = useAutosave(
    draft,
    async (value) => {
      if (!value) return
      await saveLkpd1(toDraft(value))
    },
    draft !== null,
  )

  const answeredCount = useMemo(() => {
    if (!form) return 0
    return lkpd1ItemsA.filter((item) => {
      const answer = form.activityA[item.id]
      return Boolean(answer?.origin && answer?.renewability)
    }).length
  }, [form])

  if (!form) {
    return <LoadingState label="Menyiapkan LKPD 1…" />
  }

  const current = form
  const displayedCheck =
    checkResult ??
    (draft === null && saved?.checkedScoreA !== undefined
      ? checkLkpd1ActivityA(saved.activityA)
      : null)

  const update = (patch: Partial<Lkpd1State>) => setDraft({ ...(draft ?? current), ...patch })

  const setAnswer = (itemId: string, patch: { origin?: SdaOrigin; renewability?: SdaRenewability }) => {
    setCheckResult(null)
    const base = draft ?? current
    setDraft({
      ...base,
      checkedScoreA: undefined,
      activityA: {
        ...base.activityA,
        [itemId]: { ...base.activityA[itemId], ...patch },
      },
    })
  }

  const updateRow = (no: number, patch: Partial<{ item: string; source: string; nature: string }>) => {
    const base = draft ?? current
    setDraft({
      ...base,
      activityB: base.activityB.map((row) => (row.no === no ? { ...row, ...patch } : row)),
    })
  }

  const handleCheck = async () => {
    const result = checkLkpd1ActivityA(current.activityA)
    setCheckResult(result)
    const next = { ...(draft ?? current), checkedScoreA: result.score }
    setDraft(next)
    await saveLkpd1(toDraft(next))
    toast({
      title: `Skor klasifikasi ${result.score}/5`,
      description:
        result.score === result.maxScore
          ? 'Semua jawaban tepat. Kerja bagus!'
          : 'Periksa kembali item yang bertanda perlu diperbaiki.',
      variant: result.score === result.maxScore ? 'success' : 'info',
    })
  }

  const handleSave = async () => {
    await saveLkpd1(toDraft(form))
    toast({ title: 'LKPD 1 tersimpan', description: 'Jawabanmu aman di perangkat ini.', variant: 'success' })
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-line bg-surface px-3 py-2">
        <SaveIndicator status={autosave.status} savedAt={autosave.savedAt} />
        <Button size="sm" onClick={() => void handleSave()}>
          <Save className="h-4 w-4" aria-hidden="true" />
          Simpan LKPD 1
        </Button>
      </div>

      <LkpdSection number="ID" title="Identitas Kelompok" description="Isi nama kelompok, kelas/tanggal, dan anggota.">
        <IdentityFields
          groupName={form.groupName}
          classDate={form.classDate}
          members={form.members}
          onChange={(patch) => update(patch)}
        />
      </LkpdSection>

      <LkpdSection
        number="A"
        title="Pengelompokan Jenis & Sifat Sumber Daya Alam"
        description="Berilah tanda centang pada kolom jenis dan sifat SDA yang tepat untuk setiap benda alam."
        badge={
          displayedCheck ? (
            <ScoreBadge score={displayedCheck.score} maxScore={displayedCheck.maxScore} />
          ) : (
            <Badge variant="neutral">{answeredCount}/5 terisi</Badge>
          )
        }
        action={
          <Button size="sm" variant="secondary" onClick={() => void handleCheck()} disabled={answeredCount === 0}>
            Periksa Jawaban
          </Button>
        }
      >
        <div className="space-y-3">
          {lkpd1ItemsA.map((item) => {
            const answer = form.activityA[item.id] ?? {}
            const result = displayedCheck?.results.find((entry) => entry.itemId === item.id)
            const isCorrect = result ? result.originCorrect && result.renewabilityCorrect : null
            return (
              <div key={item.id} className="rounded-md border border-line bg-canvas p-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="flex items-center gap-2 text-sm font-bold text-ink">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary-50 text-[11px] text-primary-700">
                      {item.no}
                    </span>
                    {item.name}
                  </p>
                  {isCorrect === true ? <Badge variant="success">Tepat</Badge> : null}
                  {isCorrect === false ? <Badge variant="danger">Perlu diperbaiki</Badge> : null}
                </div>
                <div className="mt-2 grid gap-3 sm:grid-cols-2">
                  <fieldset>
                    <legend className="mb-1 text-xs font-semibold text-ink-secondary">Jenis (Asal)</legend>
                    <div className="grid gap-1.5">
                      <RadioCard
                        name={`origin-${item.id}`}
                        value="hayati"
                        label="Hayati"
                        tone="hayati"
                        checked={answer.origin === 'hayati'}
                        onChange={() => setAnswer(item.id, { origin: 'hayati' })}
                      />
                      <RadioCard
                        name={`origin-${item.id}`}
                        value="non-hayati"
                        label="Non-Hayati"
                        tone="non-hayati"
                        checked={answer.origin === 'non-hayati'}
                        onChange={() => setAnswer(item.id, { origin: 'non-hayati' })}
                      />
                    </div>
                  </fieldset>
                  <fieldset>
                    <legend className="mb-1 text-xs font-semibold text-ink-secondary">Sifat Ketersediaan</legend>
                    <div className="grid gap-1.5">
                      <RadioCard
                        name={`renew-${item.id}`}
                        value="dapat-diperbarui"
                        label="Dapat Diperbarui"
                        tone="renewable"
                        checked={answer.renewability === 'dapat-diperbarui'}
                        onChange={() => setAnswer(item.id, { renewability: 'dapat-diperbarui' })}
                      />
                      <RadioCard
                        name={`renew-${item.id}`}
                        value="tidak-dapat-diperbarui"
                        label="Tidak Dapat Diperbarui"
                        tone="non-renewable"
                        checked={answer.renewability === 'tidak-dapat-diperbarui'}
                        onChange={() => setAnswer(item.id, { renewability: 'tidak-dapat-diperbarui' })}
                      />
                    </div>
                  </fieldset>
                </div>
                {result && !isCorrect ? (
                  <p className="mt-2 rounded-sm bg-warning-soft px-2 py-1.5 text-xs text-ink">
                    <strong>Kunci: </strong>
                    {originLabels[result.expectedOrigin]} · {renewabilityLabels[result.expectedRenewability]}
                  </p>
                ) : null}
              </div>
            )
          })}
        </div>
      </LkpdSection>

      <LkpdSection
        number="B"
        title="Observasi Pemanfaatan SDA di Sekolah"
        description="Sebutkan 3 benda di sekitar sekolahmu beserta asal sumber daya alamnya. Baris 1 sudah diisi contoh dari modul."
      >
        <div className="space-y-3">
          {form.activityB.map((row) => (
            <div key={row.no} className="rounded-md border border-line bg-canvas p-3">
              <p className="mb-2 flex items-center gap-2 text-sm font-bold text-ink">
                Benda {row.no}
                {row.no === 1 ? <Badge variant="primary">Contoh modul</Badge> : null}
              </p>
              <div className="grid gap-2 sm:grid-cols-3">
                <Field label="Benda di Sekolah" htmlFor={`b-item-${row.no}`}>
                  <Input
                    id={`b-item-${row.no}`}
                    value={row.item}
                    onChange={(event) => updateRow(row.no, { item: event.target.value })}
                    placeholder="Contoh: Pagar besi"
                  />
                </Field>
                <Field label="Asal Bahan Alam" htmlFor={`b-source-${row.no}`}>
                  <Input
                    id={`b-source-${row.no}`}
                    value={row.source}
                    onChange={(event) => updateRow(row.no, { source: event.target.value })}
                    placeholder="Contoh: Biji besi"
                  />
                </Field>
                <Field label="Sifat SDA" htmlFor={`b-nature-${row.no}`}>
                  <Select
                    id={`b-nature-${row.no}`}
                    aria-label={`Sifat SDA benda ${row.no}`}
                    value={row.nature || undefined}
                    onValueChange={(value) => updateRow(row.no, { nature: value })}
                    options={natureOptions}
                    placeholder="Pilih sifat SDA"
                  />
                </Field>
              </div>
            </div>
          ))}
        </div>
      </LkpdSection>

      <LkpdSection number="C" title="Pertanyaan Reflektif Singkat" description="Jawab dengan bahasamu sendiri.">
        {lkpd1ReflectionQuestions.map((question, index) => {
          const key = index === 0 ? 'q1' : 'q2'
          return (
            <Field key={key} label={`${index + 1}. ${question}`} htmlFor={`lkpd1-c-${key}`}>
              <Textarea
                id={`lkpd1-c-${key}`}
                value={form.activityC[key]}
                onChange={(event) => update({ activityC: { ...form.activityC, [key]: event.target.value } })}
                placeholder="Tulis jawabanmu di sini…"
                maxLength={1000}
              />
            </Field>
          )
        })}
      </LkpdSection>
    </div>
  )
}
