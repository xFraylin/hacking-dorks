// Client-side Content-Security-Policy evaluator.
// Parses a CSP header string and flags common weaknesses. No network calls.

import type { Lang } from "./i18n/types"

export type CspSeverity = "high" | "medium" | "low" | "info"

export interface CspFinding {
  severity: CspSeverity
  directive: string
  message: string
}

/** Pick a localized message (English default). */
const m = (lang: Lang, en: string, es: string) => (lang === "es" ? es : en)

const FETCH_DIRECTIVES = [
  "default-src",
  "script-src",
  "style-src",
  "img-src",
  "connect-src",
  "font-src",
  "object-src",
  "media-src",
  "frame-src",
  "worker-src",
  "manifest-src",
  "child-src",
]

/** Parse a CSP string into a directive -> sources map. */
export function parseCsp(header: string): Record<string, string[]> {
  const out: Record<string, string[]> = {}
  // Strip an optional "Content-Security-Policy:" prefix.
  const cleaned = header.replace(/^\s*content-security-policy(-report-only)?\s*:/i, "").trim()
  for (const part of cleaned.split(";")) {
    const tokens = part.trim().split(/\s+/).filter(Boolean)
    if (tokens.length === 0) continue
    const name = tokens[0].toLowerCase()
    out[name] = tokens.slice(1)
  }
  return out
}

export function evaluateCsp(header: string, lang: Lang = "en"): CspFinding[] {
  const findings: CspFinding[] = []
  if (!header.trim()) return findings
  const policy = parseCsp(header)
  const directives = Object.keys(policy)

  if (directives.length === 0) {
    findings.push({ severity: "high", directive: "(policy)", message: m(lang, "Could not parse any directive. Is this a valid CSP?", "No se pudo parsear ninguna directiva. ¿Es una CSP válida?") })
    return findings
  }

  const scriptSrc = policy["script-src"] ?? policy["default-src"]
  const scriptSrcName = policy["script-src"] ? "script-src" : "default-src"

  if (!policy["default-src"] && !policy["script-src"]) {
    findings.push({ severity: "high", directive: "default-src", message: m(lang, "Missing default-src and script-src: the policy does not restrict scripts.", "Falta default-src y script-src: la política no restringe scripts.") })
  }

  if (scriptSrc) {
    if (scriptSrc.includes("'unsafe-inline'") && !scriptSrc.some(s => s.startsWith("'nonce-") || s.startsWith("'sha"))) {
      findings.push({ severity: "high", directive: scriptSrcName, message: m(lang, "'unsafe-inline' without nonce/hash allows inline script execution (XSS).", "'unsafe-inline' sin nonce/hash permite ejecutar scripts inline (XSS).") })
    }
    if (scriptSrc.includes("'unsafe-eval'")) {
      findings.push({ severity: "medium", directive: scriptSrcName, message: m(lang, "'unsafe-eval' allows eval()/new Function(): widens the XSS surface.", "'unsafe-eval' permite eval()/new Function(): amplía la superficie de XSS.") })
    }
    if (scriptSrc.includes("*")) {
      findings.push({ severity: "high", directive: scriptSrcName, message: m(lang, "Wildcard '*' allows loading scripts from any origin.", "Comodín '*' permite cargar scripts desde cualquier origen.") })
    }
    for (const src of scriptSrc) {
      if (src === "https:" || src === "http:" || src === "data:") {
        findings.push({ severity: "high", directive: scriptSrcName, message: m(lang, `Broad scheme '${src}' allows scripts from any host on that scheme.`, `Esquema amplio '${src}' permite scripts desde cualquier host de ese esquema.`) })
      }
      if (src === "'self'" ) {
        findings.push({ severity: "info", directive: scriptSrcName, message: m(lang, "'self' can be bypassable if the origin hosts JSONP or libraries with gadgets.", "'self' puede ser evadible si el origen aloja JSONP o librerías con gadgets.") })
      }
    }
    const hasStrictDynamic = scriptSrc.includes("'strict-dynamic'")
    const hasNonceOrHash = scriptSrc.some(s => s.startsWith("'nonce-") || s.startsWith("'sha"))
    if (!hasStrictDynamic && hasNonceOrHash) {
      findings.push({ severity: "low", directive: scriptSrcName, message: m(lang, "Uses nonce/hash but not 'strict-dynamic': consider adding it for dynamically loaded scripts.", "Usa nonce/hash pero no 'strict-dynamic': considera añadirlo para scripts cargados dinámicamente.") })
    }
  }

  if (!policy["object-src"] || !policy["object-src"].includes("'none'")) {
    findings.push({ severity: "medium", directive: "object-src", message: m(lang, "object-src should be 'none' to block dangerous plugins (Flash/embed).", "object-src debería ser 'none' para bloquear plugins (Flash/embed) peligrosos.") })
  }

  if (!policy["base-uri"]) {
    findings.push({ severity: "medium", directive: "base-uri", message: m(lang, "Missing base-uri: an attacker could inject <base> and hijack relative paths.", "Falta base-uri: un atacante podría inyectar <base> y secuestrar rutas relativas.") })
  }

  if (!policy["frame-ancestors"]) {
    findings.push({ severity: "medium", directive: "frame-ancestors", message: m(lang, "Missing frame-ancestors: the page could be embedded (clickjacking). Use 'none' or 'self'.", "Falta frame-ancestors: la página podría ser embebida (clickjacking). Usa 'none' o 'self'.") })
  }

  const reportOnly = /content-security-policy-report-only/i.test(header)
  if (reportOnly) {
    findings.push({ severity: "info", directive: "(mode)", message: m(lang, "Report-Only: the policy is NOT enforced, only reported. It does not protect in production.", "Report-Only: la política NO se aplica, solo informa. No protege en producción.") })
  }

  const reqTt = policy["require-trusted-types-for"]
  if (!reqTt || !reqTt.includes("'script'")) {
    findings.push({ severity: "low", directive: "require-trusted-types-for", message: m(lang, "No Trusted Types: consider 'require-trusted-types-for \"script\"' to mitigate DOM XSS.", "Sin Trusted Types: considera 'require-trusted-types-for \"script\"' para mitigar DOM XSS.") })
  }

  if (FETCH_DIRECTIVES.every(d => !policy[d])) {
    findings.push({ severity: "high", directive: "(fetch)", message: m(lang, "No fetch-directive present: the CSP does not limit where resources load from.", "No hay ninguna fetch-directive: la CSP no limita de dónde se cargan los recursos.") })
  }

  if (findings.length === 0) {
    findings.push({ severity: "info", directive: "(policy)", message: m(lang, "No obvious weaknesses detected. Still review allowed origins and gadgets.", "No se detectaron debilidades obvias. Revisa igualmente orígenes permitidos y gadgets.") })
  }
  return findings
}
