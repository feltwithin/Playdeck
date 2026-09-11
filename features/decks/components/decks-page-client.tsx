"use client"

import { Suspense, useMemo } from "react"

import { deckToListItem } from "@/features/decks/deck-map"
import { CreateDeckDialog } from "@/features/decks/components/create-deck-dialog"
import { DeckCard } from "@/features/decks/components/deck-card"
import { useAuthUser } from "@/features/firestore/auth-provider"
import { useDecks } from "@/features/firestore/use-decks"
import {
  PresenterAccountMenu,
  PresenterDeckSearch,
} from "@/features/presenter-shell"
import { cn } from "@/design-system"

type Props = {
  searchQuery: string
}

export function DecksPageClient({ searchQuery }: Props) {
  const { user } = useAuthUser()
  const decksState = useDecks(user?.uid)

  const decks = useMemo(() => {
    const items = decksState.data.map((d) => deckToListItem(d))
    items.sort(
      (a, b) =>
        new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime(),
    )
    return items
  }, [decksState.data])

  const filtered = useMemo(() => {
    const needle = searchQuery.trim().toLowerCase()
    if (!needle) return decks
    return decks.filter((d) => d.title.toLowerCase().includes(needle))
  }, [decks, searchQuery])

  const previews = useMemo(() => {
    const map = new Map<string, string>()
    for (const deck of decksState.data) {
      const first = deck.slides[0]
      const t = first?.title?.trim()
      if (t) map.set(deck.id, t)
    }
    return map
  }, [decksState.data])

  if (decksState.loading) {
    return (
      <div className="mx-auto max-w-6xl px-5 py-6 md:px-8 md:py-8">
        <p className="text-sm text-muted-foreground">Loading decks…</p>
      </div>
    )
  }

  const displayName = user?.displayName?.trim() || user?.email || "Presenter"

  return (
    <div className="mx-auto max-w-6xl px-5 py-6 md:px-8 md:py-8">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1
          className={cn(
            "font-display flex h-9 items-center text-2xl font-medium leading-9 tracking-[-0.02em] text-foreground sm:text-3xl",
          )}
        >
          Decks
        </h1>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
          <Suspense
            fallback={
              <div
                className="h-9 w-full max-w-md rounded-sm border border-border bg-muted/30"
                aria-hidden
              />
            }
          >
            <PresenterDeckSearch />
          </Suspense>
          <PresenterAccountMenu displayName={displayName} />
        </div>
      </div>

      {decksState.error ? (
        <p className="text-sm text-destructive">
          Could not load decks: {decksState.error.message}
        </p>
      ) : decks.length > 0 && filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-sm border border-dashed border-border px-6 py-16 text-center text-sm text-muted-foreground">
          No decks match &ldquo;{searchQuery}&rdquo;.
        </div>
      ) : (
        <div className="grid items-start gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <CreateDeckDialog variant="tile" />
          {filtered.map((deck) => (
            <DeckCard
              key={deck.id}
              deck={deck}
              firstSlideTitle={previews.get(deck.id)}
            />
          ))}
        </div>
      )}
    </div>
  )
}
