import { describe, expect, it } from "vitest"

import { fullNameError, isPlainAscii, normalizeFullName } from "./fullName"

describe("fullName", () => {
  it("accepts Vietnamese names with diacritics", () => {
    expect(fullNameError(normalizeFullName("  Nguyễn  Văn An "))).toBeNull()
  })
  it("normalizes decomposed input to NFC", () => {
    const decomposed = "Nguyễn Văn An"
    expect(normalizeFullName(decomposed)).toBe("Nguyễn Văn An")
  })
  it("rejects single words, digits and empties", () => {
    expect(fullNameError("An")).not.toBeNull()
    expect(fullNameError("An 2")).not.toBeNull()
    expect(fullNameError("")).not.toBeNull()
  })
  it("detects plain ASCII", () => {
    expect(isPlainAscii("Nguyen Van An")).toBe(true)
    expect(isPlainAscii("Nguyễn Văn An")).toBe(false)
  })
})
