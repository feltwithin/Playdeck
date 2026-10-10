"use client"

import { useRef, useState, useTransition } from "react"
import { useRouter } from "next/navigation"
import { Plus } from "@react-zero-ui/icon-sprite"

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
      <button
        type="button"
        className={cn(
          "group flex min-h-40 w-full flex-col items-center justify-center gap-3 rounded-3xl border-2 border-dashed border-white/70 bg-white/25 p-6 text-center text-[#1c2740] backdrop-blur-xl transition-[border-color,background-color,transform] duration-150 ease-(--ease-out) outline-none hover:border-white hover:bg-white/45 focus-visible:ring-4 focus-visible:ring-white/60 active:scale-[0.98]",
          triggerClassName
        )}
      >
        <span className="flex size-12 items-center justify-center rounded-full bg-white/70 text-[#1c2740] transition-colors group-hover:bg-white">
          <Plus className="size-6" strokeWidth={2.5} aria-hidden />
        </span>
        <span className="text-base font-bold">Join class</span>
        <span className="text-sm text-[#1c2740]/65">
          Use the 6-digit code from your teacher
        </span>
      </button>
    ) : (
      <Button variant="success" size="lg" className={cn(triggerClassName)}>
        <Plus />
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
      router.push(`/takeaway/${res.classId}`)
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
              className="h-14 text-center font-mono text-2xl font-bold tracking-[0.4em]"
            />
          </div>

          <Button type="submit" variant="success" size="lg" disabled={pending}>
            {pending ? "Joining…" : "Join"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}
