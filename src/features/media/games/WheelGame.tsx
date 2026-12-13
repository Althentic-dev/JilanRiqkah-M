import { useEffect, useRef, useState } from 'react'
import { GameShell } from '@/components/media/GameShell'
import { PlayQuestionCard } from '@/components/media/PlayQuestionCard'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { wheelSegments, type WheelSegment } from '@/data/games'
import { useGameResult } from '@/hooks/useGameResult'
import { useGameSound } from '@/hooks/useGameSound'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { starsForCorrect } from '@/utils/games'

const SEGMENT_ANGLE = 360 / wheelSegments.length
const ROUNDS = 3
const segmentColors = ['#E0F2FE', '#FFF7ED', '#F0F9FF', '#FFEDD5', '#E0F2FE', '#FFF7ED', '#F0F9FF', '#FEF3C7']

function polar(angleDeg: number, radius: number): [number, number] {
  const angle = ((angleDeg - 90) * Math.PI) / 180
  return [160 + radius * Math.cos(angle), 160 + radius * Math.sin(angle)]
}

function segmentPath(index: number): string {
  const start = index * SEGMENT_ANGLE
  const end = start + SEGMENT_ANGLE
  const [x1, y1] = polar(start, 148)
  const [x2, y2] = polar(end, 148)
  return `M160 160 L${x1.toFixed(2)} ${y1.toFixed(2)} A148 148 0 0 1 ${x2.toFixed(2)} ${y2.toFixed(2)} Z`
}

export function WheelGame() {
  const [rotation, setRotation] = useState(0)
  const [spinning, setSpinning] = useState(false)
  const [round, setRound] = useState(0)
  const [segment, setSegment] = useState<WheelSegment | null>(null)
  const [selected, setSelected] = useState<string | undefined>()
  const [checked, setChecked] = useState(false)
  const [correct, setCorrect] = useState(0)
  const [lastIndex, setLastIndex] = useState(-1)
  const timeoutRef = useRef<number | undefined>(undefined)
  const reducedMotion = useReducedMotion()
  const { result, saving, finish, reset } = useGameResult('wheel')
  const { play } = useGameSound()

  useEffect(() => {
    return () => {
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current)
    }
  }, [])

  const spin = () => {
    if (spinning || segment) return
    let index = Math.floor(Math.random() * wheelSegments.length)
    if (index === lastIndex) index = (index + 1) % wheelSegments.length

    const center = index * SEGMENT_ANGLE + SEGMENT_ANGLE / 2
    const desiredMod = (360 - center + 360) % 360
    const currentMod = ((rotation % 360) + 360) % 360
    const delta = (desiredMod - currentMod + 360) % 360
    const turns = 4 + Math.floor(Math.random() * 2)

    setSpinning(true)
    setLastIndex(index)
    setRotation((value) => value + turns * 360 + delta)
    timeoutRef.current = window.setTimeout(
      () => {
        setSegment(wheelSegments[index])
        setSpinning(false)
      },
      reducedMotion ? 0 : 2650,
    )
  }

  const check = () => {
    if (!segment) return
    setChecked(true)
    if (selected === segment.question.answer) {
      setCorrect((value) => value + 1)
      play('correct')
    } else {
      play('wrong')
    }
  }

  const next = () => {
    if (round === ROUNDS - 1) {
      void finish({
        stars: starsForCorrect(correct, ROUNDS),
        score: Math.round((correct / ROUNDS) * 100),
        correct,
        total: ROUNDS,
      })
      play('win')
      return
    }
    setRound((value) => value + 1)
    setSegment(null)
    setSelected(undefined)
    setChecked(false)
  }

  const replay = () => {
    setRotation(0)
    setSpinning(false)
    setRound(0)
    setSegment(null)
    setSelected(undefined)
    setChecked(false)
    setCorrect(0)
    setLastIndex(-1)
    reset()
  }

  return (
    <GameShell
      gameKey="wheel"
      title="Roda Putar Interaksi"
      description="Putar roda, jawab tantangan dari istilah yang didapat, dan kumpulkan bintang."
      result={result}
      saving={saving}
      onReplay={replay}
    >
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <Badge variant="primary">
          Putaran {round + 1} dari {ROUNDS}
        </Badge>
        <Badge variant="success">{correct} benar</Badge>
      </div>

      <div className="grid items-start gap-4 rounded-lg border border-line bg-surface p-4 shadow-card sm:p-5 lg:grid-cols-[320px_1fr]">
        <div className="mx-auto w-full max-w-[320px]">
          <div className="relative mx-auto aspect-square w-full">
            <div className="absolute left-1/2 top-0 z-10 -translate-x-1/2 -translate-y-1" aria-hidden="true">
              <span className="block h-0 w-0 border-x-[12px] border-t-[20px] border-x-transparent border-t-primary-900" />
            </div>
            <div
              className="h-full w-full"
              style={{
                transform: `rotate(${rotation}deg)`,
                transition: reducedMotion ? 'none' : 'transform 2600ms cubic-bezier(0.15, 0.75, 0.15, 1)',
              }}
            >
              <svg
                viewBox="0 0 320 320"
                className="h-full w-full drop-shadow-sm"
                role="img"
                aria-label="Roda putar berisi 8 istilah sumber daya alam"
              >
                <circle cx="160" cy="160" r="156" fill="#0C4A6E" />
                {wheelSegments.map((entry, index) => {
                  const [labelX, labelY] = polar(index * SEGMENT_ANGLE + SEGMENT_ANGLE / 2, 102)
                  return (
                    <g key={entry.id}>
                      <path
                        d={segmentPath(index)}
                        fill={segmentColors[index % segmentColors.length]}
                        stroke="#FFFFFF"
                        strokeWidth="2"
                      />
                      <text
                        x={labelX}
                        y={labelY}
                        textAnchor="middle"
                        dominantBaseline="middle"
                        fontSize="10.5"
                        fontWeight="800"
                        fill="#0C4A6E"
                        fontFamily="Plus Jakarta Sans, sans-serif"
                      >
                        {entry.label}
                      </text>
                    </g>
                  )
                })}
                <circle cx="160" cy="160" r="34" fill="#FFFFFF" stroke="#0C4A6E" strokeWidth="4" />
                <circle cx="160" cy="160" r="22" fill="#F59E0B" />
              </svg>
            </div>
          </div>

          <Button
            className="mt-3 w-full"
            onClick={spin}
            disabled={spinning || Boolean(segment)}
          >
            {spinning ? 'Roda berputar…' : segment ? 'Jawab dulu tantangannya' : 'Putar roda'}
          </Button>
          <p className="mt-1.5 text-center text-[11px] text-ink-muted" aria-live="polite">
            {segment
              ? `Istilah: ${segment.label}`
              : spinning
                ? 'Menunggu roda berhenti…'
                : 'Tekan putar untuk mendapat tantangan.'}
          </p>
        </div>

        <div className="min-w-0">
          {segment ? (
            <PlayQuestionCard
              question={segment.question}
              selected={selected}
              onSelect={setSelected}
              checked={checked}
              onCheck={check}
              onNext={next}
              nextLabel={round === ROUNDS - 1 ? 'Selesai' : 'Putar lagi'}
            />
          ) : (
            <div className="flex h-full min-h-40 flex-col items-center justify-center rounded-md border-2 border-dashed border-line bg-canvas p-5 text-center">
              <p className="text-sm font-bold text-ink">Roda menunggu diputar</p>
              <p className="mt-0.5 max-w-xs text-xs leading-relaxed text-ink-muted">
                Setiap putaran memberi satu pertanyaan dari glosarium SDA. Jawab dengan tepat untuk
                mendapat bintang.
              </p>
            </div>
          )}
        </div>
      </div>
    </GameShell>
  )
}
