import { PresentDeckClient } from "@/features/decks/components/present-deck-client"

type RouteProps = {
  params: Promise<{ deckId: string }>
  searchParams: Promise<{ slide?: string; role?: string; channel?: string }>
}

export const metadata = {
  title: "Present — PlayDeck",
}

export default async function PresentDeckPage({
  params,
  searchParams,
}: RouteProps) {
  const { deckId } = await params
  const { slide: slideParam, role: roleParam, channel } = await searchParams

  let initialSlideIndex = 0
  if (slideParam != null && slideParam !== "") {
    const n = Number.parseInt(slideParam, 10)
    if (Number.isFinite(n) && n >= 1) {
      initialSlideIndex = n - 1
    }
  }

  const role =
    roleParam === "audience" || roleParam === "presenter" ? roleParam : "full"

  return (
    <PresentDeckClient
      deckId={deckId}
      initialSlideIndex={initialSlideIndex}
      role={role}
      channel={channel}
    />
  )
}
