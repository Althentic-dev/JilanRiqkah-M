import { useLiveQuery } from 'dexie-react-hooks'
import { ImagePlus, Loader2, Save, Trash2, ZoomIn } from 'lucide-react'
import { useRef, useState } from 'react'
import { EmptyState } from '@/components/common/EmptyState'
import { LoadingState } from '@/components/common/LoadingState'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/Dialog'
import { Field, Input, Textarea } from '@/components/ui/FormField'
import { Select } from '@/components/ui/Select'
import { useToast } from '@/components/ui/Toast'
import { lkpd3Meta } from '@/data/lkpdTemplates'
import { clippingRubric, rubricScoreHeaders } from '@/data/rubricsData'
import { getClipping, saveClipping, type ClippingDraft } from '@/db/repositories/lkpdRepository'
import type { ClippingWorkRecord } from '@/db/database'
import { useActiveProfile } from '@/hooks/useActiveProfile'
import { useAutosave } from '@/hooks/useAutosave'
import { formatDateId } from '@/utils/formatters'
import { compressImageFile, validateImageFile } from '@/utils/image'
import { LkpdSection } from './components/LkpdSection'
import { SaveIndicator } from './components/SaveIndicator'

type SlotId = 'hayati' | 'non-hayati'

interface ClippingState {
  studentName: string
  classDate: string
  hayatiImageDataUrl: string
  hayatiDescription: string
  nonHayatiImageDataUrl: string
  nonHayatiDescription: string
  selfRubricCategoryScore?: number
  selfRubricNeatnessScore?: number
}

const rubricOptions = [
  { value: '1', label: '1 (Perlu bimbingan)' },
  { value: '2', label: '2 (Cukup)' },
  { value: '3', label: '3 (Baik)' },
  { value: '4', label: '4 (Sangat baik)' },
]

function fromRecord(record: ClippingWorkRecord): ClippingState {
  return {
    studentName: record.studentName,
    classDate: record.classDate,
    hayatiImageDataUrl: record.hayatiImageDataUrl,
    hayatiDescription: record.hayatiDescription,
    nonHayatiImageDataUrl: record.nonHayatiImageDataUrl,
    nonHayatiDescription: record.nonHayatiDescription,
    selfRubricCategoryScore: record.selfRubricCategoryScore,
    selfRubricNeatnessScore: record.selfRubricNeatnessScore,
  }
}

function toDraft(state: ClippingState): ClippingDraft {
  return { ...state }
}

export function Lkpd3Clipping() {
  const profile = useActiveProfile()
  const saved = useLiveQuery(async () => (await getClipping()) ?? null, [])
  const [draft, setDraft] = useState<ClippingState | null>(null)
  const [processing, setProcessing] = useState<SlotId | null>(null)
  const [previewSlot, setPreviewSlot] = useState<SlotId | null>(null)
  const hayatiInput = useRef<HTMLInputElement>(null)
  const nonHayatiInput = useRef<HTMLInputElement>(null)
  const { toast } = useToast()

  const baseState: ClippingState | null = saved
    ? fromRecord(saved)
    : saved === null && profile
      ? {
          studentName: profile.studentName,
          classDate: `${profile.className} / ${formatDateId()}`,
          hayatiImageDataUrl: '',
          hayatiDescription: '',
          nonHayatiImageDataUrl: '',
          nonHayatiDescription: '',
        }
      : null
  const form = draft ?? baseState

  const autosave = useAutosave(
    draft,
    async (value) => {
      if (!value) return
      await saveClipping(toDraft(value))
    },
    draft !== null,
  )

  if (!form) {
    return <LoadingState label="Menyiapkan LKPD 3…" />
  }

  const current = form
  const update = (patch: Partial<ClippingState>) => setDraft({ ...(draft ?? current), ...patch })

  const handleFile = async (slot: SlotId, file: File | undefined) => {
    if (!file) return
    const error = validateImageFile(file)
    if (error) {
      toast({ title: 'Gambar tidak dapat digunakan', description: error, variant: 'error' })
      return
    }
    setProcessing(slot)
    try {
      const dataUrl = await compressImageFile(file)
      update(slot === 'hayati' ? { hayatiImageDataUrl: dataUrl } : { nonHayatiImageDataUrl: dataUrl })
      toast({
        title: 'Gambar berhasil diproses',
        description: 'Gambar dikompresi lokal lalu siap disimpan ke perangkat.',
        variant: 'success',
      })
    } catch {
      toast({ title: 'Gagal memproses gambar', description: 'Coba pilih file lain.', variant: 'error' })
    } finally {
      setProcessing(null)
    }
  }

  const handleSave = async () => {
    await saveClipping(toDraft(current))
    toast({ title: 'LKPD 3 tersimpan', description: 'Karya klipingmu aman di perangkat ini.', variant: 'success' })
  }

  const slots = [
    {
      id: 'hayati' as const,
      image: form.hayatiImageDataUrl,
      description: form.hayatiDescription,
      inputRef: hayatiInput,
    },
    {
      id: 'non-hayati' as const,
      image: form.nonHayatiImageDataUrl,
      description: form.nonHayatiDescription,
      inputRef: nonHayatiInput,
    },
  ]

  const previewImage =
    previewSlot === 'hayati' ? form.hayatiImageDataUrl : previewSlot === 'non-hayati' ? form.nonHayatiImageDataUrl : ''

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-line bg-surface px-3 py-2">
        <SaveIndicator status={autosave.status} savedAt={autosave.savedAt} />
        <Button size="sm" onClick={() => void handleSave()}>
          <Save className="h-4 w-4" aria-hidden="true" />
          Simpan LKPD 3
        </Button>
      </div>

      <LkpdSection
        number="3"
        title={lkpd3Meta.title}
        description={lkpd3Meta.instructions}
        badge={<Badge variant="accent">Pengayaan · Bonus</Badge>}
      >
        <div className="grid gap-3 sm:grid-cols-2">
          <Field label="Nama Siswa" htmlFor="lkpd3-name">
            <Input
              id="lkpd3-name"
              value={form.studentName}
              onChange={(event) => update({ studentName: event.target.value })}
            />
          </Field>
          <Field label="Kelas / Tanggal" htmlFor="lkpd3-date">
            <Input
              id="lkpd3-date"
              value={form.classDate}
              onChange={(event) => update({ classDate: event.target.value })}
            />
          </Field>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          {slots.map((slot) => {
            const meta = lkpd3Meta.slots.find((item) => item.id === slot.id)
            if (!meta) return null
            const isProcessing = processing === slot.id
            return (
              <div key={slot.id} className="flex flex-col gap-2 rounded-md border border-line bg-canvas p-3">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-bold text-ink">{meta.title}</p>
                  <Badge variant={slot.id === 'hayati' ? 'hayati' : 'non-hayati'}>
                    {slot.id === 'hayati' ? 'Hayati' : 'Non-Hayati'}
                  </Badge>
                </div>

                <input
                  ref={slot.inputRef}
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  className="sr-only"
                  aria-label={`Unggah gambar ${meta.title}`}
                  onChange={(event) => {
                    void handleFile(slot.id, event.target.files?.[0])
                    event.target.value = ''
                  }}
                />

                {slot.image ? (
                  <div className="relative overflow-hidden rounded-md border border-line bg-surface">
                    <button
                      type="button"
                      onClick={() => setPreviewSlot(slot.id)}
                      className="group block w-full focus-visible:ring-2 focus-visible:ring-primary-600"
                      aria-label={`Perbesar gambar ${meta.title}`}
                    >
                      <img src={slot.image} alt={`Kliping ${meta.title}`} className="max-h-52 w-full object-contain" />
                      <span className="absolute inset-0 flex items-center justify-center bg-primary-900/0 text-transparent transition-colors group-hover:bg-primary-900/30 group-hover:text-white">
                        <ZoomIn className="h-6 w-6" aria-hidden="true" />
                      </span>
                    </button>
                    <div className="flex flex-wrap gap-1 border-t border-line p-2">
                      <Button size="sm" variant="outline" onClick={() => slot.inputRef.current?.click()}>
                        Ganti gambar
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        className="text-danger"
                        onClick={() =>
                          update(
                            slot.id === 'hayati'
                              ? { hayatiImageDataUrl: '' }
                              : { nonHayatiImageDataUrl: '' },
                          )
                        }
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        Hapus
                      </Button>
                    </div>
                  </div>
                ) : (
                  <EmptyState
                    title={meta.placeholder}
                    description="Format JPG, PNG, atau WebP. Maksimal 2 MB, otomatis dikompresi sebelum disimpan."
                    icon={<ImagePlus className="h-6 w-6" aria-hidden="true" />}
                    className="bg-surface px-3 py-6"
                    action={
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => slot.inputRef.current?.click()}
                        isLoading={isProcessing}
                      >
                        {!isProcessing ? <ImagePlus className="h-4 w-4" aria-hidden="true" /> : null}
                        Unggah gambar
                      </Button>
                    }
                  />
                )}
                {isProcessing ? (
                  <p className="flex items-center gap-1 text-xs text-primary-700" role="status">
                    <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                    Mengompresi gambar…
                  </p>
                ) : null}

                <Field label={meta.descriptionLabel} htmlFor={`desc-${slot.id}`}>
                  <Textarea
                    id={`desc-${slot.id}`}
                    value={slot.description}
                    onChange={(event) =>
                      update(
                        slot.id === 'hayati'
                          ? { hayatiDescription: event.target.value }
                          : { nonHayatiDescription: event.target.value },
                      )
                    }
                    placeholder="Contoh: Kapas diolah menjadi kain katun untuk pakaian."
                    maxLength={1000}
                    className="min-h-[80px]"
                  />
                </Field>
              </div>
            )
          })}
        </div>
      </LkpdSection>

      <LkpdSection
        number="R"
        title="Rubrik Penilaian Karya Kliping SDA"
        description="Nilai dirimu sendiri secara jujur, lalu diskusikan dengan guru."
      >
        <div className="grid gap-3 sm:grid-cols-2">
          <Field label="Skor Ketepatan Kategori (1–4)" htmlFor="rubric-category">
            <Select
              id="rubric-category"
              aria-label="Skor ketepatan kategori"
              value={form.selfRubricCategoryScore ? String(form.selfRubricCategoryScore) : undefined}
              onValueChange={(value) => update({ selfRubricCategoryScore: Number(value) })}
              options={rubricOptions}
              placeholder="Pilih skor…"
            />
          </Field>
          <Field label="Skor Kerapian & Keterangan (1–4)" htmlFor="rubric-neatness">
            <Select
              id="rubric-neatness"
              aria-label="Skor kerapian dan keterangan"
              value={form.selfRubricNeatnessScore ? String(form.selfRubricNeatnessScore) : undefined}
              onValueChange={(value) => update({ selfRubricNeatnessScore: Number(value) })}
              options={rubricOptions}
              placeholder="Pilih skor…"
            />
          </Field>
        </div>

        <div className="space-y-2">
          {clippingRubric.rows.map((row) => (
            <div key={row.aspect} className="rounded-md border border-line bg-canvas p-3">
              <p className="text-sm font-bold text-ink">{row.aspect}</p>
              <dl className="mt-2 space-y-1.5 text-xs leading-relaxed">
                <div className="flex gap-2">
                  <dt className="shrink-0 font-semibold text-success">{rubricScoreHeaders.excellent}:</dt>
                  <dd className="text-ink-secondary">{row.excellent}</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="shrink-0 font-semibold text-primary-700">{rubricScoreHeaders.good}:</dt>
                  <dd className="text-ink-secondary">{row.good}</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="shrink-0 font-semibold text-warning">{rubricScoreHeaders.needsGuidance}:</dt>
                  <dd className="text-ink-secondary">{row.needsGuidance}</dd>
                </div>
              </dl>
            </div>
          ))}
        </div>
      </LkpdSection>

      <Dialog open={previewSlot !== null} onOpenChange={(open) => (!open ? setPreviewSlot(null) : undefined)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Pratinjau Gambar Kliping</DialogTitle>
            <DialogDescription>
              {previewSlot === 'hayati' ? 'SDA Hayati (Tumbuhan / Hewan)' : 'SDA Non-Hayati (Hasil Tambang/Benda Mati)'}
            </DialogDescription>
          </DialogHeader>
          {previewImage ? (
            <img src={previewImage} alt="Pratinjau kliping" className="max-h-[60dvh] w-full rounded-md object-contain" />
          ) : (
            <p className="text-sm text-ink-secondary">Belum ada gambar.</p>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
