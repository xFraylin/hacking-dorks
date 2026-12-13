// Client-side HTTP response-headers security analyzer. No network calls.
// Paste raw response headers; get a posture report.

export type HeaderSeverity = "high" | "medium" | "low" | "ok" | "info"

export interface HeaderFinding {
  severity: HeaderSeverity
  name: string
  message: string
}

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

export function analyzeSecurityHeaders(raw: string): HeaderFinding[] {
  const findings: HeaderFinding[] = []
  if (!raw.trim()) return findings
  const h = parseHeaders(raw)

  // Strict-Transport-Security
  if (!h["strict-transport-security"]) {
    findings.push({ severity: "high", name: "Strict-Transport-Security", message: "Ausente: sin HSTS el navegador puede caer a HTTP (SSL stripping)." })
  } else {
    const hsts = h["strict-transport-security"]
    const maxAge = /max-age=(\d+)/i.exec(hsts)
    if (!maxAge || Number(maxAge[1]) < 15552000) {
      findings.push({ severity: "medium", name: "Strict-Transport-Security", message: "max-age bajo: recomendado >= 15552000 (180 días). Considera includeSubDomains y preload." })
    } else {
      findings.push({ severity: "ok", name: "Strict-Transport-Security", message: "Presente con max-age adecuado." })
    }
  }

  // Content-Security-Policy
  if (!h["content-security-policy"]) {
    findings.push({ severity: "high", name: "Content-Security-Policy", message: "Ausente: sin CSP no hay defensa en profundidad contra XSS. Analízala en el evaluador CSP." })
  } else {
    findings.push({ severity: "ok", name: "Content-Security-Policy", message: "Presente. Evalúa su contenido en el 'CSP Evaluator' de arriba." })
  }

  // X-Content-Type-Options
  if ((h["x-content-type-options"] ?? "").toLowerCase() !== "nosniff") {
    findings.push({ severity: "medium", name: "X-Content-Type-Options", message: "Debería ser 'nosniff' para evitar MIME sniffing." })
  } else {
    findings.push({ severity: "ok", name: "X-Content-Type-Options", message: "nosniff presente." })
  }

  // Frame protection
  if (!h["x-frame-options"] && !/frame-ancestors/i.test(h["content-security-policy"] ?? "")) {
    findings.push({ severity: "medium", name: "X-Frame-Options / frame-ancestors", message: "Sin protección anti-clickjacking (ni X-Frame-Options ni CSP frame-ancestors)." })
  } else {
    findings.push({ severity: "ok", name: "X-Frame-Options / frame-ancestors", message: "Protección anti-clickjacking presente." })
  }

  // Referrer-Policy
  if (!h["referrer-policy"]) {
    findings.push({ severity: "low", name: "Referrer-Policy", message: "Ausente: considera 'strict-origin-when-cross-origin' o 'no-referrer'." })
  } else {
    findings.push({ severity: "ok", name: "Referrer-Policy", message: `Presente (${h["referrer-policy"]}).` })
  }

  // Permissions-Policy
  if (!h["permissions-policy"]) {
    findings.push({ severity: "low", name: "Permissions-Policy", message: "Ausente: limita APIs potentes (cámara, micrófono, geoloc) aunque no las uses." })
  }

  // Server / tech disclosure
  if (h["server"] && /\d/.test(h["server"])) {
    findings.push({ severity: "low", name: "Server", message: `Revela versión: '${h["server"]}'. Oculta la versión para no facilitar fingerprinting.` })
  }
  if (h["x-powered-by"]) {
    findings.push({ severity: "low", name: "X-Powered-By", message: `Revela tecnología: '${h["x-powered-by"]}'. Elimina esta cabecera.` })
  }

  // Cookies
  const setCookie = h["set-cookie"]
  if (setCookie) {
    if (!/httponly/i.test(setCookie)) findings.push({ severity: "medium", name: "Set-Cookie", message: "Cookie sin HttpOnly: accesible desde JS (robo vía XSS)." })
    if (!/secure/i.test(setCookie)) findings.push({ severity: "medium", name: "Set-Cookie", message: "Cookie sin Secure: puede viajar por HTTP." })
    if (!/samesite/i.test(setCookie)) findings.push({ severity: "low", name: "Set-Cookie", message: "Cookie sin SameSite: considera Lax o Strict (CSRF)." })
  }

  // CORS
  if (h["access-control-allow-origin"] === "*" && /true/i.test(h["access-control-allow-credentials"] ?? "")) {
    findings.push({ severity: "high", name: "Access-Control-Allow-Origin", message: "ACAO '*' junto a credentials:true es una misconfiguración CORS grave." })
  } else if (h["access-control-allow-origin"] === "*") {
    findings.push({ severity: "info", name: "Access-Control-Allow-Origin", message: "ACAO '*': aceptable solo para datos públicos sin credenciales." })
  }

  if (findings.length === 0) {
    findings.push({ severity: "info", name: "(headers)", message: "No se reconocieron cabeceras. Pega la respuesta completa (Name: value por línea)." })
  }
  return findings
}
