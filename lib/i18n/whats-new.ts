import type { LocalizedString } from "./types"

export interface WhatsNewEntry {
  date: string
  title: LocalizedString
  description: LocalizedString
}

// Global changelog (same for every visitor). Newest first.
export const WHATS_NEW: WhatsNewEntry[] = [
  {
    date: "2026-12-12",
    title: { en: "English default + Spanish toggle", es: "Inglés por defecto + cambio a español" },
    description: {
      en: "The interface is now English by default with a one-click Spanish toggle; your choice is remembered in this browser.",
      es: "La interfaz ahora es inglés por defecto con un cambio a español en un clic; tu elección se recuerda en este navegador.",
    },
  },
  {
    date: "2026-12-12",
    title: { en: "Favorites, history & tech filter", es: "Favoritos, historial y filtro por tecnología" },
    description: {
      en: "Star any dork or payload (private to your browser), reuse recent searches (which you can disable/clear), and filter by technology.",
      es: "Marca con ★ cualquier dork o payload (privado de tu navegador), reutiliza búsquedas recientes (que puedes desactivar/borrar) y filtra por tecnología.",
    },
  },
  {
    date: "2026-12-12",
    title: { en: "Global search", es: "Buscador global" },
    description: {
      en: "Search across dorks, payloads and tools from one box and jump straight to the result.",
      es: "Busca en dorks, payloads y herramientas desde una sola caja y salta directo al resultado.",
    },
  },
  {
    date: "2026-12-12",
    title: { en: "AI security: full OWASP LLM Top 10 + Agents + MCP", es: "Seguridad IA: OWASP LLM Top 10 completo + Agentes + MCP" },
    description: {
      en: "Complete OWASP Top 10 for LLM Applications 2026, agentic-AI and MCP categories, each with a reproducible lab and mitigation.",
      es: "OWASP Top 10 for LLM Applications 2026 completo, categorías de IA agéntica y MCP, cada una con lab reproducible y mitigación.",
    },
  },
  {
    date: "2026-12-12",
    title: { en: "API Security (OWASP API Top 10)", es: "API Security (OWASP API Top 10)" },
    description: {
      en: "New BOLA/IDOR, BFLA, Mass Assignment, Resource Consumption and Unsafe API Consumption categories.",
      es: "Nuevas categorías BOLA/IDOR, BFLA, Mass Assignment, Consumo de Recursos y Consumo Inseguro de APIs.",
    },
  },
  {
    date: "2026-12-12",
    title: { en: "Modern web, Passkeys & new tools", es: "Web moderna, Passkeys y nuevas herramientas" },
    description: {
      en: "Passkeys/WebAuthn, cloud/K8s, supply-chain, HTTP/2-3 smuggling, DOM clobbering, plus CSP Evaluator, Security Headers Analyzer and Payload Mutator. Installable/offline (PWA).",
      es: "Passkeys/WebAuthn, cloud/K8s, supply-chain, HTTP/2-3 smuggling, DOM clobbering, más CSP Evaluator, Security Headers Analyzer y Payload Mutator. Instalable/offline (PWA).",
    },
  },
]
