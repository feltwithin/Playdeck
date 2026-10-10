"use client"

import Link from "next/link"
import { useState, useTransition } from "react"
import { Trash2 } from "@react-zero-ui/icon-sprite"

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
  toast,
} from "@/design-system"
import { DASHBOARD_CARD_CLASS } from "@/features/presenter-shell"
import { ClassCover } from "@/features/takeaway/components/class-cover"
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
    <article className={DASHBOARD_CARD_CLASS}>
      <Link
        href={href}
        className="flex h-full flex-col rounded-[inherit] outline-none focus-visible:ring-4 focus-visible:ring-ring/35"
      >
        <ClassCover classId={klass.id} className="aspect-[5/2] w-full" />
        <div className="flex flex-1 flex-col gap-2 p-3 sm:p-4">
          <h3 className="line-clamp-2 text-sm leading-snug font-extrabold tracking-[-0.01em] sm:text-base">
            {klass.name || "Untitled"}
          </h3>
          <div className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground sm:text-sm">
            <span className="inline-flex items-center gap-1.5">
              <span>Join code</span>
              <span className="font-mono font-bold tracking-wider text-foreground tabular-nums">
                {klass.joinCode || "——————"}
              </span>
            </span>
            {when ? <span className="tabular-nums">Updated {when}</span> : null}
          </div>
        </div>
      </Link>

      <div className="absolute top-2 right-2 opacity-100 transition-opacity sm:top-3 sm:right-3 md:opacity-0 md:group-focus-within:opacity-100 md:group-hover:opacity-100">
        <Button
          type="button"
          variant="outline"
          size="icon-sm"
          disabled={pending}
          aria-label={`Delete class ${klass.name || "Untitled"}`}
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
