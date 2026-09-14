import type { GamePhase, TeamFormationState } from "@/features/firestore/types"

export type LobbyBlockKind = "no-players" | "no-teams" | "no-assigned"

export type LobbyBlockReason = {
  kind: LobbyBlockKind
  message: string
}

export function getLobbyBlockReason(args: {
  isLobbyVisible: boolean
  gamePhase: GamePhase | undefined | null
  formationState: TeamFormationState | undefined | null
  playerCount: number
  assignedCount: number
  joinCode?: string | null
}): LobbyBlockReason | null {
  const {
    isLobbyVisible,
    gamePhase,
    formationState,
    playerCount,
    assignedCount,
    joinCode,
  } = args

  if (!isLobbyVisible) return null
  if ((gamePhase ?? "lobby") !== "lobby") return null

  const formation = formationState ?? "idle"

  if (formation === "idle") {
    if (playerCount <= 0) {
      const codeHint = joinCode ? ` Share code ${joinCode}.` : ""
      return {
        kind: "no-players",
        message: `Can't proceed yet — waiting for players to join.${codeHint}`,
      }
    }
    return {
      kind: "no-teams",
      message:
        "Can't proceed yet — Divide into Teams first so players have a team to join.",
    }
  }

  if (assignedCount <= 0) {
    return {
      kind: "no-assigned",
      message: `Can't proceed yet — waiting for players to join teams (0/${playerCount} assigned).`,
    }
  }

  return null
}
