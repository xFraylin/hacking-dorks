import { describe, it, expect } from "vitest"
import { loc, isNew, isUpdated, NEW_TTL_DAYS } from "../i18n/types"
import { favKey } from "../../hooks/use-favorites"

function daysAgo(n: number): string {
  return new Date(Date.now() - n * 86_400_000).toISOString().slice(0, 10)
}

describe("i18n loc()", () => {
  it("returns plain strings unchanged (backward compatible)", () => {
    expect(loc("hola", "en")).toBe("hola")
    expect(loc("hola", "es")).toBe("hola")
  })
  it("picks the requested language from a localized object", () => {
    const v = { en: "Hello", es: "Hola" }
    expect(loc(v, "en")).toBe("Hello")
    expect(loc(v, "es")).toBe("Hola")
  })
  it("falls back to English when a language is missing", () => {
    expect(loc({ en: "Only EN" }, "es")).toBe("Only EN")
  })
  it("handles undefined", () => {
    expect(loc(undefined, "en")).toBe("")
  })
})

describe("NEW / UPDATED validity (TTL)", () => {
  it("marks recent content as new", () => {
    expect(isNew(daysAgo(1))).toBe(true)
  })
  it("expires the NEW badge after the TTL", () => {
    expect(isNew(daysAgo(NEW_TTL_DAYS + 5))).toBe(false)
  })
  it("does not show UPDATED while still brand new", () => {
    expect(isUpdated(daysAgo(1), daysAgo(1))).toBe(false)
  })
  it("shows UPDATED for recently updated, older content", () => {
    expect(isUpdated(daysAgo(2), daysAgo(400))).toBe(true)
  })
})

describe("favKey (permanent identifiers)", () => {
  it("is deterministic for the same inputs", () => {
    expect(favKey("pl", "sqli", "payload-a")).toBe(favKey("pl", "sqli", "payload-a"))
  })
  it("differs by scope, category and item text", () => {
    expect(favKey("pl", "sqli", "x")).not.toBe(favKey("dk", "sqli", "x"))
    expect(favKey("pl", "sqli", "x")).not.toBe(favKey("pl", "xss", "x"))
    expect(favKey("pl", "sqli", "x")).not.toBe(favKey("pl", "sqli", "y"))
  })
  it("does not depend on array position", () => {
    // Same item text always maps to the same key regardless of order.
    const first = favKey("dk", "recon", "intitle:test")
    const again = favKey("dk", "recon", "intitle:test")
    expect(first).toBe(again)
  })
})
