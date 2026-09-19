export type LobbyBlockKind = "no-players"

export type LobbyBlockReason = {
  kind: LobbyBlockKind
  message: string
}

export function getLobbyBlockReason(args: {
  isLobbyVisible: boolean
  playerCount: number
  joinCode?: string | null
}): LobbyBlockReason | null {
  const { isLobbyVisible, playerCount, joinCode } = args

  if (!isLobbyVisible) return null

  if (playerCount <= 0) {
    const codeHint = joinCode ? ` Share code ${joinCode}.` : ""
    return {
      kind: "no-players",
      message: `Can't proceed yet — waiting for players to join.${codeHint}`,
    }
  }

  return null
}
