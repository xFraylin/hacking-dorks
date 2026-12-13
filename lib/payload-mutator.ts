// Client-side payload mutator for WAF-bypass research. No network calls.
// Generates encoding/obfuscation variants of a given payload for authorized testing.

import {
  urlEncode,
  doubleUrlEncode,
  base64Encode,
  htmlEncode,
  hexEncode,
  unicodeEscape,
} from "./codec-utils"

export interface Mutation {
  name: string
  value: string
}

function toggleCase(s: string): string {
  let out = ""
  let upper = false
  for (const ch of s) {
    if (/[a-z]/i.test(ch)) {
      out += upper ? ch.toUpperCase() : ch.toLowerCase()
      upper = !upper
    } else {
      out += ch
    }
  }
  return out
}

/** Insert SQL inline comments between word characters to split keywords. */
function sqlCommentObfuscate(s: string): string {
  return s.replace(/\b(select|union|from|where|and|or|order|by|insert|update|delete)\b/gi, (m) =>
    m.split("").join("/**/").replace(/\/\*\*\//g, "/**/"),
  ).replace(/ /g, "/**/")
}

function spaceAlternatives(s: string): string {
  // Replace spaces with a tab-like URL encoding sometimes allowed by parsers.
  return s.replace(/ /g, "%09")
}

export function mutatePayload(input: string, lang: "en" | "es" = "en"): Mutation[] {
  if (!input) return []
  const es = lang === "es"
  const out: Mutation[] = []
  const push = (name: string, fn: () => string) => {
    try {
      const v = fn()
      if (v && v !== input) out.push({ name, value: v })
    } catch {
      /* skip mutations that cannot apply */
    }
  }

  push("URL encode", () => urlEncode(input))
  push(es ? "Doble URL encode" : "Double URL encode", () => doubleUrlEncode(input))
  push(es ? "Full URL encode (cada char)" : "Full URL encode (each char)", () =>
    input.split("").map((c) => "%" + c.charCodeAt(0).toString(16).padStart(2, "0")).join(""),
  )
  push("HTML entities", () => htmlEncode(input))
  push("HTML entities (decimal)", () =>
    input.split("").map((c) => "&#" + c.charCodeAt(0) + ";").join(""),
  )
  push("Hex (\\xNN)", () => hexEncode(input))
  push("Unicode escape (\\uNNNN)", () => unicodeEscape(input))
  push("Base64", () => base64Encode(input))
  push("Case toggle (aBcD)", () => toggleCase(input))
  push(es ? "MAYÚSCULAS" : "UPPERCASE", () => input.toUpperCase())
  push(es ? "minúsculas" : "lowercase", () => input.toLowerCase())
  push("SQL /**/ comments", () => sqlCommentObfuscate(input))
  push(es ? "Espacios -> %09 (tab)" : "Spaces -> %09 (tab)", () => spaceAlternatives(input))
  push(es ? "Espacios -> +" : "Spaces -> +", () => input.replace(/ /g, "+"))
  push(es ? "Concatenación (char-by-char)" : "Concatenation (char-by-char)", () =>
    input.split("").map((c) => "'" + c + "'").join("+"),
  )

  return out
}
