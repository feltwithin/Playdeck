"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"

import { GlassLoader } from "@/design-system"
import { DeckMarkdownWorkspace } from "@/features/decks/components/deck-markdown-workspace"
import { useAuthUser } from "@/features/live/auth-provider"
import { useDeck } from "@/features/live/use-decks"

function RedirectToDecks() {
  const router = useRouter()
  useEffect(() => {
    router.replace("/presenter/decks")
  }, [router])
  return (
    <GlassLoader label="Redirecting…" />
  )
}

export function DeckDetailClient({ deckId }: { deckId: string }) {
  const { user } = useAuthUser()
  const deckState = useDeck(user?.uid, deckId)

  if (deckState.loading) {
    return (
      <GlassLoader />
    )
  }

  const deck = deckState.data
  if (!deck) {
    return <RedirectToDecks />
  }

  return (
    <DeckMarkdownWorkspace
      deckId={deckId}
      initialTitle={deck.title}
      markdown={deck.markdown}
    />
  )
}
