import { describe, expect, test } from "vitest"

import { generateJoinCode, normalizeJoinCode } from "@/features/live/join-codes"

describe("join code format", () => {
  test("generateJoinCode returns 6 digits", () => {
    for (let i = 0; i < 20; i++) {
      expect(generateJoinCode()).toMatch(/^\d{6}$/)
    }
  })

  test("normalizeJoinCode accepts spaced digits", () => {
    expect(normalizeJoinCode(" 482917 ")).toBe("482917")
  })

  test("normalizeJoinCode accepts letters, uppercased", () => {
    expect(normalizeJoinCode("abc123")).toBe("ABC123")
  })

  test("normalizeJoinCode rejects wrong length", () => {
    expect(normalizeJoinCode("12345")).toBeNull()
    expect(normalizeJoinCode("1234567")).toBeNull()
  })
})
