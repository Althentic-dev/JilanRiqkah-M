import { useEffect, useRef, useState } from 'react'

export type AutosaveStatus = 'idle' | 'saving' | 'saved' | 'error'

export interface AutosaveState {
  status: AutosaveStatus
  savedAt: string | null
}

export function useAutosave<T>(
  value: T,
  onSave: (value: T) => Promise<unknown>,
  enabled = true,
  delay = 700,
): AutosaveState {
  const [status, setStatus] = useState<AutosaveStatus>('idle')
  const [savedAt, setSavedAt] = useState<string | null>(null)
  const onSaveRef = useRef(onSave)
  useEffect(() => {
    onSaveRef.current = onSave
  }, [onSave])
  const baseline = useRef(JSON.stringify(value))
  const wasEnabled = useRef(enabled)

  useEffect(() => {
    if (!enabled) {
      wasEnabled.current = false
      return
    }
    if (!wasEnabled.current) {
      wasEnabled.current = true
      baseline.current = JSON.stringify(value)
      return
    }
    const serialized = JSON.stringify(value)
    if (serialized === baseline.current) return

    setStatus('saving')
    const timer = setTimeout(() => {
      onSaveRef
        .current(value)
        .then(() => {
          baseline.current = serialized
          setStatus('saved')
          setSavedAt(new Date().toISOString())
        })
        .catch(() => setStatus('error'))
    }, delay)

    return () => clearTimeout(timer)
  }, [value, enabled, delay])

  return { status, savedAt }
}
