import { describe, expect, test } from "vitest"

import { getLobbyBlockReason } from "@/features/slides/lobby-navigation-guard"

describe("getLobbyBlockReason", () => {
  test("returns null when lobby is not visible", () => {
    expect(
      getLobbyBlockReason({
        isLobbyVisible: false,
        playerCount: 0,
      }),
    ).toBeNull()
  })

  test("blocks with no-players when nobody joined", () => {
    const reason = getLobbyBlockReason({
      isLobbyVisible: true,
      playerCount: 0,
    })
    expect(reason?.kind).toBe("no-players")
    expect(reason?.message).toMatch(/waiting for players/i)
  })

  test("includes the join code hint when a code is provided", () => {
    const reason = getLobbyBlockReason({
      isLobbyVisible: true,
      playerCount: 0,
      joinCode: "ABCD",
    })
    expect(reason?.kind).toBe("no-players")
    expect(reason?.message).toMatch(/ABCD/)
  })

  test("returns null once at least one player joined", () => {
    expect(
      getLobbyBlockReason({
        isLobbyVisible: true,
        playerCount: 4,
      }),
    ).toBeNull()
  })

  test("returns null with a code when players are present", () => {
    expect(
      getLobbyBlockReason({
        isLobbyVisible: true,
        playerCount: 1,
        joinCode: "ABCD",
      }),
    ).toBeNull()
  })
})
