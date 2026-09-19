import { describe, expect, test } from "vitest"

import { PersistedWriteRejectedError } from "jazz-tools"

import {
  isTransportError,
  toErrorMessage,
} from "@/features/live/live-session-mutations"

describe("isTransportError", () => {
  test("detects raw DOM Event", () => {
    expect(isTransportError(new Event("error"))).toBe(true)
  })

  test("detects Error wrapping [object Event]", () => {
    expect(isTransportError(new Error("[object Event]"))).toBe(true)
    expect(isTransportError(new Error("[object ErrorEvent]"))).toBe(true)
  })

  test("rejects normal errors and values", () => {
    expect(isTransportError(new Error("Session not found."))).toBe(false)
    expect(isTransportError("boom")).toBe(false)
    expect(isTransportError(null)).toBe(false)
  })
})

describe("toErrorMessage", () => {
  test("returns normal Error messages verbatim", () => {
    expect(toErrorMessage(new Error("Session not found."))).toBe(
      "Session not found.",
    )
  })

  test("returns string rejections verbatim", () => {
    expect(
      toErrorMessage("Query: unknown column liveSessions.deckId"),
    ).toBe("Query: unknown column liveSessions.deckId")
  })

  test("maps an Error wrapping a DOM Event to null", () => {
    // Browsers surface transport failures as `new Error(event)` whose message
    // stringifies to "[object Event]" — never show that in a toast.
    expect(toErrorMessage(new Error("[object Event]"))).toBeNull()
    expect(toErrorMessage(new Error("[object ErrorEvent]"))).toBeNull()
  })

  test("maps a raw DOM Event rejection to null", () => {
    expect(toErrorMessage(new Event("error"))).toBeNull()
  })

  test("maps empty/blank messages to null", () => {
    expect(toErrorMessage(new Error("   "))).toBeNull()
    expect(toErrorMessage("")).toBeNull()
    expect(toErrorMessage(undefined)).toBeNull()
    expect(toErrorMessage(null)).toBeNull()
    expect(toErrorMessage(42)).toBeNull()
  })

  test("reads message from cross-realm error-likes", () => {
    const crossRealm = Object.create(null) as { message: string }
    crossRealm.message = "Something broke."
    expect(toErrorMessage(crossRealm)).toBe("Something broke.")
  })

  test("does not mistake PersistedWriteRejectedError for display text", () => {
    // Authority rejections carry ACL noise; callers map them to a contextual
    // fallback instead. The raw message must stay out of toasts.
    const e = new PersistedWriteRejectedError(
      "tx" as never,
      "code",
      "reason",
    )
    expect(toErrorMessage(e)).toBeNull()
  })
})
