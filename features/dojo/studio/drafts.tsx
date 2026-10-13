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
  EmptyState,
  toast,
} from "@/design-system"
import { toErrorMessage } from "@/features/live/mutation-errors"

import { Pill, StudioHeader } from "./studio-ui"
import { TopicWorkbench } from "./topic-editor"
import { SketchLoader } from "../sketch-loader"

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
  const drafts = useQuery(api.dojo.studio.drafts.list, {})

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 py-8 sm:px-6">
      <StudioHeader
        back={{ href: "/studio/dojo", label: "Dojo Studio" }}
        title="Drafts"
        subtitle="Lessons and practice written by Claude. Review, edit, then accept into a course."
      />
      {drafts === undefined ? (
        <SketchLoader className="h-40" />
      ) : drafts.length === 0 ? (
        <EmptyState
          title="Nothing to review"
          description="Give Claude a lesson and sample exercises with the playdeck-dojo skill, or press Draft changes on a course topic. Drafts land here."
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
                  <span className="w-28 text-right">{when(draft.updatedAt)}</span>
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

/** Put a committed or discarded draft back into review. */
function ReopenButton({ draftId, label }: { draftId: Id<"dojoDrafts">; label: string }) {
  const setStatus = useMutation(api.dojo.studio.drafts.setStatus)
  const [pending, setPending] = useState(false)
  const [error, setError] = useState<string | null>(null)
  return (
    <>
      <Button
        size="sm"
        variant="outline"
        pending={pending}
        onClick={async () => {
          setPending(true)
          setError(null)
          try {
            await setStatus({ draftId, status: "draft" })
          } catch (err) {
            setError(toErrorMessage(err) ?? "Could not reopen the draft.")
          }
          setPending(false)
        }}
      >
        {label}
      </Button>
      {error ? <span className="text-xs text-destructive">{error}</span> : null}
    </>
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
        <SketchLoader className="h-[70vh]" />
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
          <AlertTitle>{draft.status === "committed" ? "Accepted" : "Discarded"}</AlertTitle>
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
                <ReopenButton draftId={draftId} label="Edit as draft" />
              </>
            ) : (
              <ReopenButton draftId={draftId} label="Back to review" />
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
  const [confirmRegrade, setConfirmRegrade] = useState(false)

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
  const regrade = result?.answerKeyChanges ?? []
  const ready = result != null && result.errors.length === 0 && (regrade.length === 0 || confirmRegrade)
  const courseTitle = courses?.find((c) => c.id === courseId)?.title ?? "the course"

  return (
    <section className="grid gap-4 rounded-sm border border-border p-4 lg:grid-cols-[minmax(0,18rem)_minmax(0,1fr)]">
      <div className="space-y-3">
        <label className="block space-y-1.5 text-sm">
          <span className="font-medium">Course</span>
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
              ? `Replaces “${draft.topicKey}” in the course and publishes it.`
              : `Adds “${draft.topicKey}” to the course and publishes it.`}
          </p>
        ) : null}
        {courseId && draft.acceptsWith.length > 0 ? (
          <p className="text-xs font-medium">
            Part of a split: accepting also accepts{" "}
            {draft.acceptsWith.map((d, i) => (
              <span key={d.id}>
                {i > 0 ? ", " : ""}
                <Link className="underline" href={`/studio/dojo/drafts/${d.id}`}>
                  {d.topicKey}
                </Link>
              </span>
            ))}
            , in one publish.
          </p>
        ) : null}
        {result && result.alsoPublishes.length > 0 ? (
          <p className="text-xs text-muted-foreground">
            Also publishes unpublished changes in: {result.alsoPublishes.join(", ")}.
          </p>
        ) : null}
        {regrade.length > 0 ? (
          <label className="flex items-start gap-2 text-xs font-medium">
            <input
              type="checkbox"
              className="mt-0.5"
              checked={confirmRegrade}
              onChange={(e) => setConfirmRegrade(e.target.checked)}
            />
            <span>
              Answer keys change on attempted items ({regrade.map((c) => c.key).join(", ")}). Re-grade{" "}
              {regrade.reduce((n, c) => n + c.attempts, 0)} attempts, then run the re-grade from the
              course&apos;s publish page.
            </span>
          </label>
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
              const { version, openDrafts } = await commit({
                draftId: draft.id,
                courseId,
                expectedHash: result.markdownHash,
                expectedSourceHashes: result.sourceHashes,
                confirmRegradeKeys: regrade.map((c) => c.key),
              })
              toast.success(`Published to ${courseTitle} (v${version})`)
              router.push(openDrafts > 0 ? "/studio/dojo/drafts" : "/studio/dojo")
            } catch (err) {
              setCommitError(toErrorMessage(err) ?? "Could not accept.")
              setCommitting(false)
            }
          }}
        >
          Accept and publish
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
          <Pill tone="good">Ready to publish</Pill>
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
