"use client"

import Link from "next/link"
import { useState, useTransition } from "react"
import { Trash2 } from "lucide-react"

import { useAuthUser } from "@/features/live/auth-provider"
import { getConvexDb } from "@/features/live/convex-provider"
import { deleteClassById } from "@/features/takeaway/takeaway-mutations"
import type { ClassDoc } from "@/features/takeaway/types"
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
  klass: ClassDoc
}

export function ClassCard({ klass }: Props) {
  const { user } = useAuthUser()
  const [pending, startTransition] = useTransition()
  const [confirmOpen, setConfirmOpen] = useState(false)
  const when = formatRelativeTimeShort(klass.updatedAt)
  const href = `/presenter/takeaway/${klass.id}`

  function onDelete() {
    const db = getConvexDb()
    if (!db || !user) return
    startTransition(async () => {
      const r = await deleteClassById(db, user.uid, klass.id)
      if (!r.ok) {
        toast.error("Could not delete class", { description: r.error })
      } else {
        toast.success("Class deleted")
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
          <div className="absolute inset-2 flex flex-col items-center justify-center gap-2 rounded-sm border border-border/50 bg-background/90 px-3">
            <p className="font-mono text-lg font-semibold tracking-widest text-foreground tabular-nums sm:text-2xl">
              {klass.joinCode || "——————"}
            </p>
            <p className="text-xs text-muted-foreground">Join code</p>
          </div>
        </div>
        <div className="space-y-0.5 p-3 pt-2">
          <h3 className="truncate font-heading text-sm font-semibold tracking-tight">
            {klass.name || "Untitled"}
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
          aria-label={`Delete class ${klass.name || "Untitled"}`}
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
            <DialogTitle>Delete this class?</DialogTitle>
            <DialogDescription>
              &ldquo;{klass.name || "Untitled"}&rdquo; and its TakeAways will be
              permanently deleted. This cannot be undone.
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
