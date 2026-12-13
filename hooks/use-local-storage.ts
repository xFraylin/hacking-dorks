"use client"

import { useCallback, useEffect, useState } from "react"

/**
 * SSR-safe persisted state. The first render (server + hydration) always uses
 * `initial`; the stored value is read from localStorage after mount to avoid
 * hydration mismatches. Writes are mirrored to localStorage.
 */
export function useLocalStorage<T>(key: string, initial: T): [T, (v: T | ((prev: T) => T)) => void, boolean] {
  const [value, setValue] = useState<T>(initial)
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(key)
      if (raw != null) setValue(JSON.parse(raw) as T)
    } catch {
      /* ignore unavailable/invalid storage */
    }
    setHydrated(true)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key])

  const set = useCallback(
    (v: T | ((prev: T) => T)) => {
      setValue((prev) => {
        const next = typeof v === "function" ? (v as (p: T) => T)(prev) : v
        try {
          window.localStorage.setItem(key, JSON.stringify(next))
        } catch {
          /* ignore quota/unavailable */
        }
        return next
      })
    },
    [key],
  )

  return [value, set, hydrated]
}
