import { describe, expect, test } from "vitest"

import { liveFollowerPresenceAction } from "@/features/slides/live-follower-presence"

const base = {
  loading: false,
  uid: "u1",
  isCurrentlyIn: false,
  seenPresent: false,
  joinInFlight: false,
  kicked: false,
  displayName: "henno",
}

describe("liveFollowerPresenceAction", () => {
  test("joins when never seen and named", () => {
    expect(liveFollowerPresenceAction(base)).toBe("join")
  })

  test("does not auto-rejoin after a kick", () => {
    expect(liveFollowerPresenceAction({ ...base, kicked: true })).toBe("noop")
  })

  test("marks kicked on present → absent", () => {
    expect(
      liveFollowerPresenceAction({ ...base, seenPresent: true }),
    ).toBe("mark-kicked")
  })

  test("clears kick once the player is present again", () => {
    expect(
      liveFollowerPresenceAction({
        ...base,
        isCurrentlyIn: true,
        kicked: true,
      }),
    ).toBe("mark-present")
  })
})
