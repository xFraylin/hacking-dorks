"use client"

import { useCallback } from "react"
import { useLocalStorage } from "./use-local-storage"

const MAX_ITEMS = 12

interface HistoryState {
  enabled: boolean
  items: string[]
}

const INITIAL: HistoryState = { enabled: true, items: [] }

/**
 * Per-browser search history. Can be disabled (stops recording) and cleared.
 * `scope` keeps separate histories for different search boxes.
 */
export function useSearchHistory(scope: string) {
  const [state, setState, hydrated] = useLocalStorage<HistoryState>(
    `hacking-dorks:history:${scope}`,
    INITIAL,
  )

  const record = useCallback(
    (queryRaw: string) => {
      const query = queryRaw.trim()
      if (!query || query.length < 2) return
      setState((prev) => {
        if (!prev.enabled) return prev
        const items = [query, ...prev.items.filter((q) => q.toLowerCase() !== query.toLowerCase())].slice(0, MAX_ITEMS)
        return { ...prev, items }
      })
    },
    [setState],
  )

  const clear = useCallback(() => setState((prev) => ({ ...prev, items: [] })), [setState])

  const setEnabled = useCallback(
    (enabled: boolean) => setState((prev) => ({ enabled, items: enabled ? prev.items : [] })),
    [setState],
  )

  return { items: state.items, enabled: state.enabled, record, clear, setEnabled, hydrated }
}
