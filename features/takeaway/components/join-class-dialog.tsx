"use client"

import { useRef, useState, useTransition } from "react"
import { useRouter } from "next/navigation"
import { Plus } from "lucide-react"

import { useAuthUser } from "@/features/live/auth-provider"
import { getConvexDb } from "@/features/live/convex-provider"
import {
  joinClass,
  resolveClassCode,
} from "@/features/takeaway/takeaway-mutations"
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

export function JoinClassDialog({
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
              Join class
            </span>
          </div>
        </div>
      </Button>
    ) : (
      <Button className={cn(triggerClassName)}>
        <Plus className="h-4 w-4" />
        Join class
      </Button>
    )

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const db = getConvexDb()
    if (!db || !user) return
    const fd = new FormData(e.currentTarget)
    const code = ((fd.get("code") as string) ?? "").trim()
    if (!code) {
      setError("Enter a class code.")
      return
    }
    startTransition(async () => {
      let res: Awaited<ReturnType<typeof resolveClassCode>>
      try {
        res = await resolveClassCode(db, code)
      } catch {
        setError("Network error. Check your connection and try again.")
        return
      }
      if (!res.ok) {
        setError("Could not find a class for that code.")
        return
      }
      const name = user.displayName?.trim() || "Student"
      const joined = await joinClass(db, res.classId, user.uid, name)
      if (!joined.ok) {
        setError(joined.error)
        return
      }
      setError(undefined)
      setOpen(false)
      formRef.current?.reset()
      router.push(`/join/takeaway/${res.classId}`)
    })
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={trigger} />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Join a class</DialogTitle>
          <DialogDescription>
            Enter the 6-digit code from your teacher.
          </DialogDescription>
        </DialogHeader>

        <form ref={formRef} onSubmit={onSubmit} className="flex flex-col gap-4">
          {error ? (
            <Alert variant="error">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          ) : null}

          <div className="flex flex-col gap-1.5">
            <label htmlFor="classCode" className="text-sm font-medium">
              Class code
            </label>
            <Input
              id="classCode"
              name="code"
              required
              placeholder="000000"
              inputMode="numeric"
              maxLength={6}
              autoComplete="one-time-code"
              autoCorrect="off"
              spellCheck={false}
            />
          </div>

          <Button type="submit" disabled={pending}>
            {pending ? "Joining…" : "Join"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}
