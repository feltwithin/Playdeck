"use client"

import { Suspense, useMemo } from "react"

import { deckToListItem } from "@/features/decks/deck-map"
import { CreateDeckDialog } from "@/features/decks/components/create-deck-dialog"
import { DeckCard } from "@/features/decks/components/deck-card"
import { useAuthUser } from "@/features/live/auth-provider"
import { useDecks } from "@/features/live/use-decks"
import {
  PresenterAccountMenu,
  PresenterDeckSearch,
  PresenterProductSwitcher,
} from "@/features/presenter-shell"
import {
  Alert,
  AlertDescription,
  AlertTitle,
  EmptyState,
  Skeleton,
  cn,
} from "@/design-system"
import { Layers, SearchX } from "lucide-react"

type Props = {
  searchQuery: string
}

export function DecksPageClient({ searchQuery }: Props) {
  const { user, authError, clearAuthError } = useAuthUser()
  const decksState = useDecks(user?.uid)

  const decks = useMemo(() => {
    const items = decksState.data.map((d) => deckToListItem(d))
    items.sort(
      (a, b) =>
        new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()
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
        <div
          role="status"
          aria-live="polite"
          aria-label="Loading decks"
          className="grid items-start gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="space-y-2">
              <Skeleton className="aspect-4/3 w-full" />
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-3 w-1/2" />
            </div>
          ))}
        </div>
      </div>
    )
  }

  const displayName = user?.displayName?.trim() || user?.email || "Presenter"

  return (
    <div className="mx-auto max-w-6xl px-5 py-6 md:px-8 md:py-8">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
          <PresenterProductSwitcher />
          <h1
            className={cn(
              "flex h-9 items-center font-display text-2xl leading-9 font-medium tracking-[-0.02em] text-foreground sm:text-3xl"
            )}
          >
            Decks
          </h1>
        </div>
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

      {authError ? (
        <Alert variant="error" className="mb-4">
          <AlertTitle>Clerk link pending</AlertTitle>
          <AlertDescription className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <span>{authError.message}</span>
            <button
              type="button"
              className="shrink-0 text-sm font-medium underline underline-offset-2"
              onClick={clearAuthError}
            >
              Dismiss
            </button>
          </AlertDescription>
        </Alert>
      ) : null}

      {decksState.error ? (
        <Alert variant="error">
          <AlertTitle>Could not load decks</AlertTitle>
          <AlertDescription>{decksState.error.message}</AlertDescription>
        </Alert>
      ) : decks.length === 0 ? (
        <EmptyState
          icon={<Layers className="size-8" aria-hidden />}
          title="No decks yet"
          description="Create your first deck to start presenting live interactive slides."
          action={<CreateDeckDialog variant="default" />}
        />
      ) : decks.length > 0 && filtered.length === 0 ? (
        <EmptyState
          icon={<SearchX className="size-8" aria-hidden />}
          title="No matching decks"
          description={`No decks match "${searchQuery}". Try a different search.`}
        />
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
