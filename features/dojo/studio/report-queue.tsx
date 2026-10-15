"use client"

import Link from "next/link"
import { useMutation, useQuery } from "convex/react"
import type { FunctionReturnType } from "convex/server"
import { useState, useTransition } from "react"

import { api } from "@/convex/_generated/api"
import type { Doc, Id } from "@/convex/_generated/dataModel"
import {
  Alert,
  AlertTitle,
  Button,
  EmptyState,
  Textarea,
  buttonVariants,
  toast,
} from "@/design-system"
import { toErrorMessage } from "@/features/live/mutation-errors"

import { Pill, StudioHeader, useCourseBySlug } from "./studio-ui"
import { SketchLoader } from "../sketch-loader"

type Group = FunctionReturnType<
  typeof api.dojo.studio.reports.listReportGroups
>[number]

const CATEGORY: Record<string, string> = {
  wrong_answer_key: "Answer key",
  typo: "Typo",
  unclear: "Unclear",
  broken_display: "Display",
  other: "Other",
}

/** /studio/dojo/[slug]/reports (docs/dojo/studio.md §2.6). */
export function DojoReportQueue({ slug }: { slug: string }) {
  const course = useCourseBySlug(slug)
  if (course === undefined) {
    return (
      <div className="mx-auto w-full max-w-5xl space-y-4 px-4 py-8 sm:px-6">
        <SketchLoader className="h-64" />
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
  return <Queue course={course} />
}

function Queue({ course }: { course: Doc<"dojoCourses"> }) {
  const [status, setStatus] = useState<"open" | "accepted">("open")
  const groups = useQuery(api.dojo.studio.reports.listReportGroups, {
    courseId: course._id,
    status,
  })
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 py-8 sm:px-6">
      <StudioHeader
        back={{ href: `/studio/dojo/${course.slug}`, label: course.title }}
        title="Reports"
        subtitle="Students flag questions and lesson steps here. Accept to fix it in the editor; a publish that changes it closes the report."
      />
      <div role="tablist" aria-label="Report status" className="flex gap-1 border-b border-border">
        {(["open", "accepted"] as const).map((s) => (
          <button
            key={s}
            type="button"
            role="tab"
            aria-selected={status === s}
            onClick={() => setStatus(s)}
            className={`-mb-px border-b-2 px-3 py-2 text-sm font-medium ${
              status === s
                ? "border-foreground text-foreground"
                : "border-transparent text-muted-foreground"
            }`}
          >
            {s === "open" ? "Open" : "Accepted, waiting for a fix"}
          </button>
        ))}
      </div>

      {groups === undefined ? (
        <SketchLoader className="h-40" />
      ) : groups.length === 0 ? (
        <EmptyState
          title={status === "open" ? "No open reports" : "Nothing waiting for a fix"}
          description="You're all caught up."
        />
      ) : (
        <ul className="space-y-4">
          {groups.map((g) => (
            <GroupCard key={g.key} course={course} group={g} status={status} />
          ))}
        </ul>
      )}
    </div>
  )
}

function GroupCard({
  course,
  group,
  status,
}: {
  course: Doc<"dojoCourses">
  group: Group
  status: "open" | "accepted"
}) {
  const resolve = useMutation(api.dojo.studio.reports.resolveReports)
  const setItemStatus = useMutation(api.dojo.studio.reports.setItemStatus)
  const [pending, startTransition] = useTransition()
  const [rejecting, setRejecting] = useState(false)
  const [note, setNote] = useState("")
  const ids = group.reports.map((r) => r.id as Id<"dojoReports">)
  const { subject } = group

  const run = (fn: () => Promise<unknown>, done: string, after?: () => void) =>
    startTransition(async () => {
      try {
        await fn()
        toast.success(done)
        after?.()
      } catch (err) {
        toast.error(toErrorMessage(err) ?? "Something went wrong.")
      }
    })

  const editorHref = subject.topicKey
    ? `/studio/dojo/${course.slug}/content/${subject.topicKey}`
    : null
  const pct =
    subject.stats && subject.stats.attempts > 0
      ? Math.round((subject.stats.correct / subject.stats.attempts) * 100)
      : null

  return (
    <li className="space-y-3 rounded-sm border border-border p-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0 space-y-1">
          <h2 className="font-medium">{subject.title}</h2>
          {subject.preview ? (
            <p className="text-sm text-muted-foreground">{subject.preview}</p>
          ) : null}
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          <Pill tone={group.count >= 3 ? "bad" : "warn"}>
            {group.count} {group.count === 1 ? "report" : "reports"}
          </Pill>
          {subject.pausedByReports ? <Pill tone="bad">auto-paused</Pill> : null}
          {subject.paused && !subject.pausedByReports ? <Pill tone="warn">paused</Pill> : null}
          {pct !== null ? (
            <Pill>
              {pct}% correct of {subject.stats!.attempts}
            </Pill>
          ) : null}
        </div>
      </div>

      <ul className="space-y-2">
        {group.reports.map((r) => (
          <li key={r.id} className="rounded-sm bg-muted/50 px-3 py-2 text-sm">
            <div className="flex flex-wrap items-center gap-2">
              <Pill>{CATEGORY[r.category] ?? r.category}</Pill>
              <span className="text-xs text-muted-foreground">
                v{r.publishedVersion} · {new Date(r.createdAtMs).toLocaleDateString()}
              </span>
              {r.response ? (
                <span className="text-xs text-muted-foreground">
                  answered{" "}
                  <code>
                    {r.response.kind === "option"
                      ? `option ${r.response.index + 1}`
                      : r.response.kind === "options"
                        ? `options ${r.response.indices.map((i) => i + 1).join(", ")}`
                        : JSON.stringify(r.response.value)}
                  </code>
                  {r.attemptCorrect === false ? ", marked wrong" : ""}
                </span>
              ) : null}
            </div>
            {r.message ? <p className="mt-1">“{r.message}”</p> : null}
          </li>
        ))}
      </ul>

      {rejecting ? (
        <div className="space-y-2">
          <Textarea
            rows={2}
            maxLength={500}
            placeholder="Why it stays as is (the students see this)"
            value={note}
            onChange={(e) => setNote(e.target.value)}
          />
          <div className="flex gap-2">
            <Button
              type="button"
              size="sm"
              disabled={pending || note.trim().length === 0}
              onClick={() =>
                run(
                  () =>
                    resolve({
                      courseId: course._id,
                      reportIds: ids,
                      resolution: "rejected",
                      note,
                    }),
                  "Rejected",
                  () => setRejecting(false)
                )
              }
            >
              Send
            </Button>
            <Button type="button" size="sm" variant="outline" onClick={() => setRejecting(false)}>
              Cancel
            </Button>
          </div>
        </div>
      ) : (
        <div className="flex flex-wrap gap-2">
          {status === "open" ? (
            <>
              <Button
                type="button"
                size="sm"
                disabled={pending}
                onClick={() =>
                  run(
                    () =>
                      resolve({
                        courseId: course._id,
                        reportIds: ids,
                        resolution: "accepted",
                      }),
                    "Accepted. Fix it in the editor and publish."
                  )
                }
              >
                Accept
              </Button>
              <Button
                type="button"
                size="sm"
                variant="outline"
                disabled={pending}
                onClick={() => setRejecting(true)}
              >
                Reject
              </Button>
              <Button
                type="button"
                size="sm"
                variant="outline"
                disabled={pending}
                onClick={() =>
                  run(
                    () =>
                      resolve({
                        courseId: course._id,
                        reportIds: ids,
                        resolution: "duplicate",
                      }),
                    "Marked as duplicate"
                  )
                }
              >
                Duplicate
              </Button>
            </>
          ) : null}
          {editorHref ? (
            <Link
              href={editorHref}
              className={buttonVariants({ variant: "outline", size: "sm" })}
            >
              Open in editor
            </Link>
          ) : null}
          {subject.itemId && subject.paused ? (
            <Button
              type="button"
              size="sm"
              variant="outline"
              disabled={pending}
              onClick={() =>
                run(
                  () => setItemStatus({ itemId: subject.itemId!, status: "active" }),
                  "Question is being served again"
                )
              }
            >
              Unpause
            </Button>
          ) : null}
          {subject.itemId && !subject.paused ? (
            <Button
              type="button"
              size="sm"
              variant="outline"
              disabled={pending}
              onClick={() =>
                run(
                  () => setItemStatus({ itemId: subject.itemId!, status: "paused" }),
                  "Question paused"
                )
              }
            >
              Pause
            </Button>
          ) : null}
        </div>
      )}
    </li>
  )
}
