"use client"

import { useI18n } from "@/components/i18n-provider"
import { LANGS, type Lang } from "@/lib/i18n/types"
import { Languages } from "lucide-react"

export function LanguageToggle() {
  const { lang, setLang, t } = useI18n()
  return (
    <div
      className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 p-1"
      role="group"
      aria-label={t("lang.label")}
    >
      <Languages className="h-4 w-4 text-gray-400 ml-1 mr-0.5" aria-hidden="true" />
      {LANGS.map((l: Lang) => (
        <button
          key={l}
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          className={`px-2.5 py-1 rounded-full text-xs font-bold uppercase transition-all ${
            lang === l
              ? "bg-gradient-to-r from-cyan-500 to-purple-500 text-white shadow"
              : "text-gray-400 hover:text-white"
          }`}
        >
          {l}
        </button>
      ))}
    </div>
  )
}
