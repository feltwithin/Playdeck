"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useMemo, useRef, useState, useTransition } from "react"
import {
  ArrowLeft,
  Copy,
  Plus,
  RefreshCw,
  Trash2,
  Users,
} from "@react-zero-ui/icon-sprite"

import { useAuthUser } from "@/features/live/auth-provider"
import { getConvexDb } from "@/features/live/convex-provider"
import { DojoLink } from "@/features/dojo/teacher/dojo-link"
import { ClassReviewsSection } from "@/features/reviews/components/class-reviews-section"
import {
  changeClassJoinCode,
  createTakeawayFromTitle,
  deleteTakeawayById,
} from "@/features/takeaway/takeaway-mutations"
import {
  useClass,
  useClassMembers,
  useTakeaways,
} from "@/features/takeaway/use-takeaway"
import type { ClassDoc } from "@/features/takeaway/types"
import {
  Alert,
  AlertDescription,
  AlertTitle,
  Button,
  buttonVariants,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  EmptyState,
  Input,
  Skeleton,
  cn,
  toast,
} from "@/design-system"
import { formatRelativeTimeShort } from "@/lib/format-relative-time"

type Props = {
  classId: string
}

function CreateTakeawayDialog({ classId }: { classId: string }) {
  const { user } = useAuthUser()
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const [error, setError] = useState<string | undefined>()
  const [pending, startTransition] = useTransition()
  const formRef = useRef<HTMLFormElement>(null)

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const db = getConvexDb()
    if (!db || !user) return
    const fd = new FormData(e.currentTarget)
    const title = (fd.get("title") as string) ?? ""
    startTransition(async () => {
      const r = await createTakeawayFromTitle(db, user.uid, classId, title)
      if (!r.ok) {
        setError(r.error)
        return
      }
      setError(undefined)
      setOpen(false)
      formRef.current?.reset()
      router.push(`/presenter/takeaway/${classId}/${r.takeawayId}`)
    })
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button type="button">
            <Plus className="size-4" />
            New TakeAway
          </Button>
        }
      />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create a TakeAway</DialogTitle>
          <DialogDescription>
            A Markdown lesson students can open after joining this class.
          </DialogDescription>
        </DialogHeader>
        <form ref={formRef} onSubmit={onSubmit} className="flex flex-col gap-4">
          {error ? (
            <Alert variant="error">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          ) : null}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="takeawayTitle" className="text-sm font-medium">
              Title
            </label>
            <Input
              id="takeawayTitle"
              name="title"
              required
              placeholder="Week 1 review"
            />
          </div>
          <Button type="submit" disabled={pending}>
            {pending ? "Creating…" : "Create"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}

export function ClassDetailClient({ classId }: Props) {
  const { user } = useAuthUser()
  const classState = useClass(user?.uid, classId)

  if (classState.loading) {
    return (
      <div className="mx-auto max-w-4xl space-y-6 px-5 py-6 md:px-8 md:py-8">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-24 w-full" />
        <Skeleton className="h-40 w-full" />
      </div>
    )
  }

  if (classState.error || !classState.data) {
    return (
      <div className="mx-auto max-w-4xl px-5 py-6 md:px-8 md:py-8">
        <Alert variant="error">
          <AlertTitle>Class not found</AlertTitle>
          <AlertDescription>
            {classState.error?.message ?? "This class could not be loaded."}
          </AlertDescription>
        </Alert>
        <Link
          href="/presenter/takeaway"
          className={cn(
            buttonVariants({ variant: "outline" }),
            "mt-4 inline-flex"
          )}
        >
          Back to classes
        </Link>
      </div>
    )
  }

  const klass = classState.data
  if (user && klass.ownerId !== user.uid) {
    return (
      <div className="mx-auto max-w-4xl px-5 py-6 md:px-8 md:py-8">
        <Alert variant="error">
          <AlertTitle>Not your class</AlertTitle>
          <AlertDescription>
            Only the teacher who created this class can manage it.
          </AlertDescription>
        </Alert>
      </div>
    )
  }

  return <ClassDetailContent classId={classId} klass={klass} />
}

type ContentProps = {
  classId: string
  klass: ClassDoc
}

/**
 * Rendered only once the class row is loaded, so the members/takeaways
 * subscriptions are created after a query on this connection has already
 * delivered and the class row (which the members read policy depends on) is
 * available locally.
 */
function ClassDetailContent({ classId, klass }: ContentProps) {
  const { user } = useAuthUser()
  const membersState = useClassMembers(user?.uid, classId)
  const takeawaysState = useTakeaways(user?.uid, classId)
  const [codePending, startCodeTransition] = useTransition()
  const [deleteId, setDeleteId] = useState<string | null>(null)
  const [deletePending, startDeleteTransition] = useTransition()

  const members = useMemo(() => {
    const items = [...membersState.data]
    items.sort((a, b) => a.name.localeCompare(b.name))
    return items
  }, [membersState.data])

  const takeaways = useMemo(() => {
    const items = [...takeawaysState.data]
    items.sort(
      (a, b) =>
        new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
    )
    return items
  }, [takeawaysState.data])

  function copyCode() {
    void navigator.clipboard.writeText(klass.joinCode).then(
      () => toast.success("Code copied"),
      () => toast.error("Could not copy")
    )
  }

  function rotateCode() {
    const db = getConvexDb()
    if (!db || !user) return
    startCodeTransition(async () => {
      const r = await changeClassJoinCode(db, classId, user.uid)
      if (!r.ok) {
        toast.error("Could not rotate code", { description: r.error })
        return
      }
      toast.success("New join code", { description: r.code })
    })
  }

  function onDeleteTakeaway() {
    const db = getConvexDb()
    if (!db || !user || !deleteId) return
    startDeleteTransition(async () => {
      const r = await deleteTakeawayById(db, user.uid, deleteId)
      if (!r.ok) {
        toast.error("Could not delete", { description: r.error })
      } else {
        toast.success("TakeAway deleted")
      }
      setDeleteId(null)
    })
  }

  return (
    <div className="mx-auto max-w-4xl space-y-8 px-5 py-6 md:px-8 md:py-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-2">
          <Link
            href="/presenter/takeaway"
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="size-3.5" aria-hidden />
            Classes
          </Link>
          <h1 className="font-display text-2xl font-medium tracking-tight sm:text-3xl">
            {klass.name}
          </h1>
        </div>
        <CreateTakeawayDialog classId={classId} />
      </div>

      <section className="rounded-sm border border-border bg-card p-4">
        <h2 className="mb-3 text-sm font-semibold">Join code</h2>
        <div className="flex flex-wrap items-center gap-3">
          <p className="font-mono text-3xl font-semibold tracking-widest tabular-nums">
            {klass.joinCode}
          </p>
          <Button type="button" variant="outline" size="sm" onClick={copyCode}>
            <Copy className="size-3.5" />
            Copy
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={codePending}
            onClick={rotateCode}
          >
            <RefreshCw className="size-3.5" />
            {codePending ? "Rotating…" : "New code"}
          </Button>
        </div>
      </section>

      <section className="space-y-3">
        <div className="flex items-center gap-2">
          <Users className="size-4 text-muted-foreground" aria-hidden />
          <h2 className="text-sm font-semibold">Members ({members.length})</h2>
        </div>
        {membersState.loading ? (
          <Skeleton className="h-20 w-full" />
        ) : membersState.error ? (
          <Alert variant="error">
            <AlertTitle>Could not load members</AlertTitle>
            <AlertDescription className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <span>{membersState.error.message}</span>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="shrink-0"
                onClick={membersState.retry}
              >
                Retry
              </Button>
            </AlertDescription>
          </Alert>
        ) : members.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            No students yet. Share the join code.
          </p>
        ) : (
          <ul className="divide-y divide-border rounded-sm border border-border">
            {members.map((m) => (
              <li
                key={m.id}
                className="flex items-center justify-between px-3 py-2 text-sm"
              >
                <span className="min-w-0 truncate font-medium">{m.name}</span>
                <span className="shrink-0 text-xs text-muted-foreground tabular-nums">
                  {formatRelativeTimeShort(m.joinedAt)}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="space-y-3">
        <h2 className="text-sm font-semibold">
          TakeAways ({takeaways.length})
        </h2>
        {takeawaysState.loading ? (
          <Skeleton className="h-24 w-full" />
        ) : takeawaysState.error ? (
          <Alert variant="error">
            <AlertTitle>Could not load TakeAways</AlertTitle>
            <AlertDescription className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <span>{takeawaysState.error.message}</span>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="shrink-0"
                onClick={takeawaysState.retry}
              >
                Retry
              </Button>
            </AlertDescription>
          </Alert>
        ) : takeaways.length === 0 ? (
          <EmptyState
            title="No TakeAways yet"
            description="Create a Markdown lesson for this class."
          />
        ) : (
          <ul className="divide-y divide-border rounded-sm border border-border">
            {takeaways.map((t) => (
              <li
                key={t.id}
                className={cn("group flex items-center gap-2 px-3 py-2.5")}
              >
                <Link
                  href={`/presenter/takeaway/${classId}/${t.id}`}
                  className="min-w-0 flex-1 hover:underline"
                >
                  <span className="block truncate text-sm font-medium">
                    {t.title}
                  </span>
                  <span className="text-xs text-muted-foreground tabular-nums">
                    {formatRelativeTimeShort(t.updatedAt)}
                  </span>
                </Link>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  className="opacity-100 md:opacity-0 md:group-hover:opacity-100"
                  aria-label={`Delete ${t.title}`}
                  onClick={() => setDeleteId(t.id)}
                >
                  <Trash2 className="size-3.5 text-destructive" />
                </Button>
              </li>
            ))}
          </ul>
        )}
      </section>

      <ClassReviewsSection classId={classId} />

      <DojoLink classId={classId} />

      <Dialog
        open={deleteId != null}
        onOpenChange={(o) => {
          if (!o) setDeleteId(null)
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete this TakeAway?</DialogTitle>
            <DialogDescription>This cannot be undone.</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              disabled={deletePending}
              onClick={() => setDeleteId(null)}
            >
              Cancel
            </Button>
            <Button
              type="button"
              variant="destructive"
              disabled={deletePending}
              onClick={onDeleteTakeaway}
            >
              {deletePending ? "Deleting…" : "Delete"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
