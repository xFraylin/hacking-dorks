import { describe, it, expect } from "vitest"
import { parseCsp, evaluateCsp } from "../csp-evaluator"
import { parseHeaders, analyzeSecurityHeaders } from "../header-analyzer"
import { mutatePayload } from "../payload-mutator"

describe("csp-evaluator", () => {
  it("parses directives into token lists", () => {
    const p = parseCsp("default-src 'self'; script-src 'self' https://cdn.example.com")
    expect(p["default-src"]).toEqual(["'self'"])
    expect(p["script-src"]).toContain("https://cdn.example.com")
  })

  it("flags an unsafe-inline script-src", () => {
    const findings = evaluateCsp("script-src 'unsafe-inline'")
    expect(Array.isArray(findings)).toBe(true)
    expect(findings.length).toBeGreaterThan(0)
    expect(findings.every((f) => typeof f.severity === "string" && typeof f.message === "string")).toBe(true)
  })
})

describe("header-analyzer", () => {
  it("parses raw headers", () => {
    const h = parseHeaders("Content-Type: text/html\nX-Frame-Options: DENY")
    expect(h["content-type"]).toBe("text/html")
    expect(h["x-frame-options"]).toBe("DENY")
  })

  it("returns nothing for empty input", () => {
    expect(analyzeSecurityHeaders("")).toEqual([])
  })

  it("flags missing security headers on a bare response", () => {
    const findings = analyzeSecurityHeaders("HTTP/1.1 200 OK\nContent-Type: text/html")
    expect(findings.length).toBeGreaterThan(0)
    expect(findings.some((f) => f.name === "Strict-Transport-Security" && f.severity === "high")).toBe(true)
    expect(findings.some((f) => f.name === "Content-Security-Policy")).toBe(true)
  })
})

describe("payload-mutator", () => {
  it("returns nothing for empty input", () => {
    expect(mutatePayload("")).toEqual([])
  })

  it("produces distinct named variants", () => {
    const muts = mutatePayload("<script>alert(1)</script>")
    expect(muts.length).toBeGreaterThan(3)
    expect(muts.every((m) => m.value !== "<script>alert(1)</script>")).toBe(true)
    expect(muts.some((m) => /base64/i.test(m.name))).toBe(true)
  })
})
