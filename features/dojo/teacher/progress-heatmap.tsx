"use client"

import { useMutation, useQuery } from "convex/react"
import { useMemo, useState } from "react"

import { api } from "@/convex/_generated/api"
import type { Id } from "@/convex/_generated/dataModel"
import {
  Button,
  cn,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  EmptyState,
} from "@/design-system"
import { formatRelativeTimeShort } from "@/lib/format-relative-time"

import { usePolledHeatmap } from "./use-polled-heatmap"
import { agoFromMs, useRun } from "./use-run"
import { SketchLoader } from "../sketch-loader"

type Props = { classId: Id<"classes">; courseId: Id<"dojoCourses"> }
type Sort = "name" | "last" | "passed"

const STATUS_CLASS: Record<string, string> = {
  passed: "bg-emerald-500",
  learning: "bg-sky-500",
  relearning: "bg-sky-500",
  needs_lesson: "bg-amber-500",
  not_started: "bg-muted",
}
const STATUS_LABEL: Record<string, string> = {
  passed: "Passed",
  learning: "In progress",
  relearning: "Refreshing",
  needs_lesson: "Needs lesson",
  not_started: "Not started",
}

/** studio.md §3.4: students × skills, plus the student drawer. */
export function ProgressHeatmap({ classId, courseId }: Props) {
  const columns = useQuery(api.dojo.teacher.progress.heatmapColumns, { classId, courseId })
  const { results, status, loadMore, error } = usePolledHeatmap(classId, courseId)
  const [sort, setSort] = useState<Sort>("name")
  const [topic, setTopic] = useState<string>("all")
  const [open, setOpen] = useState<{ uid: string; name: string } | null>(null)

  const cols = useMemo(
    () =>
      (columns ?? [])
        .filter((t) => topic === "all" || t.id === topic)
        .flatMap((t) => t.kps.map((k) => ({ ...k, topicTitle: t.title }))),
    [columns, topic]
  )
  const rows = useMemo(() => {
    const r = [...results]
    if (sort === "name") r.sort((a, b) => a.name.localeCompare(b.name))
    if (sort === "last") r.sort((a, b) => (b.lastActiveMs ?? 0) - (a.lastActiveMs ?? 0))
    if (sort === "passed") r.sort((a, b) => b.passedCount - a.passedCount)
    return r
  }, [results, sort])

  if (status === "LoadingFirstPage" && error) {
    return <EmptyState title="Couldn't load progress" description={error.message} />
  }
  if (columns === undefined || status === "LoadingFirstPage") {
    return <SketchLoader className="h-48" />
  }
  if (cols.length === 0 && topic === "all") {
    return <EmptyState title="Nothing enabled" description="Every skill in this course is turned off." />
  }
  if (rows.length === 0) {
    return <EmptyState title="No students yet" description="Share the class join code." />
  }

  function exportCsv() {
    const esc = (s: string) => `"${s.replaceAll('"', '""')}"`
    const header = ["Student", "Last active", ...cols.map((c) => c.title)]
    const lines = rows.map((r) => [
      r.name,
      r.lastActiveMs ? new Date(r.lastActiveMs).toISOString() : "",
      ...cols.map((c) => STATUS_LABEL[r.cells[c.id]?.status ?? "not_started"]),
    ])
    const csv = [header, ...lines].map((l) => l.map(esc).join(",")).join("\n")
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }))
    const a = document.createElement("a")
    a.href = url
    a.download = "dojo-progress.csv"
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <section className="space-y-3">
      <div className="flex flex-wrap items-center gap-3 text-sm">
        <label className="flex items-center gap-2">
          <span className="text-muted-foreground">Sort</span>
          <select
            className="rounded-sm border border-border bg-background px-2 py-1"
            value={sort}
            onChange={(e) => setSort(e.target.value as Sort)}
          >
            <option value="name">Name</option>
            <option value="last">Last active</option>
            <option value="passed">Skills passed</option>
          </select>
        </label>
        <label className="flex items-center gap-2">
          <span className="text-muted-foreground">Topic</span>
          <select
            className="rounded-sm border border-border bg-background px-2 py-1"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
          >
            <option value="all">All</option>
            {columns.map((t) => (
              <option key={t.id} value={t.id}>
                {t.title}
              </option>
            ))}
          </select>
        </label>
        <Button type="button" variant="outline" size="sm" className="ml-auto" onClick={exportCsv}>
          Export CSV
        </Button>
      </div>

      <div className="overflow-x-auto rounded-sm border border-border">
        <table className="min-w-full border-collapse text-sm">
          <thead>
            <tr className="border-b border-border text-left">
              <th className="sticky left-0 bg-background px-3 py-2 font-medium">Student</th>
              {cols.map((c) => (
                <th
                  key={c.id}
                  title={`${c.topicTitle}: ${c.title}`}
                  className="max-w-24 truncate px-1.5 py-2 text-xs font-medium text-muted-foreground"
                >
                  {c.title}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.uid} className="border-b border-border last:border-0">
                <th className="sticky left-0 bg-background px-3 py-1.5 text-left font-medium">
                  <button
                    type="button"
                    className="max-w-48 truncate text-left underline-offset-4 hover:underline"
                    onClick={() => setOpen({ uid: r.uid, name: r.name })}
                  >
                    {r.name}
                  </button>
                  <span className="block text-xs font-normal text-muted-foreground tabular-nums">
                    {r.lastActiveMs ? agoFromMs(r.lastActiveMs) : "no activity"}
                  </span>
                </th>
                {cols.map((c) => {
                  const cell = r.cells[c.id]
                  const status = cell?.status ?? "not_started"
                  return (
                    <td key={c.id} className="px-1.5 py-1.5">
                      <span
                        role="img"
                        aria-label={`${STATUS_LABEL[status]}${cell ? `, ${Math.round(cell.pPass * 100)}%` : ""}`}
                        className={cn("block h-5 w-full min-w-6 rounded-sm", STATUS_CLASS[status])}
                        style={{ opacity: cell ? 0.25 + 0.75 * cell.pPass : 0.4 }}
                      />
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {status === "CanLoadMore" ? (
        <Button type="button" variant="outline" size="sm" onClick={loadMore}>
          Load more students
        </Button>
      ) : null}

      {open ? (
        <StudentDrawer
          classId={classId}
          courseId={courseId}
          student={open}
          onClose={() => setOpen(null)}
        />
      ) : null}
    </section>
  )
}

type OverrideAction = "mark_passed" | "reset" | "dismiss_lesson"
const OVERRIDE_COPY: Record<OverrideAction, { label: string; confirm: string }> = {
  mark_passed: { label: "Mark passed", confirm: "Mark this skill as passed for this student?" },
  reset: { label: "Reset skill", confirm: "Reset this skill? Their progress on it starts over." },
  dismiss_lesson: { label: "Dismiss lesson offer", confirm: "Dismiss the lesson offered on this skill?" },
}

function StudentDrawer({
  classId,
  courseId,
  student,
  onClose,
}: Props & { student: { uid: string; name: string }; onClose: () => void }) {
  const [kpId, setKpId] = useState<Id<"dojoKps"> | undefined>()
  const detail = useQuery(api.dojo.teacher.progress.studentDetail, {
    classId,
    courseId,
    studentUid: student.uid,
    kpId,
  })
  const markPassed = useMutation(api.dojo.teacher.overrides.markPassed)
  const resetKp = useMutation(api.dojo.teacher.overrides.resetKp)
  const dismiss = useMutation(api.dojo.teacher.overrides.dismissLesson)
  const { run, pending } = useRun()
  const [confirming, setConfirming] = useState<OverrideAction | null>(null)

  const selected = detail?.kps.find((k) => k.id === kpId)

  function apply(action: OverrideAction) {
    if (!kpId) return
    const args = { classId, courseId, studentUid: student.uid, kpId }
    const fn = { mark_passed: markPassed, reset: resetKp, dismiss_lesson: dismiss }[action]
    run(() => fn(args), `${OVERRIDE_COPY[action].label}: done`, () => setConfirming(null))
  }

  return (
    <Dialog open onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>{student.name}</DialogTitle>
          <DialogDescription>Pick a skill to see its attempts and apply an override.</DialogDescription>
        </DialogHeader>
        {detail === undefined ? (
          <SketchLoader className="h-40" />
        ) : detail === null ? (
          <p className="text-sm text-muted-foreground">Nothing to show.</p>
        ) : (
          <div className="space-y-4">
            {detail.flags.length > 0 ? (
              <p className="rounded-sm border border-amber-500/50 p-2 text-sm">
                {detail.flags.length} open {detail.flags.length === 1 ? "flag" : "flags"} in the
                inbox.
              </p>
            ) : null}
            <ul className="divide-y divide-border rounded-sm border border-border">
              {detail.kps.map((k) => (
                <li key={k.id}>
                  <button
                    type="button"
                    aria-pressed={k.id === kpId}
                    onClick={() => {
                      setKpId(k.id)
                      setConfirming(null)
                    }}
                    className={cn(
                      "flex w-full items-center gap-3 px-3 py-2 text-left text-sm",
                      k.id === kpId && "bg-muted"
                    )}
                  >
                    <span
                      aria-hidden
                      className={cn("size-2.5 shrink-0 rounded-full", STATUS_CLASS[k.status])}
                    />
                    <span className="min-w-0 flex-1 truncate">{k.title}</span>
                    <span className="text-xs text-muted-foreground tabular-nums">
                      {STATUS_LABEL[k.status]} · {k.nAttempts} tries
                    </span>
                  </button>
                </li>
              ))}
            </ul>

            {selected ? (
              <div className="space-y-3">
                <h3 className="text-sm font-semibold">{selected.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {(Object.keys(OVERRIDE_COPY) as OverrideAction[]).map((a) => (
                    <Button
                      key={a}
                      type="button"
                      variant="outline"
                      size="sm"
                      disabled={pending || (a === "dismiss_lesson" && !selected.pendingLesson)}
                      onClick={() => setConfirming(a)}
                    >
                      {OVERRIDE_COPY[a].label}
                    </Button>
                  ))}
                </div>
                {confirming ? (
                  <div className="flex flex-wrap items-center gap-2 rounded-sm border border-border p-2 text-sm">
                    <span className="flex-1">{OVERRIDE_COPY[confirming].confirm}</span>
                    <Button type="button" variant="outline" size="sm" onClick={() => setConfirming(null)}>
                      Cancel
                    </Button>
                    <Button type="button" size="sm" disabled={pending} onClick={() => apply(confirming)}>
                      Confirm
                    </Button>
                  </div>
                ) : null}
                {detail.attempts.length === 0 ? (
                  <p className="text-sm text-muted-foreground">No attempts yet.</p>
                ) : (
                  <ul className="space-y-1.5">
                    {detail.attempts.map((a) => (
                      <li key={a.id} className="rounded-sm border border-border px-2 py-1.5 text-sm">
                        <div className="flex items-center gap-2">
                          <span className="min-w-0 flex-1 truncate font-medium">{a.itemTitle}</span>
                          <span className="text-xs text-muted-foreground">
                            {a.responseType === "answer"
                              ? a.correct
                                ? "Correct"
                                : "Incorrect"
                              : a.responseType === "dont_know"
                                ? "Didn't know"
                                : "Skipped"}
                            {a.mistake ? ` · ${a.mistake}` : ""}
                          </span>
                          <span className="text-xs text-muted-foreground tabular-nums">
                            {formatRelativeTimeShort(new Date(a.answeredAtMs).toISOString())}
                          </span>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
                {detail.overrides.length > 0 ? (
                  <p className="text-xs text-muted-foreground">
                    Overrides: {detail.overrides.map((o) => `${o.kind.replace("_", " ")} ${agoFromMs(o.atMs)}`).join(", ")}
                  </p>
                ) : null}
              </div>
            ) : null}
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
