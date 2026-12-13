// i18n primitives shared across the app.

export type Lang = "en" | "es"

export const LANGS: Lang[] = ["en", "es"]
export const DEFAULT_LANG: Lang = "en"

/**
 * A piece of prose that may be localized. A plain string is treated as valid
 * for every language (backward-compatible), so existing content keeps working.
 */
export type LocalizedString = string | Partial<Record<Lang, string>>

/** Resolve a LocalizedString to the requested language, with sensible fallback. */
export function loc(value: LocalizedString | undefined, lang: Lang): string {
  if (value == null) return ""
  if (typeof value === "string") return value
  return value[lang] ?? value[DEFAULT_LANG] ?? value.en ?? value.es ?? ""
}

// ── NEW / UPDATED badge validity (vigencia) ─────────────────────────────────
// Badges are computed from content dates vs. the current date, so they expire
// on their own without touching the content.
export const NEW_TTL_DAYS = 60
export const UPDATED_TTL_DAYS = 45

function daysSince(isoDate: string | undefined): number | null {
  if (!isoDate) return null
  const t = Date.parse(isoDate)
  if (Number.isNaN(t)) return null
  return (Date.now() - t) / 86_400_000
}

/** True if `added` is within NEW_TTL_DAYS of now. */
export function isNew(added: string | undefined): boolean {
  const d = daysSince(added)
  return d !== null && d >= 0 && d <= NEW_TTL_DAYS
}

/** True if `updated` is recent and the item is not itself brand-new. */
export function isUpdated(updated: string | undefined, added?: string): boolean {
  if (isNew(added)) return false
  const d = daysSince(updated)
  return d !== null && d >= 0 && d <= UPDATED_TTL_DAYS
}

/** Date the content set was last refreshed (shown globally). */
export const CONTENT_UPDATED = "2026-12-12"
