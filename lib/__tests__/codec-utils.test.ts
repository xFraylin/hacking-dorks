import { describe, it, expect } from "vitest"
import {
  urlEncode, urlDecode, doubleUrlEncode,
  base64Encode, base64Decode,
  htmlEncode, htmlDecode,
  hexEncode, hexDecode,
  unicodeEscape, unicodeUnescape,
  jsHexEscape, jsHexUnescape,
} from "../codec-utils"

describe("codec-utils roundtrips", () => {
  const samples = ["hello world", "<script>alert(1)</script>", "a&b=c d/e?f#g", "Ünïcødé ✓ 日本語"]

  it("url encode/decode", () => {
    for (const s of samples) expect(urlDecode(urlEncode(s))).toBe(s)
  })

  it("double url encode decodes in two passes", () => {
    const s = "a b&c"
    expect(urlDecode(urlDecode(doubleUrlEncode(s)))).toBe(s)
  })

  it("base64 encode/decode", () => {
    for (const s of samples) expect(base64Decode(base64Encode(s))).toBe(s)
  })

  it("html encode/decode", () => {
    expect(htmlEncode("<a>&\"'")).not.toContain("<a>")
    expect(htmlDecode(htmlEncode("<a>&\"'"))).toBe("<a>&\"'")
  })

  it("hex encode/decode", () => {
    for (const s of samples) expect(hexDecode(hexEncode(s))).toBe(s)
  })

  it("unicode escape/unescape", () => {
    for (const s of samples) expect(unicodeUnescape(unicodeEscape(s))).toBe(s)
  })

  it("js hex escape/unescape", () => {
    for (const s of samples) expect(jsHexUnescape(jsHexEscape(s))).toBe(s)
  })
})
