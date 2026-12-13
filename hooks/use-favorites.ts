"use client"

import { useCallback } from "react"
import { useLocalStorage } from "./use-local-storage"

/** Small deterministic string hash (djb2) → stable short base36 id. */
function stableHash(input: string): string {
  let h = 5381
  for (let i = 0; i < input.length; i++) {
    h = (h * 33) ^ input.charCodeAt(i)
  }
  return (h >>> 0).toString(36)
}

/**
 * Permanent favorite key — independent of array order/index, so a favorite
 * keeps pointing at the same item even if the content is reordered.
 * scope: "pl" (payload) | "dk" (dork). categoryId: stable per-category slug.
 */
export function favKey(scope: "pl" | "dk", categoryId: string, itemText: string): string {
  return `${scope}:${categoryId}:${stableHash(itemText)}`
}

export function useFavorites() {
  const [ids, setIds, hydrated] = useLocalStorage<string[]>("hacking-dorks:favorites", [])

  const isFav = useCallback((id: string) => ids.includes(id), [ids])

  const toggle = useCallback(
    (id: string) => {
      setIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
    },
    [setIds],
  )

  const clear = useCallback(() => setIds([]), [setIds])

  // Replace the whole set (used by import). De-duplicates and keeps only strings.
  const replace = useCallback(
    (next: string[]) => setIds(Array.from(new Set(next.filter((x) => typeof x === "string")))),
    [setIds],
  )

  return { favorites: ids, isFav, toggle, clear, replace, count: ids.length, hydrated }
}
