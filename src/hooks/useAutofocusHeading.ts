import { useEffect, useRef } from 'react'

/** Fokuskan heading halaman setelah mount agar pembaca layar langsung menemukan konteks halaman. */
export function useAutofocusHeading<T extends HTMLElement>() {
  const ref = useRef<T>(null)

  useEffect(() => {
    ref.current?.focus({ preventScroll: true })
  }, [])

  return ref
}
