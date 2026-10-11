"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useMemo, useState, useTransition } from "react"
import { useMutation, useQuery } from "convex/react"
import type { FunctionReturnType } from "convex/server"

import { api } from "@/convex/_generated/api"
import type { Doc, Id } from "@/convex/_generated/dataModel"
import {
  Alert,
  AlertDescription,
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Input,
  toast,
} from "@/design-system"
import { toErrorMessage } from "@/features/live/mutation-errors"

import { courseStatusTone, Pill } from "./studio-ui"
import { SketchLoader } from "../sketch-loader"

/** Forks in Studio (docs/dojo/forks.md). */

function useRun() {
  const [pending, startTransition] = useTransition()
  const run = (fn: () => Promise<unknown>, done?: string, after?: () => void) =>
    startTransition(async () => {
      try {
        await fn()
        if (done) toast.success(done)
        after?.()
      } catch (err) {
        toast.error(toErrorMessage(err) ?? "Something went wrong.")
      }
    })
  return { run, pending }
}

/** "Fork" on a course: a new course that reads this one live and adds to it. */
export function ForkDialog({ course }: { course: Doc<"dojoCourses"> }) {
  const router = useRouter()
  const create = useMutation(api.dojo.studio.forks.createFork)
  const [open, setOpen] = useState(false)
  const [title, setTitle] = useState("")
  const [slug, setSlug] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [pending, startTransition] = useTransition()

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    startTransition(async () => {
      try {
        const result = await create({ parentCourseId: course._id, title, slug })
        setOpen(false)
        router.push(`/studio/dojo/${result.slug}`)
      } catch (err) {
        setError(toErrorMessage(err) ?? "Could not create the fork.")
      }
    })
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button type="button" variant="outline">Fork</Button>} />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Fork {course.title}</DialogTitle>
          <DialogDescription>
            The fork shows everything published here, kept in sync. In the fork you can turn
            parts off, add topics, and add items or lessons to these topics. Progress is shared.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={submit} className="flex flex-col gap-3">
          <label className="flex flex-col gap-1 text-sm">
            Title
            <Input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={`Prof. Huong's ${course.title}`}
              required
            />
          </label>
          <label className="flex flex-col gap-1 text-sm">
            Slug
            <Input
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              placeholder={`huong-${course.slug}`}
              required
            />
          </label>
          {error ? (
            <Alert variant="error">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          ) : null}
          <Button type="submit" disabled={pending || !title.trim() || !slug.trim()}>
            {pending ? "Creating…" : "Create fork"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}

/** A parent's forks. Hidden while there are none. */
export function ForksSection({ courseId }: { courseId: Id<"dojoCourses"> }) {
  const forks = useQuery(api.dojo.studio.forks.listForks, { courseId })
  if (!forks || forks.length === 0) return null
  return (
    <section className="flex flex-col gap-3">
      <h2 className="font-display text-lg font-medium">Forks</h2>
      <ul className="divide-y divide-border rounded-sm border border-border">
        {forks.map((f) => (
          <li key={f.id} className="flex flex-wrap items-center gap-2 px-3 py-2.5">
            <Link href={`/studio/dojo/${f.slug}`} className="font-medium hover:underline">
              {f.title}
            </Link>
            <Pill tone={courseStatusTone(f.status)}>{f.status}</Pill>
            {f.publishedVersion > 0 ? <Pill>v{f.publishedVersion}</Pill> : null}
          </li>
        ))}
      </ul>
    </section>
  )
}

type Inherited = NonNullable<FunctionReturnType<typeof api.dojo.studio.forks.getInherited>>

/** Shown on a fork: where its content comes from. */
export function ForkBanner({ courseId }: { courseId: Id<"dojoCourses"> }) {
  const inherited = useQuery(api.dojo.studio.forks.getInherited, { courseId })
  if (!inherited) return null
  const { parent } = inherited
  return (
    <Alert>
      <AlertDescription>
        Fork of{" "}
        <Link href={`/studio/dojo/${parent.slug}`} className="font-medium underline">
          {parent.title}
        </Link>
        {parent.publishedVersion > 0 ? ` (v${parent.publishedVersion})` : " (not published yet)"}.
        Its published content shows here live. Publish this fork to make it available; your own
        topics and additions are optional.
      </AlertDescription>
    </Alert>
  )
}

/** "Add to a parent topic": a new extension source for one of the parent's topics. */
export function AddToParentTopicDialog({
  courseId,
  slug,
  taken,
}: {
  courseId: Id<"dojoCourses">
  slug: string
  /** Source keys the fork already has. */
  taken: ReadonlySet<string>
}) {
  const router = useRouter()
  const inherited = useQuery(api.dojo.studio.forks.getInherited, { courseId })
  const create = useMutation(api.dojo.studio.content.createExtension)
  const [open, setOpen] = useState(false)
  const [topicKey, setTopicKey] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [pending, startTransition] = useTransition()
  const options = inherited?.topics.filter((t) => !taken.has(t.key)) ?? []

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    startTransition(async () => {
      try {
        const result = await create({ courseId, topicKey })
        setOpen(false)
        router.push(`/studio/dojo/${slug}/content/${result.topicKey}`)
      } catch (err) {
        setError(toErrorMessage(err) ?? "Could not add to the topic.")
      }
    })
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button type="button" variant="outline" size="sm">
            Add to a parent topic
          </Button>
        }
      />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add to a parent topic</DialogTitle>
          <DialogDescription>
            Write extra practice items, recap or alternative lessons for the parent topic&apos;s
            KPs. They show only in this fork.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={submit} className="flex flex-col gap-3">
          <label className="flex flex-col gap-1 text-sm">
            Topic
            <select
              value={topicKey}
              onChange={(e) => setTopicKey(e.target.value)}
              className="h-9 rounded-sm border border-border bg-background px-2 text-sm"
              required
            >
              <option value="" disabled>
                Pick a topic
              </option>
              {options.map((t) => (
                <option key={t.id} value={t.key}>
                  {t.title}
                </option>
              ))}
            </select>
          </label>
          {error ? (
            <Alert variant="error">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          ) : null}
          <Button type="submit" disabled={pending || !topicKey}>
            {pending ? "Adding…" : "Add"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}

function toggle<T>(set: Set<T>, id: T): Set<T> {
  const next = new Set(set)
  if (next.has(id)) next.delete(id)
  else next.add(id)
  return next
}

/** The parent's content with the fork's on/off toggles. Keyed so a save elsewhere resets edits. */
export function InheritedEditor({ courseId }: { courseId: Id<"dojoCourses"> }) {
  const inherited = useQuery(api.dojo.studio.forks.getInherited, { courseId })
  if (inherited === undefined) return <SketchLoader className="h-48" />
  if (inherited === null) return null
  const key = JSON.stringify([
    inherited.disabledTopicIds,
    inherited.disabledKpIds,
    inherited.disabledLessonIds,
  ])
  return <Editor key={key} courseId={courseId} inherited={inherited} />
}

function Editor({ courseId, inherited }: { courseId: Id<"dojoCourses">; inherited: Inherited }) {
  const save = useMutation(api.dojo.studio.forks.updateInherited)
  const { run, pending } = useRun()
  const [topics, setTopics] = useState(() => new Set<string>(inherited.disabledTopicIds))
  const [kps, setKps] = useState(() => new Set<string>(inherited.disabledKpIds))
  const [lessons, setLessons] = useState(() => new Set<string>(inherited.disabledLessonIds))
  const [openKp, setOpenKp] = useState<Id<"dojoKps"> | null>(null)
  const disabledItems = useMemo(() => new Set<string>(inherited.disabledItemIds), [inherited])

  /** KPs that are off, directly or via their topic, that enabled KPs build on. */
  const warnings = useMemo(() => {
    const off = new Set<string>()
    for (const t of inherited.topics) {
      for (const k of t.kps) if (topics.has(t.id) || kps.has(k.id)) off.add(k.id)
    }
    const all = inherited.topics.flatMap((t) => t.kps)
    return all
      .filter((k) => off.has(k.id))
      .map((k) => ({
        title: k.title,
        count: all.filter((o) => !off.has(o.id) && o.prerequisiteKpIds.includes(k.id)).length,
      }))
      .filter((w) => w.count > 0)
  }, [inherited.topics, topics, kps])

  const dirty =
    JSON.stringify([[...topics].sort(), [...kps].sort(), [...lessons].sort()]) !==
    JSON.stringify([
      [...inherited.disabledTopicIds].sort(),
      [...inherited.disabledKpIds].sort(),
      [...inherited.disabledLessonIds].sort(),
    ])

  return (
    <section className="flex flex-col gap-3">
      <div>
        <h2 className="font-display text-lg font-medium">From {inherited.parent.title}</h2>
        <p className="text-xs text-muted-foreground">
          Turned-off content is hidden in this fork. Students can still be routed to a turned-off
          prerequisite if they need it. Changes apply straight away, no publish needed.
        </p>
      </div>

      {inherited.topics.length === 0 ? (
        <p className="text-sm text-muted-foreground">The parent has no published topics yet.</p>
      ) : (
        <div className="space-y-3 rounded-sm border border-border p-3">
          {inherited.topics.map((t) => (
            <div key={t.id} className="space-y-1.5">
              <label className="flex items-center gap-2 text-sm font-medium">
                <input
                  type="checkbox"
                  checked={!topics.has(t.id)}
                  onChange={() => setTopics((s) => toggle(s, t.id))}
                />
                {t.title}
              </label>
              <ul className="ml-6 space-y-1">
                {t.kps.map((k) => (
                  <li key={k.id} className="space-y-1">
                    <div className="flex items-center gap-2 text-sm">
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          disabled={topics.has(t.id)}
                          checked={!topics.has(t.id) && !kps.has(k.id)}
                          onChange={() => setKps((s) => toggle(s, k.id))}
                        />
                        {k.title}
                      </label>
                      <button
                        type="button"
                        className="text-xs text-muted-foreground underline"
                        onClick={() => setOpenKp((cur) => (cur === k.id ? null : k.id))}
                      >
                        {openKp === k.id ? "Hide items" : "Items"}
                      </button>
                    </div>
                    {openKp === k.id ? (
                      <ItemToggles courseId={courseId} kpId={k.id} disabled={disabledItems} />
                    ) : null}
                  </li>
                ))}
                {t.lessons.map((l) => (
                  <li key={l.id}>
                    <label className="flex items-center gap-2 text-sm text-muted-foreground">
                      <input
                        type="checkbox"
                        disabled={topics.has(t.id)}
                        checked={!topics.has(t.id) && !lessons.has(l.id)}
                        onChange={() => setLessons((s) => toggle(s, l.id))}
                      />
                      Lesson: {l.title}
                    </label>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}

      {warnings.length > 0 ? (
        <ul className="space-y-1 rounded-sm border border-amber-500/50 p-3 text-sm">
          {warnings.map((w) => (
            <li key={w.title}>
              {w.count} enabled {w.count === 1 ? "skill builds" : "skills build"} on “{w.title}”.
              Students will still be routed here if they need it.
            </li>
          ))}
        </ul>
      ) : null}

      <div>
        <Button
          type="button"
          disabled={pending || !dirty}
          onClick={() =>
            run(
              () =>
                save({
                  courseId,
                  disabledTopicIds: [...topics] as Id<"dojoTopics">[],
                  disabledKpIds: [...kps] as Id<"dojoKps">[],
                  disabledLessonIds: [...lessons] as Id<"dojoLessons">[],
                }),
              "Saved"
            )
          }
        >
          {pending ? "Saving…" : "Save changes"}
        </Button>
      </div>
    </section>
  )
}

/** Per-item toggles for one parent KP; each saves on its own. */
function ItemToggles({
  courseId,
  kpId,
  disabled,
}: {
  courseId: Id<"dojoCourses">
  kpId: Id<"dojoKps">
  disabled: ReadonlySet<string>
}) {
  const items = useQuery(api.dojo.studio.forks.listParentItems, { courseId, kpId })
  const setDisabled = useMutation(api.dojo.studio.forks.setItemDisabled)
  const { run, pending } = useRun()
  if (items === undefined) return <SketchLoader className="ml-6 h-12" />
  if (items.length === 0) return <p className="ml-6 text-xs text-muted-foreground">No items.</p>
  return (
    <ul className="ml-6 space-y-1 rounded-sm border border-border p-2">
      {items.map((i) => (
        <li key={i.id}>
          <label className="flex items-start gap-2 text-xs">
            <input
              type="checkbox"
              className="mt-0.5"
              disabled={pending}
              checked={!disabled.has(i.id)}
              onChange={() =>
                run(() => setDisabled({ courseId, itemId: i.id, disabled: !disabled.has(i.id) }))
              }
            />
            <span className="min-w-0">
              <span className="font-mono">{i.key}</span> · d={i.difficulty}
              {i.paused ? " · paused" : ""}
              <span className="block truncate text-muted-foreground">{i.title ?? i.prompt}</span>
            </span>
          </label>
        </li>
      ))}
    </ul>
  )
}
