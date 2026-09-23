import { GameHostClient } from "@/features/game/components/game-host-client"

type RouteProps = {
  params: Promise<{ deckId: string }>
}

export const metadata = {
  title: "Game — PlayDeck",
}

export default async function GameHostPage({ params }: RouteProps) {
  const { deckId } = await params
  return <GameHostClient deckId={deckId} />
}
