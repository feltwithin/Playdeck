"use client"

import Link from "next/link"
import { useState, useTransition } from "react"
import { Trash2 } from "lucide-react"

import { deleteDeckById } from "@/features/live/deck-mutations"
import { useAuthUser } from "@/features/live/auth-provider"
import { getConvexDb } from "@/features/live/convex-provider"
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  cn,
  toast,
} from "@/design-system"
import { formatRelativeTimeShort } from "@/lib/format-relative-time"

type Props = {
  deck: {
    id: string
    title: string
    updated_at: string
  }
  firstSlideTitle?: string
}

export function DeckCard({ deck, firstSlideTitle }: Props) {
  const { user } = useAuthUser()
  const [pending, startTransition] = useTransition()
  const [confirmOpen, setConfirmOpen] = useState(false)
  const when = formatRelativeTimeShort(deck.updated_at)
  const href = `/presenter/decks/${deck.id}`

  function onDelete() {
    const db = getConvexDb()
    if (!db || !user) return
    startTransition(async () => {
      const r = await deleteDeckById(db, user.uid, deck.id)
      if (!r.ok) {
        toast.error("Could not delete deck", { description: r.error })
      } else {
        toast.success("Deck deleted")
      }
      setConfirmOpen(false)
    })
  }

  return (
    <article
      className={cn(
        "group relative overflow-hidden rounded-sm border border-border bg-card transition-colors",
        "hover:border-foreground/25"
      )}
    >
      <Link
        href={href}
        className="block h-full cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
      >
        <div className="relative aspect-4/3 bg-muted">
          <div className="absolute inset-2 flex items-center justify-center rounded-sm border border-border/50 bg-background/90 px-3">
            {firstSlideTitle ? (
              <p className="line-clamp-3 text-center font-display text-sm leading-snug font-medium text-balance text-foreground/80 sm:text-base">
                {firstSlideTitle}
              </p>
            ) : (
              <p className="text-xs text-muted-foreground">No slides yet</p>
            )}
          </div>
        </div>
        <div className="space-y-0.5 p-3 pt-2">
          <h3 className="truncate font-heading text-sm font-semibold tracking-tight">
            {deck.title || "Untitled"}
          </h3>
          {when ? (
            <p className="text-xs text-muted-foreground tabular-nums">{when}</p>
          ) : null}
        </div>
      </Link>

      <div className="absolute top-2 right-2 opacity-100 transition-opacity md:opacity-0 md:group-focus-within:opacity-100 md:group-hover:opacity-100 md:focus-within:opacity-100">
        <Button
          type="button"
          variant="secondary"
          size="icon-sm"
          disabled={pending}
          aria-label={`Delete deck ${deck.title || "Untitled"}`}
          className="size-9 border border-border/80 bg-card/95 backdrop-blur-sm hover:bg-card md:size-8"
          onClick={(e) => {
            e.preventDefault()
            e.stopPropagation()
            setConfirmOpen(true)
          }}
        >
          <Trash2 className="h-4 w-4 text-destructive md:h-3.5 md:w-3.5" />
        </Button>
      </div>
      <Dialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <DialogContent
          onClick={(e) => {
            e.stopPropagation()
          }}
        >
          <DialogHeader>
            <DialogTitle>Delete this deck?</DialogTitle>
            <DialogDescription>
              &ldquo;{deck.title || "Untitled"}&rdquo; will be permanently
              deleted. This cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              disabled={pending}
              onClick={() => setConfirmOpen(false)}
            >
              Cancel
            </Button>
            <Button
              type="button"
              variant="destructive"
              disabled={pending}
              onClick={onDelete}
            >
              {pending ? "Deleting…" : "Delete"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </article>
  )
}
