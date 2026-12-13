# Hacking Dorks v2.0.0 — Release Notes

**Date:** 2026-12-13

Hacking Dorks v2.0.0 is a major upgrade focused on **2026 security relevance**,
a **bilingual experience (English by default, Spanish on demand)**, and
**community-oriented features** — while keeping the familiar four-tab layout,
visual identity, and GitHub Pages hosting (fully client-side, no backend, no
paid services).

## Highlights

### 🌐 English by default, Spanish on demand
The whole interface — tabs, tools, analyzers, labs, mitigations and content — is
now bilingual. English is the default; a one-click toggle switches to Spanish
and your choice is remembered in your browser. The page's `lang` updates live.

### 🤖 2026 security content
- **OWASP Top 10 for LLM Applications 2026** — complete coverage.
- **Agentic AI** (goal hijacking, memory poisoning) and **MCP** (tool
  poisoning, rug-pull) security.
- **API Security** family (OWASP API Top 10): BOLA/IDOR, BFLA, Mass Assignment,
  Resource Consumption, Unsafe 3rd-party Consumption.
- **Passkeys/WebAuthn**, cloud metadata SSRF, Kubernetes/Docker, CI/CD supply
  chain, HTTP/2-3 smuggling, DOM clobbering.
- New dork groups: AI/LLM exposed services & secrets, and Edge/VPN panels
  (CISA KEV 2026).
- Every new category ships with a reproducible lab, mitigation and official
  references.

### 🧰 New analysis tools (all client-side)
CSP Evaluator · Security Headers Analyzer · Payload Mutator (WAF-bypass
variants).

### ⭐ Community features
- **Favorites** with permanent IDs, a favorites-only filter, and JSON
  export/import.
- **Search history** you can disable and clear.
- **Technology filter** and a **global search** across dorks, payloads and
  tools.
- **What's New** panel and auto-expiring **NEW/UPDATED** badges (global).

Favorites and history are **private to your browser**; novelties are global.

### ♿ Accessibility & 📲 PWA
Keyboard-navigable tabs, ARIA labels, reduced-motion support, deep-linkable
tabs, and installable offline support.

### ✅ Quality
Type-checked build, Vitest unit tests, ESLint, and a CI gate (type-check + lint
+ tests) before deploy.

## Upgrade notes
- No action required for users. The PWA cache is versioned (v2), so returning
  visitors receive the new build automatically (network-first).
- Deployment is unchanged (GitHub Pages, `basePath: /hacking-dorks`).

## Responsible use
For education, CTFs and **authorized** security testing only. All labs use
fictitious data in environments you own or are permitted to test. See
`SECURITY.md`.

## Verification
`pnpm typecheck` · `pnpm lint` · `pnpm test` (25 passing) · `pnpm build` — all
green; static export verified with the correct base path and offline assets.
