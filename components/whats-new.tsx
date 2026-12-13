"use client"

import { useI18n } from "@/components/i18n-provider"
import { loc } from "@/lib/i18n/types"
import { WHATS_NEW } from "@/lib/i18n/whats-new"
import { Sparkles, X } from "lucide-react"

export function WhatsNew({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { lang, t } = useI18n()
  if (!open) return null
  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={t("whatsNew.title")}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg max-h-[80vh] overflow-y-auto rounded-2xl border border-white/15 bg-gray-900/95 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 flex items-center justify-between px-5 py-4 border-b border-white/10 bg-gray-900/95">
          <span className="flex items-center gap-2 text-white font-bold">
            <Sparkles className="h-5 w-5 text-cyan-400" />
            {t("whatsNew.title")}
          </span>
          <button onClick={onClose} aria-label={t("common.close")} className="text-gray-400 hover:text-white">
            <X className="h-5 w-5" />
          </button>
        </div>
        <p className="px-5 pt-4 text-sm text-gray-400">{t("whatsNew.intro")}</p>
        <ul className="px-5 py-4 space-y-4">
          {WHATS_NEW.map((e, i) => (
            <li key={i} className="border-l-2 border-cyan-500/40 pl-3">
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold text-white">{loc(e.title, lang)}</span>
                <span className="text-[10px] text-gray-500 font-mono">{e.date}</span>
              </div>
              <p className="text-xs text-gray-400 mt-1 leading-relaxed">{loc(e.description, lang)}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
