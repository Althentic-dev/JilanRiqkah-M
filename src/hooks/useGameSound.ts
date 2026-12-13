import { useCallback, useSyncExternalStore } from 'react'

export type SoundKind = 'correct' | 'wrong' | 'win'

const SOUND_KEY = 'nusaalam_sound_enabled'
const listeners = new Set<() => void>()

function readEnabled(): boolean {
  try {
    return window.localStorage.getItem(SOUND_KEY) === 'true'
  } catch {
    return false
  }
}

let enabled = typeof window === 'undefined' ? false : readEnabled()

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

function getSnapshot(): boolean {
  return enabled
}

function getServerSnapshot(): boolean {
  return false
}

let audioContext: AudioContext | null = null

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined' || !('AudioContext' in window)) return null
  audioContext ??= new AudioContext()
  return audioContext
}

function tone(
  context: AudioContext,
  frequency: number,
  startOffset: number,
  duration: number,
  type: OscillatorType = 'sine',
  volume = 0.05,
): void {
  const oscillator = context.createOscillator()
  const gain = context.createGain()
  const start = context.currentTime + startOffset
  oscillator.type = type
  oscillator.frequency.setValueAtTime(frequency, start)
  gain.gain.setValueAtTime(0.0001, start)
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.02)
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration)
  oscillator.connect(gain)
  gain.connect(context.destination)
  oscillator.start(start)
  oscillator.stop(start + duration + 0.02)
}

export function useGameSound() {
  const isEnabled = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)

  const toggle = useCallback(() => {
    enabled = !enabled
    try {
      window.localStorage.setItem(SOUND_KEY, String(enabled))
    } catch {
      // Penyimpanan bisa tidak tersedia (mode privat); suara tetap berlaku di sesi ini.
    }
    listeners.forEach((listener) => listener())
  }, [])

  const play = useCallback((kind: SoundKind) => {
    if (!enabled) return
    const context = getAudioContext()
    if (!context) return
    if (context.state === 'suspended') void context.resume()

    if (kind === 'correct') {
      tone(context, 523.25, 0, 0.12)
      tone(context, 659.25, 0.1, 0.16)
    } else if (kind === 'wrong') {
      tone(context, 220, 0, 0.16, 'triangle', 0.04)
      tone(context, 174.61, 0.12, 0.2, 'triangle', 0.04)
    } else {
      tone(context, 523.25, 0, 0.12)
      tone(context, 659.25, 0.1, 0.12)
      tone(context, 783.99, 0.2, 0.24)
    }
  }, [])

  return { enabled: isEnabled, toggle, play }
}
