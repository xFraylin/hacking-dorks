"use client"

import { useLocalStorage } from "@/hooks/use-local-storage"
import { useI18n } from "@/components/i18n-provider"
import { ShieldAlert } from "lucide-react"

export function AuthGate() {
  const { t } = useI18n()
  const [ack, setAck, hydrated] = useLocalStorage<boolean>("hacking-dorks:authorized-ack", false)

  // Avoid flashing the gate before we know whether it was already accepted.
  if (!hydrated || ack) return null

  return (
    <div
      className="fixed inset-0 z-[10000] flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label={t("gate.title")}
    >
      <div className="w-full max-w-md rounded-2xl border border-red-500/30 bg-gray-900/95 shadow-2xl p-6 text-center">
        <ShieldAlert className="h-10 w-10 text-red-400 mx-auto mb-3" />
        <h2 className="text-xl font-bold text-white mb-2">{t("gate.title")}</h2>
        <p className="text-sm text-gray-300 leading-relaxed mb-5">{t("gate.body")}</p>
        <button
          onClick={() => setAck(true)}
          className="w-full py-3 rounded-xl bg-gradient-to-r from-red-500 to-orange-500 text-white font-semibold hover:from-red-600 hover:to-orange-600 transition-all"
        >
          {t("gate.accept")}
        </button>
      </div>
    </div>
  )
}
