// Client-side HTTP response-headers security analyzer. No network calls.
// Paste raw response headers; get a posture report.

import type { Lang } from "./i18n/types"

export type HeaderSeverity = "high" | "medium" | "low" | "ok" | "info"

export interface HeaderFinding {
  severity: HeaderSeverity
  name: string
  message: string
}

/** Pick a localized message (English default). */
const m = (lang: Lang, en: string, es: string) => (lang === "es" ? es : en)

/** Parse raw "Name: value" lines (ignores the HTTP status line). */
export function parseHeaders(raw: string): Record<string, string> {
  const out: Record<string, string> = {}
  for (const line of raw.split(/\r?\n/)) {
    const idx = line.indexOf(":")
    if (idx <= 0) continue
    const name = line.slice(0, idx).trim().toLowerCase()
    const value = line.slice(idx + 1).trim()
    if (!name || /^http\/\d/i.test(line)) continue
    out[name] = value
  }
  return out
}

export function analyzeSecurityHeaders(raw: string, lang: Lang = "en"): HeaderFinding[] {
  const findings: HeaderFinding[] = []
  if (!raw.trim()) return findings
  const h = parseHeaders(raw)

  // Strict-Transport-Security
  if (!h["strict-transport-security"]) {
    findings.push({ severity: "high", name: "Strict-Transport-Security", message: m(lang, "Missing: without HSTS the browser can downgrade to HTTP (SSL stripping).", "Ausente: sin HSTS el navegador puede caer a HTTP (SSL stripping).") })
  } else {
    const hsts = h["strict-transport-security"]
    const maxAge = /max-age=(\d+)/i.exec(hsts)
    if (!maxAge || Number(maxAge[1]) < 15552000) {
      findings.push({ severity: "medium", name: "Strict-Transport-Security", message: m(lang, "Low max-age: recommended >= 15552000 (180 days). Consider includeSubDomains and preload.", "max-age bajo: recomendado >= 15552000 (180 días). Considera includeSubDomains y preload.") })
    } else {
      findings.push({ severity: "ok", name: "Strict-Transport-Security", message: m(lang, "Present with an adequate max-age.", "Presente con max-age adecuado.") })
    }
  }

  // Content-Security-Policy
  if (!h["content-security-policy"]) {
    findings.push({ severity: "high", name: "Content-Security-Policy", message: m(lang, "Missing: without a CSP there is no defense-in-depth against XSS. Analyze it in the CSP evaluator.", "Ausente: sin CSP no hay defensa en profundidad contra XSS. Analízala en el evaluador CSP.") })
  } else {
    findings.push({ severity: "ok", name: "Content-Security-Policy", message: m(lang, "Present. Evaluate its contents in the 'CSP Evaluator' above.", "Presente. Evalúa su contenido en el 'CSP Evaluator' de arriba.") })
  }

  // X-Content-Type-Options
  if ((h["x-content-type-options"] ?? "").toLowerCase() !== "nosniff") {
    findings.push({ severity: "medium", name: "X-Content-Type-Options", message: m(lang, "Should be 'nosniff' to prevent MIME sniffing.", "Debería ser 'nosniff' para evitar MIME sniffing.") })
  } else {
    findings.push({ severity: "ok", name: "X-Content-Type-Options", message: m(lang, "nosniff present.", "nosniff presente.") })
  }

  // Frame protection
  if (!h["x-frame-options"] && !/frame-ancestors/i.test(h["content-security-policy"] ?? "")) {
    findings.push({ severity: "medium", name: "X-Frame-Options / frame-ancestors", message: m(lang, "No anti-clickjacking protection (neither X-Frame-Options nor CSP frame-ancestors).", "Sin protección anti-clickjacking (ni X-Frame-Options ni CSP frame-ancestors).") })
  } else {
    findings.push({ severity: "ok", name: "X-Frame-Options / frame-ancestors", message: m(lang, "Anti-clickjacking protection present.", "Protección anti-clickjacking presente.") })
  }

  // Referrer-Policy
  if (!h["referrer-policy"]) {
    findings.push({ severity: "low", name: "Referrer-Policy", message: m(lang, "Missing: consider 'strict-origin-when-cross-origin' or 'no-referrer'.", "Ausente: considera 'strict-origin-when-cross-origin' o 'no-referrer'.") })
  } else {
    findings.push({ severity: "ok", name: "Referrer-Policy", message: m(lang, `Present (${h["referrer-policy"]}).`, `Presente (${h["referrer-policy"]}).`) })
  }

  // Permissions-Policy
  if (!h["permissions-policy"]) {
    findings.push({ severity: "low", name: "Permissions-Policy", message: m(lang, "Missing: restrict powerful APIs (camera, microphone, geolocation) even if unused.", "Ausente: limita APIs potentes (cámara, micrófono, geoloc) aunque no las uses.") })
  }

  // Server / tech disclosure
  if (h["server"] && /\d/.test(h["server"])) {
    findings.push({ severity: "low", name: "Server", message: m(lang, `Reveals a version: '${h["server"]}'. Hide the version to reduce fingerprinting.`, `Revela versión: '${h["server"]}'. Oculta la versión para no facilitar fingerprinting.`) })
  }
  if (h["x-powered-by"]) {
    findings.push({ severity: "low", name: "X-Powered-By", message: m(lang, `Reveals technology: '${h["x-powered-by"]}'. Remove this header.`, `Revela tecnología: '${h["x-powered-by"]}'. Elimina esta cabecera.`) })
  }

  // Cookies
  const setCookie = h["set-cookie"]
  if (setCookie) {
    if (!/httponly/i.test(setCookie)) findings.push({ severity: "medium", name: "Set-Cookie", message: m(lang, "Cookie without HttpOnly: accessible from JS (theft via XSS).", "Cookie sin HttpOnly: accesible desde JS (robo vía XSS).") })
    if (!/secure/i.test(setCookie)) findings.push({ severity: "medium", name: "Set-Cookie", message: m(lang, "Cookie without Secure: may travel over HTTP.", "Cookie sin Secure: puede viajar por HTTP.") })
    if (!/samesite/i.test(setCookie)) findings.push({ severity: "low", name: "Set-Cookie", message: m(lang, "Cookie without SameSite: consider Lax or Strict (CSRF).", "Cookie sin SameSite: considera Lax o Strict (CSRF).") })
  }

  // CORS
  if (h["access-control-allow-origin"] === "*" && /true/i.test(h["access-control-allow-credentials"] ?? "")) {
    findings.push({ severity: "high", name: "Access-Control-Allow-Origin", message: m(lang, "ACAO '*' together with credentials:true is a serious CORS misconfiguration.", "ACAO '*' junto a credentials:true es una misconfiguración CORS grave.") })
  } else if (h["access-control-allow-origin"] === "*") {
    findings.push({ severity: "info", name: "Access-Control-Allow-Origin", message: m(lang, "ACAO '*': acceptable only for public data without credentials.", "ACAO '*': aceptable solo para datos públicos sin credenciales.") })
  }

  if (findings.length === 0) {
    findings.push({ severity: "info", name: "(headers)", message: m(lang, "No headers recognized. Paste the full response (Name: value per line).", "No se reconocieron cabeceras. Pega la respuesta completa (Name: value por línea).") })
  }
  return findings
}
