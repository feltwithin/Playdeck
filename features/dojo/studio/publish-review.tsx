"use client"

import Link from "next/link"
import { useCallback, useEffect, useState, useTransition } from "react"
import { useAction } from "convex/react"
import type { FunctionReturnType } from "convex/server"

import { api } from "@/convex/_generated/api"
import type { Doc } from "@/convex/_generated/dataModel"
import {
  Alert,
  AlertDescription,
  AlertTitle,
  Button,
  Skeleton,
  toast,
} from "@/design-system"
import type { CourseIssue } from "@/features/dojo/content/compile-course"
import type { EntityDiff } from "@/features/dojo/content/diff"
import { toErrorMessage } from "@/features/live/mutation-errors"

import { RegradePanel } from "./regrade-panel"
import { Pill, StudioHeader, useCourseBySlug } from "./studio-ui"

type Preview = FunctionReturnType<typeof api.dojo.studio.publish.previewPublish>

/** /studio/dojo/[slug]/publish (docs/dojo/studio.md §2.4). */
export function DojoPublishReview({ slug }: { slug: string }) {
  const course = useCourseBySlug(slug)
  if (course === undefined) {
    return (
      <div className="mx-auto w-full max-w-5xl space-y-4 px-4 py-8 sm:px-6">
        <Skeleton className="h-10 w-64" />
        <Skeleton className="h-64 w-full" />
      </div>
    )
  }
  if (course === null) {
    return (
      <div className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6">
        <Alert variant="error">
          <AlertTitle>Course not found</AlertTitle>
        </Alert>
      </div>
    )
  }
  return <Review course={course} />
}

function Review({ course }: { course: Doc<"dojoCourses"> }) {
  const previewPublish = useAction(api.dojo.studio.publish.previewPublish)
  const publish = useAction(api.dojo.studio.publish.publish)
  const [preview, setPreview] = useState<Preview | null>(null)
  const [loadError, setLoadError] = useState<string | null>(null)
  const [confirmRegrade, setConfirmRegrade] = useState(false)
  const [checking, startCheck] = useTransition()
  const [publishing, startPublish] = useTransition()

  const check = useCallback(() => {
    startCheck(async () => {
      try {
        setPreview(await previewPublish({ courseId: course._id }))
        setConfirmRegrade(false)
        setLoadError(null)
      } catch (err) {
        setLoadError(toErrorMessage(err) ?? "Could not compile the course.")
      }
    })
  }, [previewPublish, course._id])

  useEffect(() => {
    check()
  }, [check])

  const doPublish = () => {
    if (!preview) return
    startPublish(async () => {
      try {
        const result = await publish({
          courseId: course._id,
          expectedSourceHashes: preview.sourceHashes,
          confirmRegradeKeys: attemptedKeys.map((c) => c.key),
        })
        toast.success(result.changed ? `Published version ${result.version}` : "Nothing changed; already up to date")
      } catch (err) {
        toast.error(toErrorMessage(err) ?? "Publish failed.")
      }
      check()
    })
  }

  const diff = preview?.diff ?? null
  const attemptedKeys = preview?.answerKeyChanges ?? []
  const blocked =
    !preview ||
    preview.errors.length > 0 ||
    !diff ||
    (attemptedKeys.length > 0 && !confirmRegrade)
  const upToDate = !!diff?.isEmpty && course.publishedVersion > 0

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 py-8 sm:px-6">
      <StudioHeader
        back={{ href: `/studio/dojo/${course.slug}`, label: course.title }}
        title="Review & publish"
        subtitle={
          course.publishedVersion > 0
            ? `Live version: ${course.publishedVersion}`
            : "This course has never been published."
        }
        actions={
          <>
            <Button type="button" variant="outline" onClick={check} disabled={checking || publishing}>
              {checking ? "Checking…" : "Check again"}
            </Button>
            <Button type="button" onClick={doPublish} disabled={blocked || upToDate || checking || publishing}>
              {publishing ? "Publishing…" : "Publish"}
            </Button>
          </>
        }
      />

      {loadError ? (
        <Alert variant="error">
          <AlertTitle>Could not compile</AlertTitle>
          <AlertDescription>{loadError}</AlertDescription>
        </Alert>
      ) : null}

      <RegradePanel courseId={course._id} />

      {!preview ? (
        <Skeleton className="h-64 w-full" />
      ) : (
        <>
          {preview.errors.length > 0 ? (
            <Alert variant="error">
              <AlertTitle>{preview.errors.length} errors block publishing</AlertTitle>
              <AlertDescription>
                <IssueGroups issues={preview.errors} slug={course.slug} />
              </AlertDescription>
            </Alert>
          ) : upToDate ? (
            <Alert variant="success">
              <AlertDescription>Everything is published. There is nothing new to publish.</AlertDescription>
            </Alert>
          ) : null}

          {diff ? (
            <section className="space-y-3">
              <h2 className="font-display text-lg font-medium">Changes</h2>
              <div className="grid gap-3 sm:grid-cols-2">
                <DiffCard label="Topics" diff={diff.topics} />
                <DiffCard label="Knowledge points" diff={diff.kps} />
                <DiffCard label="Lessons" diff={diff.lessons} />
                <DiffCard label="Practice items" diff={diff.items} />
              </div>
            </section>
          ) : null}

          {diff && diff.answerKeyChanges.length > 0 ? (
            <Alert variant="warning">
              <AlertTitle>
                {attemptedKeys.length > 0
                  ? `${attemptedKeys.length} changed answer ${attemptedKeys.length === 1 ? "key has" : "keys have"} student attempts`
                  : `Answer keys change on ${diff.answerKeyChanges.length} items`}
              </AlertTitle>
              <AlertDescription>
                {attemptedKeys.length > 0 ? (
                  <>
                    <ul className="list-disc pl-5">
                      {attemptedKeys.map((c) => (
                        <li key={c.key}>
                          {c.key}: {c.attempts}
                          {c.attempts >= 2000 ? "+" : ""} attempts
                        </li>
                      ))}
                    </ul>
                    <label className="mt-2 flex items-start gap-2 text-sm font-medium">
                      <input
                        type="checkbox"
                        className="mt-1"
                        checked={confirmRegrade}
                        onChange={(e) => setConfirmRegrade(e.target.checked)}
                      />
                      <span>
                        Re-grade {attemptedKeys.reduce((n, c) => n + c.attempts, 0)} attempts and
                        replay the affected students
                      </span>
                    </label>
                    <p className="mt-1 text-xs">
                      After publishing, run the re-grade below. Students whose answer turns out
                      right are told.
                    </p>
                  </>
                ) : (
                  <>
                    <p>{diff.answerKeyChanges.join(", ")}</p>
                    <p className="mt-1 text-xs">No student has attempted these items, so nothing needs re-grading.</p>
                  </>
                )}
              </AlertDescription>
            </Alert>
          ) : null}

          {diff && diff.prerequisiteChanges.length > 0 ? (
            <Alert variant="info">
              <AlertTitle>Prerequisites change for {diff.prerequisiteChanges.length} KPs</AlertTitle>
              <AlertDescription>
                {diff.prerequisiteChanges.join(", ")}. Existing student progress is kept.
              </AlertDescription>
            </Alert>
          ) : null}

          {preview.warnings.length > 0 ? (
            <section className="space-y-2">
              <h2 className="font-display text-lg font-medium">Warnings ({preview.warnings.length})</h2>
              <IssueGroups issues={preview.warnings} slug={course.slug} />
            </section>
          ) : null}
        </>
      )}
    </div>
  )
}

function DiffCard({ label, diff }: { label: string; diff: EntityDiff }) {
  const rows: [string, string[], "good" | "warn" | "bad"][] = [
    ["Added", diff.added, "good"],
    ["Changed", diff.changed, "warn"],
    ["Retired", diff.retired, "bad"],
  ]
  return (
    <div className="space-y-2 rounded-sm border border-border p-3">
      <div className="flex items-baseline justify-between gap-2">
        <h3 className="text-sm font-semibold">{label}</h3>
        <span className="text-xs text-muted-foreground">{diff.unchanged} unchanged</span>
      </div>
      {rows.map(([name, keys, tone]) =>
        keys.length > 0 ? (
          <details key={name} className="text-sm">
            <summary className="cursor-pointer">
              <Pill tone={tone}>
                {name} {keys.length}
              </Pill>
            </summary>
            <p className="mt-1 text-xs break-words text-muted-foreground">{keys.join(", ")}</p>
          </details>
        ) : null
      )}
      {rows.every(([, keys]) => keys.length === 0) ? (
        <p className="text-xs text-muted-foreground">No changes.</p>
      ) : null}
    </div>
  )
}

function IssueGroups({ issues, slug }: { issues: CourseIssue[]; slug: string }) {
  const groups = new Map<string, CourseIssue[]>()
  for (const issue of issues) {
    const list = groups.get(issue.topicKey) ?? []
    list.push(issue)
    groups.set(issue.topicKey, list)
  }
  return (
    <div className="space-y-3">
      {[...groups].map(([topicKey, list]) => (
        <div key={topicKey || "course"} className="space-y-1">
          <h3 className="text-sm font-semibold">{topicKey || "Course"}</h3>
          <ul className="space-y-0.5 text-sm">
            {list.map((issue, i) => (
              <li key={i} className="flex gap-2">
                {topicKey ? (
                  <Link
                    href={`/studio/dojo/${slug}/content/${topicKey}?line=${issue.line}`}
                    className="shrink-0 underline-offset-2 hover:underline"
                  >
                    line {issue.line}
                  </Link>
                ) : null}
                <span>{issue.message}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}
