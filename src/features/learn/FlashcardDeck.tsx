import {
  ChevronLeft,
  ChevronRight,
  CircleCheck,
  RotateCcw,
  Sparkles,
  StickyNote,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Select } from '@/components/ui/Select'
import { useToast } from '@/components/ui/Toast'
import { flashcards } from '@/data/flashcardsData'
import { originLabels, renewabilityLabels, type SdaOrigin, type SdaRenewability } from '@/data/types'
import { setFlashcardMastered } from '@/db/repositories/progressRepository'

interface FlashcardDeckProps {
  masteredCardIds: string[]
}

type OriginFilter = 'all' | SdaOrigin
type RenewabilityFilter = 'all' | SdaRenewability

export function FlashcardDeck({ masteredCardIds }: FlashcardDeckProps) {
  const { toast } = useToast()
  const [view, setView] = useState<{
    origin: OriginFilter
    renewability: RenewabilityFilter
    index: number
    flipped: boolean
  }>({ origin: 'all', renewability: 'all', index: 0, flipped: false })

  const filtered = useMemo(
    () =>
      flashcards.filter(
        (card) =>
          (view.origin === 'all' || card.origin === view.origin) &&
          (view.renewability === 'all' || card.renewability === view.renewability),
      ),
    [view.origin, view.renewability],
  )

  const safeIndex = filtered.length === 0 ? 0 : view.index % filtered.length
  const card = filtered[safeIndex]
  const mastered = card ? masteredCardIds.includes(card.id) : false

  const go = (direction: 1 | -1) => {
    if (filtered.length === 0) return
    setView((prev) => ({
      ...prev,
      index: (prev.index + direction + filtered.length) % filtered.length,
      flipped: false,
    }))
  }

  const setFilter = (patch: { origin?: OriginFilter; renewability?: RenewabilityFilter }) =>
    setView((prev) => ({ ...prev, ...patch, index: 0, flipped: false }))

  const toggleMastery = async () => {
    if (!card) return
    await setFlashcardMastered(card.id, !mastered)
    toast({
      title: mastered ? 'Kartu ditandai belum paham' : 'Kartu ditandai paham!',
      description: `${card.name} ${mastered ? 'dikembalikan ke daftar belajar.' : 'masuk daftar kartu yang sudah kamu pahami.'}`,
      variant: mastered ? 'info' : 'success',
    })
  }

  return (
    <Card id="flashcards" className="scroll-mt-24">
      <CardHeader className="flex-row flex-wrap items-start justify-between gap-2">
        <div>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-accent-600" aria-hidden="true" />
            Flashcards Kartu Benda Alam
          </CardTitle>
          <p className="mt-0.5 text-xs text-ink-secondary">
            Balik kartu untuk melihat klasifikasi dan pemanfaatannya. {masteredCardIds.length}/{flashcards.length}{' '}
            kartu dipahami.
          </p>
        </div>
        <Badge variant="accent">Minimal 5 kartu untuk milestone</Badge>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="grid gap-2 sm:grid-cols-2">
          <Select
            aria-label="Filter asal sumber daya alam"
            value={view.origin}
            onValueChange={(value) => setFilter({ origin: value as OriginFilter })}
            options={[
              { value: 'all', label: 'Semua asal' },
              { value: 'hayati', label: 'SDA Hayati' },
              { value: 'non-hayati', label: 'SDA Non-Hayati' },
            ]}
          />
          <Select
            aria-label="Filter sifat ketersediaan"
            value={view.renewability}
            onValueChange={(value) => setFilter({ renewability: value as RenewabilityFilter })}
            options={[
              { value: 'all', label: 'Semua sifat' },
              { value: 'dapat-diperbarui', label: 'Dapat Diperbarui' },
              { value: 'tidak-dapat-diperbarui', label: 'Tidak Dapat Diperbarui' },
            ]}
          />
        </div>

        {card ? (
          <>
            <p className="text-xs font-medium text-ink-muted" aria-live="polite">
              Kartu {safeIndex + 1} dari {filtered.length} · {card.name}
            </p>
            <button
              type="button"
              onClick={() => setView((prev) => ({ ...prev, flipped: !prev.flipped }))}
              aria-pressed={view.flipped}
              aria-label={view.flipped ? `Sembunyikan detail kartu ${card.name}` : `Balik kartu ${card.name}`}
              className="flex min-h-[260px] w-full flex-col items-center justify-center gap-3 rounded-lg border-2 border-dashed border-primary-100 bg-gradient-to-br from-primary-50 via-surface to-accent-50 p-5 text-center transition-colors hover:border-primary-500 focus-visible:ring-2 focus-visible:ring-primary-600"
            >
              {view.flipped ? (
                <span className="flex w-full max-w-md flex-col items-center gap-2.5">
                  <span className="text-4xl" aria-hidden="true">
                    {card.emoji}
                  </span>
                  <span className="text-lg font-bold text-ink">{card.name}</span>
                  <span className="flex flex-wrap justify-center gap-1.5">
                    <Badge variant={card.origin}>{originLabels[card.origin]}</Badge>
                    <Badge variant={card.renewability === 'dapat-diperbarui' ? 'renewable' : 'non-renewable'}>
                      {renewabilityLabels[card.renewability]}
                    </Badge>
                    <Badge variant="primary">{card.usageCategory}</Badge>
                  </span>
                  <span className="text-sm leading-relaxed text-ink-secondary">{card.description}</span>
                  <span className="rounded-md bg-surface px-3 py-2 text-xs leading-relaxed text-ink-secondary shadow-card">
                    <strong className="text-ink">Pemanfaatan: </strong>
                    {card.usageExample}
                  </span>
                </span>
              ) : (
                <span className="flex flex-col items-center gap-2">
                  <span className="text-5xl" aria-hidden="true">
                    {card.emoji}
                  </span>
                  <span className="text-xl font-bold text-ink">{card.name}</span>
                  <span className="flex items-center gap-1 text-xs font-semibold text-primary-700">
                    <StickyNote className="h-3.5 w-3.5" aria-hidden="true" />
                    Ketuk atau tekan Enter untuk membalik kartu
                  </span>
                </span>
              )}
            </button>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex gap-1">
                <Button variant="outline" size="icon" onClick={() => go(-1)} aria-label="Kartu sebelumnya">
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button variant="outline" size="icon" onClick={() => go(1)} aria-label="Kartu berikutnya">
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button variant="ghost" size="icon" onClick={() => setView((prev) => ({ ...prev, flipped: false }))} aria-label="Balik ke sisi depan">
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
              <Button variant={mastered ? 'secondary' : 'accent'} onClick={() => void toggleMastery()}>
                <CircleCheck className="h-4 w-4" aria-hidden="true" />
                {mastered ? 'Pelajari lagi' : 'Tandai paham'}
              </Button>
            </div>
          </>
        ) : (
          <p className="py-8 text-center text-sm text-ink-secondary">
            Tidak ada kartu pada filter ini. Coba pilih filter lain.
          </p>
        )}
      </CardContent>
    </Card>
  )
}
