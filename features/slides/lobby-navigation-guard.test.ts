import { describe, expect, test } from "vitest"

import { getLobbyBlockReason } from "@/features/slides/lobby-navigation-guard"

describe("getLobbyBlockReason", () => {
  test("returns null when lobby is not visible", () => {
    expect(
      getLobbyBlockReason({
        isLobbyVisible: false,
        gamePhase: "lobby",
        formationState: "idle",
        playerCount: 0,
        assignedCount: 0,
      }),
    ).toBeNull()
  })

  test("returns null when game phase is not lobby", () => {
    expect(
      getLobbyBlockReason({
        isLobbyVisible: true,
        gamePhase: "store",
        formationState: "idle",
        playerCount: 1,
        assignedCount: 0,
      }),
    ).toBeNull()
  })

  test("blocks with no-players when idle and nobody joined", () => {
    const reason = getLobbyBlockReason({
      isLobbyVisible: true,
      gamePhase: "lobby",
      formationState: "idle",
      playerCount: 0,
      assignedCount: 0,
    })
    expect(reason?.kind).toBe("no-players")
    expect(reason?.message).toMatch(/waiting for players/i)
  })

  test("blocks with no-teams when idle and players are waiting", () => {
    const reason = getLobbyBlockReason({
      isLobbyVisible: true,
      gamePhase: "lobby",
      formationState: "idle",
      playerCount: 1,
      assignedCount: 0,
    })
    expect(reason?.kind).toBe("no-teams")
    expect(reason?.message).toMatch(/divide into teams/i)
  })

  test("blocks with no-assigned when teams exist but nobody joined a team", () => {
    for (const formationState of ["setup", "open"] as const) {
      const reason = getLobbyBlockReason({
        isLobbyVisible: true,
        gamePhase: "lobby",
        formationState,
        playerCount: 4,
        assignedCount: 0,
      })
      expect(reason?.kind).toBe("no-assigned")
      expect(reason?.message).toMatch(/join teams/i)
    }
  })

  test("returns null once at least one player is assigned", () => {
    expect(
      getLobbyBlockReason({
        isLobbyVisible: true,
        gamePhase: "lobby",
        formationState: "open",
        playerCount: 4,
        assignedCount: 1,
      }),
    ).toBeNull()
  })
})
