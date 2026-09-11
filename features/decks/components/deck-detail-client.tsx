"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"

import { deckSlidesToViews } from "@/features/decks/deck-map"
import { DeckMarkdownWorkspace } from "@/features/decks/components/deck-markdown-workspace"
import { useAuthUser } from "@/features/firestore/auth-provider"
import { useDeck } from "@/features/firestore/use-decks"

function RedirectToDecks() {
  const router = useRouter()
  useEffect(() => {
    router.replace("/presenter/decks")
  }, [router])
  return (
    <div className="flex min-h-svh items-center justify-center text-sm text-muted-foreground">
      Redirecting…
    </div>
  )
}

export function DeckDetailClient({ deckId }: { deckId: string }) {
  const { user } = useAuthUser()
  const deckState = useDeck(user?.uid, deckId)

  if (deckState.loading) {
    return (
      <div className="flex min-h-svh items-center justify-center text-sm text-muted-foreground">
        Loading…
      </div>
    )
  }

  const deck = deckState.data
  if (!deck) {
    return <RedirectToDecks />
  }

  const slides = deckSlidesToViews(deck)
  const displayName =
    user?.displayName?.trim() || user?.email || "Presenter"

  return (
    <DeckMarkdownWorkspace
      deckId={deckId}
      initialTitle={deck.title}
      slides={slides}
      displayName={displayName}
    />
  )
}
