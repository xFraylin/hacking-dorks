"use client"

import { createContext, useContext, useEffect, useMemo } from "react"
import { useLocalStorage } from "@/hooks/use-local-storage"
import { DEFAULT_LANG, type Lang } from "@/lib/i18n/types"
import { translate, type UiKey } from "@/lib/i18n/strings"

interface I18nContextValue {
  lang: Lang
  setLang: (l: Lang) => void
  t: (key: UiKey) => string
  hydrated: boolean
}

const I18nContext = createContext<I18nContextValue | null>(null)

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangRaw, hydrated] = useLocalStorage<Lang>("hacking-dorks:lang", DEFAULT_LANG)

  // Keep the document's lang attribute in step with the chosen language so
  // screen readers and the browser announce content in the right language.
  useEffect(() => {
    if (typeof document !== "undefined") document.documentElement.lang = lang
  }, [lang])

  const value = useMemo<I18nContextValue>(
    () => ({
      lang,
      setLang: (l: Lang) => setLangRaw(l),
      t: (key: UiKey) => translate(lang, key),
      hydrated,
    }),
    [lang, setLangRaw, hydrated],
  )
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext)
  if (!ctx) {
    // Fallback so components work even if rendered outside the provider.
    return { lang: DEFAULT_LANG, setLang: () => {}, t: (k) => translate(DEFAULT_LANG, k), hydrated: false }
  }
  return ctx
}
