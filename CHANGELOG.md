# Changelog

All notable changes to Hacking Dorks are documented here.
The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [2.0.0] — 2026-12-13

A major release: full English/Spanish internationalization, modern 2026
security content (AI/LLM, Agentic AI, MCP, API Security, Passkeys, cloud,
supply chain), community features (favorites, history, global search), new
in-browser analysis tools, PWA/offline support, accessibility, and a
type-checked, tested, CI-gated build. The four-tab layout, visual identity and
GitHub Pages compatibility are unchanged.

### Added
- **Internationalization (EN/ES)** — English by default with a one-click
  Spanish toggle in the header; the choice is remembered per browser and the
  document `lang` attribute updates dynamically. The entire interface, tools,
  analyzers and content are bilingual.
- **AI / LLM security** — the complete OWASP Top 10 for LLM Applications 2026
  (prompt injection, sensitive-info disclosure, supply chain, data & model
  poisoning, insecure output, system-prompt leakage, vector/embedding
  weaknesses, misinformation, unbounded consumption), plus Agentic AI (goal
  hijacking, memory poisoning) and MCP (tool poisoning, rug-pull) categories.
- **API Security family** (OWASP API Top 10) — BOLA/IDOR, BFLA, Mass
  Assignment, Unrestricted Resource Consumption, Unsafe Consumption of 3rd-party
  APIs — each with a reproducible lab, mitigation and official references.
- **Modern web & auth** — Passkeys/WebAuthn, cloud metadata SSRF, Kubernetes/
  Docker, CI/CD supply chain, HTTP/2-3 request smuggling, DOM clobbering, modern
  OAuth.
- **New dork groups** — AI/LLM exposed services, AI/LLM keys & secrets, and
  Edge/VPN exposed panels (CISA KEV 2026).
- **In-browser analysis tools** — CSP Evaluator, Security Headers Analyzer and
  Payload Mutator (WAF-bypass variants). 100% client-side.
- **Favorites** — star any dork or payload with permanent, order-independent
  identifiers; filter to favorites only; JSON export/import (backup/restore).
  Private to the browser.
- **Search history** — recent searches per context, which can be disabled and
  cleared. Private to the browser.
- **Technology filter** and **global search** across dorks, payloads and tools.
- **What's New** panel plus **NEW/UPDATED badges** with automatic validity
  (TTL) and a global "content updated" indicator — the same for all visitors.
- **Authorization gate** — a first-visit educational/authorized-use disclaimer,
  acknowledged per browser.
- **PWA** — installable, offline-capable via a network-first service worker.
- **Accessibility** — keyboard-navigable tabs (`role="tab"`, arrow keys),
  `aria-label`s on icon buttons, and `prefers-reduced-motion` support.
- **Deep links** — the active tab is reflected in the URL hash and restored on
  load (and on back/forward).
- **Quality** — Vitest unit tests for the pure `lib/` helpers, a `typecheck`
  script, and a CI gate that runs type-check + lint + tests before deploy.
- `SECURITY.md` (responsible-use policy) and `CHANGELOG.md`.

### Changed
- Educational content now ships per category with a reproducible lab,
  mitigation and official references.
- `typescript.ignoreBuildErrors` is now `false` — type errors fail the build.
- ESLint migrated to the flat config (`eslint-config-next` 16); `pnpm lint`
  passes with zero errors.
- PWA service-worker cache bumped (v2) so returning visitors pick up the new
  version cleanly; app metadata/manifest default to English.
- README updated with the new features, i18n/accessibility notes and quality
  checks.

### Security / Privacy
- No backend, no analytics, no third-party tracking; everything runs in the
  browser.
- Favorites, search history, language and the authorization acknowledgement are
  stored only in `localStorage` (per browser) and are never transmitted.
- Favorites export contains only opaque, content-derived identifiers — no
  personal data.
- CVE/KEV content is detection- and mitigation-oriented; all labs use fictitious
  data in environments you own or are authorized to test.

## [1.0.0]

- Initial release: Google Dorks generator, attack-payload library, client-side
  tools (encoder/decoder, auto-decode, transformation chain, reverse-shell
  generator, hash identifier/cracker, JWT editor, subdomain wordlist) and the
  XSS Exploit Toolkit, across a four-tab interface deployed to GitHub Pages.

[2.0.0]: https://github.com/xFraylin/hacking-dorks/releases/tag/v2.0.0
[1.0.0]: https://github.com/xFraylin/hacking-dorks/releases/tag/v1.0.0
