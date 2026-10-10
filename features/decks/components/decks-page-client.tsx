"use client"

import { Suspense, useMemo } from "react"

import { CreateDeckDialog } from "@/features/decks/components/create-deck-dialog"
import { DeckCard } from "@/features/decks/components/deck-card"
import { useAuthUser } from "@/features/live/auth-provider"
import { useDecks } from "@/features/live/use-decks"
import {
  PresenterAccountMenu,
  DASHBOARD_GRID_CLASS,
  PresenterDashboardHeader,
  PresenterDashboardPage,
  PresenterDeckSearch,
} from "@/features/presenter-shell"
import {
  Alert,
  AlertDescription,
  AlertTitle,
  EmptyState,
  Skeleton,
} from "@/design-system"
import { Layers, SearchX } from "@react-zero-ui/icon-sprite"

type Props = {
  searchQuery: string
}

export function DecksPageClient({ searchQuery }: Props) {
  const { user, authError, clearAuthError } = useAuthUser()
  const decksState = useDecks(user?.uid)

  // The server already returns decks newest first.
  const decks = useMemo(
    () =>
      decksState.data.map((d) => ({
        id: d.id,
        title: d.title,
        updated_at: d.updatedAt,
      })),
    [decksState.data]
  )

  const filtered = useMemo(() => {
    const needle = searchQuery.trim().toLowerCase()
    if (!needle) return decks
    return decks.filter((d) => d.title.toLowerCase().includes(needle))
  }, [decks, searchQuery])

  const previews = useMemo(() => {
    const map = new Map<string, string>()
    for (const deck of decksState.data) {
      if (deck.firstSlideTitle) map.set(deck.id, deck.firstSlideTitle)
    }
    return map
  }, [decksState.data])

  const displayName = user?.displayName?.trim() || user?.email || "Presenter"
  const header = (
    <PresenterDashboardHeader
      title="Decks"
      search={
        <Suspense
          fallback={
            <div
              className="h-11 w-full rounded-full border-2 border-border bg-card"
              aria-hidden
            />
          }
        >
          <PresenterDeckSearch />
        </Suspense>
      }
      account={<PresenterAccountMenu displayName={displayName} />}
    />
  )

  if (decksState.loading) {
    return (
      <PresenterDashboardPage>
        {header}
        <div
          role="status"
          aria-live="polite"
          aria-label="Loading decks"
          className={DASHBOARD_GRID_CLASS}
        >
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="overflow-hidden rounded-3xl border-2 border-border bg-card"
            >
              <Skeleton className="aspect-[16/10] w-full rounded-none" />
              <div className="space-y-2 p-4">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-3 w-1/2" />
              </div>
            </div>
          ))}
        </div>
      </PresenterDashboardPage>
    )
  }

  return (
    <PresenterDashboardPage>
      {header}

      {authError ? (
        <Alert variant="error" className="mb-6">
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
        <div className={DASHBOARD_GRID_CLASS}>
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
    </PresenterDashboardPage>
  )
}
