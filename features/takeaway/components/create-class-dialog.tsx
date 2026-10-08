"use client"

import { useRef, useState, useTransition } from "react"
import { useRouter } from "next/navigation"
import { Plus } from "lucide-react"

import { useAuthUser } from "@/features/live/auth-provider"
import { getConvexDb } from "@/features/live/convex-provider"
import { createClassFromName } from "@/features/takeaway/takeaway-mutations"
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

type Props = {
  triggerClassName?: string
  variant?: "default" | "tile"
}

export function CreateClassDialog({
  triggerClassName,
  variant = "default",
}: Props) {
  const { user } = useAuthUser()
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const [error, setError] = useState<string | undefined>()
  const [pending, startTransition] = useTransition()
  const formRef = useRef<HTMLFormElement>(null)

  const trigger =
    variant === "tile" ? (
      <Button
        type="button"
        variant="outline"
        className={cn(
          "group relative h-full min-h-0 w-full cursor-pointer flex-col items-stretch justify-start overflow-hidden rounded-sm border border-dashed border-border bg-card p-0 font-normal whitespace-normal shadow-none transition-colors",
          "hover:border-foreground/25 hover:bg-card",
          triggerClassName
        )}
      >
        <div className="relative aspect-4/3 w-full flex-1 bg-muted">
          <div className="absolute inset-2 flex flex-col items-center justify-center gap-2 rounded-sm border border-border/50 bg-background/90 px-2 py-3 transition-colors group-hover:bg-background">
            <Plus
              className="size-5 shrink-0 text-muted-foreground transition-colors group-hover:text-foreground"
              strokeWidth={1.5}
              aria-hidden
            />
            <span className="text-center text-sm leading-none text-muted-foreground transition-colors group-hover:text-foreground">
              New class
            </span>
          </div>
        </div>
      </Button>
    ) : (
      <Button className={cn(triggerClassName)}>
        <Plus className="h-4 w-4" />
        New class
      </Button>
    )

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const db = getConvexDb()
    if (!db || !user) return
    const fd = new FormData(e.currentTarget)
    const name = (fd.get("name") as string) ?? ""
    startTransition(async () => {
      const r = await createClassFromName(db, user.uid, name)
      if (!r.ok) {
        setError(r.error)
        return
      }
      setError(undefined)
      setOpen(false)
      formRef.current?.reset()
      router.push(`/presenter/takeaway/${r.classId}`)
    })
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={trigger} />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create a class</DialogTitle>
          <DialogDescription>
            Students will join with a 6-digit code and access your TakeAways.
          </DialogDescription>
        </DialogHeader>

        <form ref={formRef} onSubmit={onSubmit} className="flex flex-col gap-4">
          {error ? (
            <Alert variant="error">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          ) : null}

          <div className="flex flex-col gap-1.5">
            <label htmlFor="className" className="text-sm font-medium">
              Class name
            </label>
            <Input
              id="className"
              name="name"
              required
              placeholder="Period 3 Algebra"
            />
          </div>

          <Button type="submit" disabled={pending}>
            {pending ? "Creating…" : "Create class"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}
