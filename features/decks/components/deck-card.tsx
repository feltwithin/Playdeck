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
  PatternCover,
  toast,
} from "@/design-system"
import { DASHBOARD_CARD_CLASS } from "@/features/presenter-shell"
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
    <article className={DASHBOARD_CARD_CLASS}>
      <Link
        href={href}
        className="flex h-full flex-col rounded-[inherit] outline-none focus-visible:ring-4 focus-visible:ring-ring/35"
      >
        <PatternCover
          seed={deck.id}
          className="flex aspect-[16/10] items-end px-3 pt-3 sm:px-5 sm:pt-5"
        >
          <div className="flex aspect-video w-full items-center justify-center rounded-t-lg border-2 border-b-0 border-black/10 bg-white px-2 shadow-[0_-2px_0_rgb(0_0_0/0.04)] transition-transform duration-200 ease-(--ease-out) group-hover:-translate-y-1 sm:rounded-t-xl sm:px-4">
            {firstSlideTitle ? (
              <p className="line-clamp-3 text-center text-[11px] leading-snug font-extrabold tracking-[-0.01em] text-balance text-neutral-900 sm:text-sm">
                {firstSlideTitle}
              </p>
            ) : (
              <p className="text-xs font-medium text-neutral-500">
                No slides yet
              </p>
            )}
          </div>
        </PatternCover>
        <div className="flex flex-1 flex-col gap-1 p-3 sm:p-4">
          <h3 className="line-clamp-2 text-sm leading-snug font-extrabold tracking-[-0.01em] sm:text-base">
            {deck.title || "Untitled"}
          </h3>
          {when ? (
            <p className="mt-auto text-xs text-muted-foreground tabular-nums sm:text-sm">
              Updated {when}
            </p>
          ) : null}
        </div>
      </Link>

      <div className="absolute top-2 right-2 opacity-100 transition-opacity sm:top-3 sm:right-3 md:opacity-0 md:group-focus-within:opacity-100 md:group-hover:opacity-100">
        <Button
          type="button"
          variant="outline"
          size="icon-sm"
          disabled={pending}
          aria-label={`Delete deck ${deck.title || "Untitled"}`}
          className="size-8 sm:size-9"
          onClick={(e) => {
            e.preventDefault()
            e.stopPropagation()
            setConfirmOpen(true)
          }}
        >
          <Trash2 className="size-4 text-destructive" />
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
