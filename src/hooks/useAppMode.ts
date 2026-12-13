import { useSyncExternalStore } from 'react'

export type AppMode = 'student' | 'teacher'

export const VIEW_MODE_KEY = 'nusaalam_view_mode'

const listeners = new Set<() => void>()

function readMode(): AppMode {
  if (typeof window === 'undefined') return 'student'
  const stored = window.localStorage.getItem(VIEW_MODE_KEY)
  return stored === 'teacher' ? 'teacher' : 'student'
}

let currentMode: AppMode = readMode()

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

function getSnapshot(): AppMode {
  return currentMode
}

function getServerSnapshot(): AppMode {
  return 'student'
}

export function setAppMode(mode: AppMode) {
  currentMode = mode
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(VIEW_MODE_KEY, mode)
  }
  listeners.forEach((listener) => listener())
}

export function useAppMode() {
  const mode = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
  return {
    mode,
    isTeacher: mode === 'teacher',
    setMode: setAppMode,
  }
}
