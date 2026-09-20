import { describe, expect, test } from "vitest"
import { ConvexError } from "convex/values"

import { toErrorMessage } from "@/features/live/live-session-mutations"

describe("toErrorMessage", () => {
  test("returns ConvexError string payloads verbatim", () => {
    expect(toErrorMessage(new ConvexError("Session not found."))).toBe(
      "Session not found."
    )
  })

  test("returns normal Error messages verbatim", () => {
    expect(toErrorMessage(new Error("Session not found."))).toBe(
      "Session not found."
    )
  })

  test("returns string rejections verbatim", () => {
    expect(toErrorMessage("Query: unknown column liveSessions.deckId")).toBe(
      "Query: unknown column liveSessions.deckId"
    )
  })

  test("maps stringified DOM Events to null", () => {
    expect(toErrorMessage(new Error("[object Event]"))).toBeNull()
    expect(toErrorMessage(new Error("[object ErrorEvent]"))).toBeNull()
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

  test("maps object-shaped ConvexError payloads to null", () => {
    expect(toErrorMessage(new ConvexError({ code: "no" }))).toBeNull()
  })
})
