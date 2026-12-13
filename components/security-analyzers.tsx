"use client"

import { useMemo, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Shield, FileSearch, Wand2, Copy, Check } from "lucide-react"
import { evaluateCsp, type CspSeverity } from "@/lib/csp-evaluator"
import { analyzeSecurityHeaders, type HeaderSeverity } from "@/lib/header-analyzer"
import { mutatePayload } from "@/lib/payload-mutator"
import { copyToClipboard } from "@/lib/clipboard-utils"

const SEVERITY_STYLES: Record<CspSeverity | HeaderSeverity, string> = {
  high: "bg-red-500/10 text-red-300 border-red-500/30",
  medium: "bg-amber-500/10 text-amber-300 border-amber-500/30",
  low: "bg-yellow-500/10 text-yellow-300 border-yellow-500/30",
  info: "bg-sky-500/10 text-sky-300 border-sky-500/30",
  ok: "bg-emerald-500/10 text-emerald-300 border-emerald-500/30",
}

const CSP_EXAMPLE = "default-src 'self'; script-src 'self' 'unsafe-inline' https:; object-src 'self'"
const HEADERS_EXAMPLE = "HTTP/2 200\ncontent-type: text/html\nserver: nginx/1.25.3\nx-powered-by: Express\nset-cookie: session=abc; Path=/"

export function SecurityAnalyzers() {
  // ── CSP Evaluator ──
  const [csp, setCsp] = useState("")
  const cspFindings = useMemo(() => evaluateCsp(csp), [csp])

  // ── Security Headers Analyzer ──
  const [headers, setHeaders] = useState("")
  const headerFindings = useMemo(() => analyzeSecurityHeaders(headers), [headers])

  // ── Payload Mutator ──
  const [payload, setPayload] = useState("")
  const mutations = useMemo(() => mutatePayload(payload), [payload])
  const [copiedKey, setCopiedKey] = useState<string | null>(null)

  const copy = async (text: string, key: string) => {
    await copyToClipboard(text)
    setCopiedKey(key)
    setTimeout(() => setCopiedKey(null), 1200)
  }

  return (
    <>
      {/* ── CSP Evaluator ── */}
      <Card className="bg-white/5 backdrop-blur-md border border-white/10">
        <CardHeader className="pb-4">
          <div className="flex items-center gap-3 mb-1">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-sky-500/10 text-sky-400 border border-sky-500/20">
              <Shield className="h-4 w-4" />
              <span className="text-xs font-semibold">CSP Evaluator</span>
            </div>
          </div>
          <CardTitle className="text-white text-xl font-bold">CSP Evaluator</CardTitle>
          <p className="text-gray-400 text-sm">Pega una cabecera Content-Security-Policy y detecta debilidades. 100% local, sin peticiones.</p>
        </CardHeader>
        <CardContent className="space-y-3">
          <textarea
            value={csp}
            onChange={(e) => setCsp(e.target.value)}
            placeholder={CSP_EXAMPLE}
            rows={3}
            className="w-full px-4 py-3 bg-black/30 border border-white/10 rounded-xl text-sm font-mono text-white placeholder-gray-600 focus:outline-none focus:border-sky-400/50 resize-y"
          />
          <button
            onClick={() => setCsp(CSP_EXAMPLE)}
            className="text-xs text-sky-300 hover:text-sky-200 underline"
          >
            Cargar ejemplo
          </button>
          {csp.trim() && (
            <div className="space-y-2">
              {cspFindings.map((f, i) => (
                <div key={i} className={`flex items-start gap-2 p-3 rounded-lg border text-xs ${SEVERITY_STYLES[f.severity]}`}>
                  <span className="font-bold uppercase shrink-0">{f.severity}</span>
                  <span className="font-mono shrink-0 opacity-80">{f.directive}</span>
                  <span className="text-gray-300">{f.message}</span>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* ── Security Headers Analyzer ── */}
      <Card className="bg-white/5 backdrop-blur-md border border-white/10">
        <CardHeader className="pb-4">
          <div className="flex items-center gap-3 mb-1">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
              <FileSearch className="h-4 w-4" />
              <span className="text-xs font-semibold">Security Headers Analyzer</span>
            </div>
          </div>
          <CardTitle className="text-white text-xl font-bold">Security Headers Analyzer</CardTitle>
          <p className="text-gray-400 text-sm">Pega las cabeceras de respuesta HTTP (una por línea) y revisa la postura de seguridad.</p>
        </CardHeader>
        <CardContent className="space-y-3">
          <textarea
            value={headers}
            onChange={(e) => setHeaders(e.target.value)}
            placeholder={HEADERS_EXAMPLE}
            rows={5}
            className="w-full px-4 py-3 bg-black/30 border border-white/10 rounded-xl text-sm font-mono text-white placeholder-gray-600 focus:outline-none focus:border-indigo-400/50 resize-y"
          />
          <button
            onClick={() => setHeaders(HEADERS_EXAMPLE)}
            className="text-xs text-indigo-300 hover:text-indigo-200 underline"
          >
            Cargar ejemplo
          </button>
          {headers.trim() && (
            <div className="space-y-2">
              {headerFindings.map((f, i) => (
                <div key={i} className={`flex items-start gap-2 p-3 rounded-lg border text-xs ${SEVERITY_STYLES[f.severity]}`}>
                  <span className="font-bold uppercase shrink-0">{f.severity}</span>
                  <span className="font-mono shrink-0 opacity-80">{f.name}</span>
                  <span className="text-gray-300">{f.message}</span>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* ── Payload Mutator ── */}
      <Card className="bg-white/5 backdrop-blur-md border border-white/10">
        <CardHeader className="pb-4">
          <div className="flex items-center gap-3 mb-1">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-fuchsia-500/10 text-fuchsia-400 border border-fuchsia-500/20">
              <Wand2 className="h-4 w-4" />
              <span className="text-xs font-semibold">Payload Mutator</span>
            </div>
          </div>
          <CardTitle className="text-white text-xl font-bold">Payload Mutator / WAF Bypass</CardTitle>
          <p className="text-gray-400 text-sm">Genera variantes codificadas y ofuscadas de un payload para pruebas autorizadas de WAF.</p>
        </CardHeader>
        <CardContent className="space-y-3">
          <input
            type="text"
            value={payload}
            onChange={(e) => setPayload(e.target.value)}
            placeholder="' OR 1=1--   ·   <script>alert(1)</script>"
            className="w-full px-4 py-3 bg-black/30 border border-white/10 rounded-xl text-sm font-mono text-white placeholder-gray-600 focus:outline-none focus:border-fuchsia-400/50"
          />
          {payload.trim() && (
            <div className="space-y-2">
              {mutations.map((m, i) => {
                const key = `mut-${i}`
                return (
                  <div key={key} className="group/mut relative">
                    <div className="p-3 bg-white/5 border border-white/10 rounded-lg pr-10">
                      <span className="block text-[10px] font-semibold text-fuchsia-300 mb-1">{m.name}</span>
                      <code className="block text-xs font-mono text-gray-300 break-all whitespace-pre-wrap">{m.value}</code>
                    </div>
                    <button
                      onClick={() => copy(m.value, key)}
                      className="absolute top-2 right-2 h-7 w-7 flex items-center justify-center opacity-0 group-hover/mut:opacity-100 transition-all hover:bg-white/20 rounded-lg"
                      title="Copiar"
                    >
                      {copiedKey === key ? <Check className="h-3.5 w-3.5 text-green-400" /> : <Copy className="h-3.5 w-3.5 text-gray-400" />}
                    </button>
                  </div>
                )
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </>
  )
}
