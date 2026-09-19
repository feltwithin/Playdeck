import { describe, expect, it } from "vitest"

import {
  isAwaitingJazzIdentity,
  isMissingJazzUid,
} from "@/features/live/use-decks"

describe("isAwaitingJazzIdentity", () => {
  it("is loading when Jazz is configured but uid or db is missing", () => {
    expect(isAwaitingJazzIdentity(true, null, {})).toBe(true)
    expect(isAwaitingJazzIdentity(true, undefined, {})).toBe(true)
    expect(isAwaitingJazzIdentity(true, "uid-1", null)).toBe(true)
  })

  it("is ready when identity and db are present, or Jazz is off", () => {
    expect(isAwaitingJazzIdentity(true, "uid-1", {})).toBe(false)
    expect(isAwaitingJazzIdentity(false, null, null)).toBe(false)
  })
})

describe("isMissingJazzUid", () => {
  it("is true when Jazz is on but uid vanished (must not skeleton forever)", () => {
    expect(isMissingJazzUid(true, null)).toBe(true)
    expect(isMissingJazzUid(true, undefined)).toBe(true)
    expect(isMissingJazzUid(true, "")).toBe(true)
  })

  it("is false when uid is present or Jazz is off", () => {
    expect(isMissingJazzUid(true, "uid-1")).toBe(false)
    expect(isMissingJazzUid(false, null)).toBe(false)
  })
})
