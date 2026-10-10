"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useCallback, useEffect, useState } from "react"
import { useAction, useMutation, useQuery } from "convex/react"

import { api } from "@/convex/_generated/api"
import type { Id } from "@/convex/_generated/dataModel"
import {
  Alert,
  AlertDescription,
  AlertTitle,
  Button,
  buttonVariants,
  cn,
  EmptyState,
  Skeleton,
} from "@/design-system"
import { toErrorMessage } from "@/features/live/mutation-errors"

import { Pill, StudioHeader } from "./studio-ui"
import { TopicWorkbench } from "./topic-editor"

type Status = "draft" | "committed" | "discarded"

const STATUS_TABS: [Status, string][] = [
  ["draft", "In review"],
  ["committed", "Committed"],
  ["discarded", "Discarded"],
]

function when(iso: string) {
  return new Date(iso).toLocaleString(undefined, {
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
  })
}

/** /studio/dojo/drafts: topics the playdeck-dojo skill uploaded for review. */
export function DojoDraftsPage() {
  const [status, setStatus] = useState<Status>("draft")
  const drafts = useQuery(api.dojo.studio.drafts.list, { status })

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 py-8 sm:px-6">
      <StudioHeader
        back={{ href: "/studio/dojo", label: "Dojo Studio" }}
        title="Drafts"
        subtitle="Lessons and practice written by Claude. Review, edit, then commit to a course."
      />
      <div role="tablist" className="flex gap-1 self-start rounded-sm border border-border bg-muted/40 p-1">
        {STATUS_TABS.map(([id, label]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={status === id}
            onClick={() => setStatus(id)}
            className={cn(
              "rounded-sm px-3 py-1.5 text-sm",
              status === id
                ? "bg-background font-medium shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            {label}
          </button>
        ))}
      </div>
      {drafts === undefined ? (
        <Skeleton className="h-40 w-full" />
      ) : drafts.length === 0 ? (
        <EmptyState
          title={status === "draft" ? "Nothing to review" : "None yet"}
          description={
            status === "draft"
              ? "Give Claude a lesson and sample exercises with the playdeck-dojo skill. Its drafts land here."
              : undefined
          }
        />
      ) : (
        <ul className="divide-y divide-border overflow-hidden rounded-sm border border-border">
          {drafts.map((draft) => (
            <li key={draft.id}>
              <Link
                href={`/studio/dojo/drafts/${draft.id}`}
                className="flex flex-col gap-1 px-4 py-3 hover:bg-muted/40 sm:flex-row sm:items-center sm:gap-4"
              >
                <div className="min-w-0 flex-1">
                  <div className="truncate font-medium">{draft.title}</div>
                  <div className="text-xs text-muted-foreground">
                    <span className="font-mono">{draft.topicKey}</span>
                    {" · "}
                    {draft.course ? draft.course.title : "No course yet"}
                  </div>
                </div>
                <div className="flex items-center gap-3 text-xs text-muted-foreground tabular-nums">
                  <span>{draft.kpCount} KPs</span>
                  <span>{draft.lessonCount} lessons</span>
                  <span>{draft.itemCount} items</span>
                  <span className="w-28 text-right">{when(draft.committedAt ?? draft.updatedAt)}</span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

/** Link + count for the Studio home header. */
export function DraftsLink() {
  const count = useQuery(api.dojo.studio.drafts.openCount, {})
  return (
    <Link href="/studio/dojo/drafts" className={buttonVariants({ variant: "outline" })}>
      Drafts
      {count ? (
        <span className="ml-1.5 rounded-full bg-primary px-1.5 text-xs leading-5 text-primary-foreground tabular-nums">
          {count}
        </span>
      ) : null}
    </Link>
  )
}

// ---------------------------------------------------------------------------
// Review one draft
// ---------------------------------------------------------------------------

export function DojoDraftReview({ draftId }: { draftId: Id<"dojoDrafts"> }) {
  const draft = useQuery(api.dojo.studio.drafts.get, { draftId })
  const save = useMutation(api.dojo.studio.drafts.save)
  const setStatus = useMutation(api.dojo.studio.drafts.setStatus)
  const router = useRouter()
  // Bumped after each autosave so the dependency check reruns on saved text.
  const [savedRev, setSavedRev] = useState(0)
  const onSaved = useCallback(() => setSavedRev((n) => n + 1), [])
  const saveMarkdown = useCallback(
    (markdown: string) => save({ draftId, markdown }),
    [save, draftId]
  )

  if (draft === undefined) {
    return (
      <div className="mx-auto w-full max-w-7xl space-y-4 px-4 py-6">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-[70vh] w-full" />
      </div>
    )
  }
  if (draft === null) {
    return (
      <div className="mx-auto w-full max-w-4xl px-4 py-6">
        <Alert variant="error">
          <AlertTitle>Draft not found</AlertTitle>
          <AlertDescription>
            <Link href="/studio/dojo/drafts" className="underline">
              Back to drafts
            </Link>
          </AlertDescription>
        </Alert>
      </div>
    )
  }
  if (draft.status !== "draft") {
    return (
      <div className="mx-auto flex w-full max-w-4xl flex-col gap-4 px-4 py-6">
        <StudioHeader back={{ href: "/studio/dojo/drafts", label: "Drafts" }} title={draft.title} />
        <Alert>
          <AlertTitle>{draft.status === "committed" ? "Committed" : "Discarded"}</AlertTitle>
          <AlertDescription className="flex flex-wrap items-center gap-3">
            {draft.status === "committed" && draft.course ? (
              <>
                <span>
                  Now the “{draft.topicKey}” topic of {draft.course.title}.
                </span>
                <Link
                  href={`/studio/dojo/${draft.course.slug}/content/${draft.topicKey}`}
                  className={buttonVariants({ variant: "outline", size: "sm" })}
                >
                  Open topic
                </Link>
              </>
            ) : (
              <Button
                size="sm"
                variant="outline"
                onClick={() => setStatus({ draftId, status: "draft" })}
              >
                Back to review
              </Button>
            )}
          </AlertDescription>
        </Alert>
      </div>
    )
  }

  return (
    <TopicWorkbench
      key={draft.id}
      initialMarkdown={draft.markdown}
      save={saveMarkdown}
      onSaved={onSaved}
      back={{ href: "/studio/dojo/drafts", label: "Drafts" }}
      title={
        <span className="flex flex-wrap items-baseline gap-2">
          {draft.title}
          <span className="font-mono text-sm text-muted-foreground">{draft.topicKey}</span>
        </span>
      }
      actions={
        <Button
          variant="outline"
          onClick={async () => {
            await setStatus({ draftId, status: "discarded" })
            router.push("/studio/dojo/drafts")
          }}
        >
          Discard
        </Button>
      }
      aside={<CommitPanel draft={draft} savedRev={savedRev} />}
    />
  )
}

type Draft = NonNullable<typeof api.dojo.studio.drafts.get._returnType>
type Check = typeof api.dojo.studio.drafts.check._returnType

function CommitPanel({ draft, savedRev }: { draft: Draft; savedRev: number }) {
  const courses = useQuery(api.dojo.studio.drafts.targetCourses, {})
  const setCourse = useMutation(api.dojo.studio.drafts.setCourse)
  const runCheck = useAction(api.dojo.studio.drafts.check)
  const commit = useAction(api.dojo.studio.drafts.commit)
  const router = useRouter()
  const courseId = draft.course?.id ?? null

  const checkKey = courseId ? `${courseId}:${savedRev}` : null
  const [check, setCheck] = useState<{ key: string; result?: Check; error?: string } | null>(null)
  const [committing, setCommitting] = useState(false)
  const [commitError, setCommitError] = useState<string | null>(null)

  useEffect(() => {
    if (!courseId || !checkKey) return
    let cancelled = false
    runCheck({ draftId: draft.id, courseId })
      .then((result) => {
        if (!cancelled) setCheck({ key: checkKey, result })
      })
      .catch((err: unknown) => {
        if (!cancelled) setCheck({ key: checkKey, error: toErrorMessage(err) ?? "Check failed." })
      })
    return () => {
      cancelled = true
    }
  }, [checkKey, courseId, draft.id, runCheck])

  const current = check && check.key === checkKey ? check : null
  const result = current?.result
  const ready = result != null && result.errors.length === 0

  return (
    <section className="grid gap-4 rounded-sm border border-border p-4 lg:grid-cols-[minmax(0,18rem)_minmax(0,1fr)]">
      <div className="space-y-3">
        <label className="block space-y-1.5 text-sm">
          <span className="font-medium">Commit to</span>
          <select
            className="block h-9 w-full rounded-sm border border-border bg-background px-2 text-sm"
            value={courseId ?? ""}
            onChange={(e) => {
              const id = e.target.value as Id<"dojoCourses">
              if (id) void setCourse({ draftId: draft.id, courseId: id })
            }}
          >
            <option value="" disabled>
              Pick a course…
            </option>
            {courses?.map((c) => (
              <option key={c.id} value={c.id}>
                {c.title} ({c.slug})
              </option>
            ))}
          </select>
        </label>
        {courseId ? (
          <p className="text-xs text-muted-foreground">
            {draft.replaces
              ? `Replaces the course's “${draft.topicKey}” source. Published content changes only when you publish.`
              : `Adds “${draft.topicKey}” as a new topic. Nothing is live until you publish.`}
          </p>
        ) : null}
        <Button
          className="w-full"
          disabled={!ready || committing || !courseId}
          pending={committing}
          onClick={async () => {
            if (!courseId || !result) return
            setCommitting(true)
            setCommitError(null)
            try {
              const { slug } = await commit({
                draftId: draft.id,
                courseId,
                expectedHash: result.markdownHash,
              })
              router.push(`/studio/dojo/${slug}/publish`)
            } catch (err) {
              setCommitError(toErrorMessage(err) ?? "Could not commit.")
              setCommitting(false)
            }
          }}
        >
          Commit and review publish
        </Button>
        {commitError ? <p className="text-xs text-destructive">{commitError}</p> : null}
        {draft.sourceNotes ? (
          <details className="text-xs text-muted-foreground">
            <summary className="cursor-pointer">Written from</summary>
            <p className="mt-1 whitespace-pre-wrap">{draft.sourceNotes}</p>
          </details>
        ) : null}
      </div>

      <div className="min-w-0 space-y-3 text-sm">
        {!courseId ? (
          <p className="text-muted-foreground">Pick a course to check prerequisites against it.</p>
        ) : current === null ? (
          <p className="text-muted-foreground">Checking against the course…</p>
        ) : current.error ? (
          <p className="text-destructive">{current.error}</p>
        ) : result ? (
          <CheckResult result={result} />
        ) : null}
      </div>
    </section>
  )
}

function CheckResult({ result }: { result: Check }) {
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        {result.errors.length === 0 ? (
          <Pill tone="good">Ready to commit</Pill>
        ) : (
          <Pill tone="bad">
            {result.errors.length} {result.errors.length === 1 ? "error" : "errors"}
          </Pill>
        )}
        {result.warnings.length > 0 ? (
          <Pill tone="warn">
            {result.warnings.length} {result.warnings.length === 1 ? "warning" : "warnings"}
          </Pill>
        ) : null}
        {result.diff ? (
          <span className="text-xs text-muted-foreground tabular-nums">
            On publish: +{result.diff.added} added · {result.diff.changed} changed · {result.diff.retired} retired
          </span>
        ) : null}
      </div>

      {result.errors.length > 0 ? (
        <ul className="space-y-1 text-xs text-destructive">
          {result.errors.slice(0, 6).map((e, i) => (
            <li key={i}>
              {e.topicKey ? <span className="font-mono">{e.topicKey}</span> : null}
              {e.line ? `:${e.line}` : ""} {e.message}
            </li>
          ))}
          {result.errors.length > 6 ? <li>…and {result.errors.length - 6} more</li> : null}
        </ul>
      ) : null}

      {result.kps.length > 0 ? (
        <div className="space-y-1.5">
          <h3 className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
            Skill tree
          </h3>
          <ul className="space-y-1.5">
            {result.kps.map((kp) => (
              <li key={kp.key} className="flex flex-wrap items-center gap-1.5">
                <span className="font-medium">{kp.title}</span>
                <Pill tone={kp.isNew ? "good" : "neutral"}>{kp.isNew ? "new" : "existing"}</Pill>
                {kp.prerequisites.length === 0 ? (
                  <span className="text-xs text-muted-foreground">no prerequisites</span>
                ) : (
                  <>
                    <span className="text-xs text-muted-foreground">needs</span>
                    {kp.prerequisites.map((pre) => (
                      <span
                        key={pre.key}
                        className="rounded-sm bg-muted px-1.5 py-0.5 text-xs"
                        title={pre.key}
                      >
                        {pre.title}
                        <span className="text-muted-foreground">
                          {pre.inDraft ? " · this draft" : ` · ${pre.topicKey}`}
                        </span>
                      </span>
                    ))}
                  </>
                )}
              </li>
            ))}
          </ul>
          {result.dependents.length > 0 ? (
            <p className="text-xs text-muted-foreground">
              Built on by:{" "}
              {result.dependents.map((d) => `${d.title} (${d.topicKey})`).join(", ")}
            </p>
          ) : null}
        </div>
      ) : null}

      {result.warnings.length > 0 ? (
        <details className="text-xs text-muted-foreground">
          <summary className="cursor-pointer">Warnings</summary>
          <ul className="mt-1 space-y-0.5">
            {result.warnings.map((w, i) => (
              <li key={i}>
                {w.line ? `Line ${w.line}: ` : ""}
                {w.message}
              </li>
            ))}
          </ul>
        </details>
      ) : null}
    </div>
  )
}
