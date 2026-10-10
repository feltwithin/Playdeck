"use client"

import { useRef, useState, useTransition } from "react"

import { createDeckFromTitle } from "@/features/live/deck-mutations"
import { useAuthUser } from "@/features/live/auth-provider"
import { getConvexDb } from "@/features/live/convex-provider"
import {
  Alert,
  AlertDescription,
  Button,
  cn,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Input,
} from "@/design-system"
import {
  DASHBOARD_TILE_CLASS,
  DashboardTileContent,
} from "@/features/presenter-shell"
import { Plus } from "@react-zero-ui/icon-sprite"

type Props = {
  triggerClassName?: string
  variant?: "default" | "slim" | "tile"
}

export function CreateDeckDialog({
  triggerClassName,
  variant = "default",
}: Props) {
  const { user } = useAuthUser()
  const [open, setOpen] = useState(false)
  const [error, setError] = useState<string | undefined>()
  const [pending, startTransition] = useTransition()
  const formRef = useRef<HTMLFormElement>(null)

  const trigger =
    variant === "tile" ? (
      <button
        type="button"
        className={cn(DASHBOARD_TILE_CLASS, triggerClassName)}
      >
        <DashboardTileContent
          icon={<Plus className="size-6" strokeWidth={2.5} aria-hidden />}
          label="New deck"
          hint="Start with a title, add slides after"
        />
      </button>
    ) : variant === "slim" ? (
      <Button
        variant="ghost"
        className={cn(
          "h-auto flex-col gap-0.5 rounded-sm px-1 py-2 text-[11px] leading-tight font-normal text-muted-foreground hover:bg-muted/70 hover:text-foreground",
          triggerClassName
        )}
      >
        <span className="flex size-8 items-center justify-center rounded-sm">
          <Plus className="size-4.5" strokeWidth={1.5} aria-hidden />
        </span>
        <span>New</span>
      </Button>
    ) : (
      <Button className={cn(triggerClassName)}>
        <Plus className="h-4 w-4" />
        New deck
      </Button>
    )

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const db = getConvexDb()
    if (!db || !user) return
    const fd = new FormData(e.currentTarget)
    const title = (fd.get("title") as string) ?? ""
    startTransition(async () => {
      const r = await createDeckFromTitle(db, user.uid, title)
      if (!r.ok) {
        setError(r.error)
        return
      }
      setError(undefined)
      setOpen(false)
      formRef.current?.reset()
    })
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={trigger} />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create a new deck</DialogTitle>
          <DialogDescription>
            Give your deck a title to get started.
          </DialogDescription>
        </DialogHeader>

        <form ref={formRef} onSubmit={onSubmit} className="flex flex-col gap-4">
          {error && (
            <Alert variant="error">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <div className="flex flex-col gap-1.5">
            <label htmlFor="deckTitle" className="text-sm font-medium">
              Title
            </label>
            <Input
              id="deckTitle"
              name="title"
              required
              placeholder="Vectors, week 1"
            />
          </div>

          <Button type="submit" variant="brand" size="lg" disabled={pending}>
            {pending ? "Creating…" : "Create deck"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}
