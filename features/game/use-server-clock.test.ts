import { describe, expect, it } from "vitest"

import { estimateClockOffset, secondsUntil } from "./use-server-clock"

describe("estimateClockOffset", () => {
  it("uses the round-trip midpoint", () => {
    // Client is 5s behind the server; 100ms round trip.
    expect(
      estimateClockOffset([{ sentAt: 1000, serverNow: 6050, receivedAt: 1100 }])
    ).toBe(5000)
  })

  it("prefers the sample with the shortest round trip", () => {
    expect(
      estimateClockOffset([
        { sentAt: 0, serverNow: 900, receivedAt: 1000 }, // slow: 1s trip
        { sentAt: 2000, serverNow: 2020, receivedAt: 2040 }, // fast
      ])
    ).toBe(0)
  })

  it("ignores impossible samples and handles none", () => {
    expect(estimateClockOffset([])).toBeNull()
    expect(
      estimateClockOffset([{ sentAt: 10, serverNow: 5, receivedAt: 0 }])
    ).toBeNull()
  })
})

describe("secondsUntil", () => {
  it("rounds up and never goes negative", () => {
    expect(secondsUntil(10_000, 7_001)).toBe(3)
    expect(secondsUntil(10_000, 7_000)).toBe(3)
    expect(secondsUntil(10_000, 9_999)).toBe(1)
    expect(secondsUntil(10_000, 12_000)).toBe(0)
  })
})
