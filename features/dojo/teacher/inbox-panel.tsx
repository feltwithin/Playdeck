"use client"

import { useMutation, useQuery } from "convex/react"
import type { FunctionReturnType } from "convex/server"
import { useState } from "react"

import { api } from "@/convex/_generated/api"
import type { Id } from "@/convex/_generated/dataModel"
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  EmptyState,
  Textarea,
  toast,
} from "@/design-system"
import { formatRelativeTimeShort } from "@/lib/format-relative-time"

import { useRun } from "./use-run"
import { SketchLoader } from "../sketch-loader"

type FlagRow = FunctionReturnType<typeof api.dojo.teacher.inbox.listFlags>[number]
type FlagDetail = NonNullable<FunctionReturnType<typeof api.dojo.teacher.inbox.getFlag>>

const ago = (ms: number) => formatRelativeTimeShort(new Date(ms).toISOString())

/** studio.md §3.5: the TA inbox for one class. */
export function InboxPanel({ classId }: { classId: Id<"classes"> }) {
  const flags = useQuery(api.dojo.teacher.inbox.listFlags, { classId })
  const hot = useQuery(api.dojo.teacher.inbox.hotSpots, { classId })
  const tellAdmin = useMutation(api.dojo.teacher.reports.tellAdmin)
  const { run, pending: telling } = useRun()
  const [openId, setOpenId] = useState<Id<"dojoFlags"> | null>(null)

  if (flags === undefined) return <SketchLoader className="h-40" />

  return (
    <div className="space-y-6">
      {hot && hot.length > 0 ? (
        <section className="space-y-2">
          <h2 className="text-sm font-semibold">Hot spots</h2>
          <ul className="space-y-1.5">
            {hot.map((h) => (
              <li
                key={h.kpId}
                className="flex flex-wrap items-center justify-between gap-3 rounded-sm border border-amber-500/50 px-3 py-2 text-sm"
              >
                <span>
                  <span className="font-medium">{h.kpTitle}</span>: {h.openFlags} students are
                  stuck. That is usually a problem with the content, not the students.
                </span>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  disabled={telling}
                  onClick={() =>
                    run(
                      () =>
                        tellAdmin({ classId, courseId: h.courseId, kpId: h.kpId }),
                      "Sent to the course admin."
                    )
                  }
                >
                  Tell the course admin
                </Button>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section className="space-y-2">
        <h2 className="text-sm font-semibold">Open flags ({flags.length})</h2>
        {flags.length === 0 ? (
          <EmptyState
            title="Nobody is stuck"
            description="Students show up here when a lesson didn't help them on a skill."
          />
        ) : (
          <ul className="divide-y divide-border rounded-sm border border-border">
            {flags.map((f) => (
              <FlagItem key={f.id} flag={f} onOpen={() => setOpenId(f.id)} />
            ))}
          </ul>
        )}
      </section>

      {openId ? (
        <FlagDialog classId={classId} flagId={openId} onClose={() => setOpenId(null)} />
      ) : null}
    </div>
  )
}

function FlagItem({ flag, onOpen }: { flag: FlagRow; onOpen: () => void }) {
  return (
    <li>
      <button
        type="button"
        onClick={onOpen}
        className="flex w-full flex-wrap items-center gap-x-3 gap-y-1 px-3 py-2.5 text-left"
      >
        <span className="min-w-0 flex-1">
          <span className="block truncate text-sm font-medium">{flag.studentName}</span>
          <span className="block truncate text-xs text-muted-foreground">{flag.kpTitle}</span>
        </span>
        {flag.topMistakes.length > 0 ? (
          <span className="text-xs text-muted-foreground">
            {flag.topMistakes.map((m) => `${m.tag} ×${m.count}`).join(", ")}
          </span>
        ) : null}
        <span className="text-xs text-muted-foreground tabular-nums">
          stuck {flag.triggerCount}× · open {ago(flag.createdAtMs)}
        </span>
      </button>
    </li>
  )
}

function Sparkline({ values }: { values: number[] }) {
  if (values.length < 2) return null
  const min = Math.min(...values)
  const max = Math.max(...values)
  const span = max - min || 1
  const w = 160
  const h = 36
  const pts = values
    .map((v, i) => `${(i / (values.length - 1)) * w},${h - 3 - ((v - min) / span) * (h - 6)}`)
    .join(" ")
  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      width={w}
      height={h}
      role="img"
      aria-label="Estimated ability over their attempts"
      className="text-foreground"
    >
      <polyline points={pts} fill="none" stroke="currentColor" strokeWidth={1.5} />
    </svg>
  )
}

function summary(d: FlagDetail): string {
  const lines = [
    `${d.studentName} is stuck on “${d.kpTitle}” (${d.courseTitle}).`,
    `Flagged ${d.triggerCount} time${d.triggerCount === 1 ? "" : "s"}, open since ${new Date(d.createdAtMs).toLocaleDateString()}.`,
  ]
  const wrong = d.attempts.filter((a) => a.mistake)
  if (wrong.length > 0) {
    lines.push(`Recent mistakes: ${[...new Set(wrong.map((a) => a.mistake))].join(", ")}.`)
  }
  const lesson = d.lessons.find((l) => l.status === "completed")
  if (lesson) lines.push(`Completed lesson: ${lesson.title}.`)
  return lines.join("\n")
}

type Action = "mark_passed" | "reset"

function FlagDialog({
  classId,
  flagId,
  onClose,
}: {
  classId: Id<"classes">
  flagId: Id<"dojoFlags">
  onClose: () => void
}) {
  const detail = useQuery(api.dojo.teacher.inbox.getFlag, { classId, flagId })
  const resolve = useMutation(api.dojo.teacher.inbox.resolveFlag)
  const markPassed = useMutation(api.dojo.teacher.overrides.markPassed)
  const resetKp = useMutation(api.dojo.teacher.overrides.resetKp)
  const { run, pending } = useRun()
  const [note, setNote] = useState("")
  const [confirming, setConfirming] = useState<Action | null>(null)

  function override(d: FlagDetail, action: Action) {
    const fn = action === "mark_passed" ? markPassed : resetKp
    run(
      () => fn({ classId, courseId: d.courseId, studentUid: d.uid, kpId: d.kpId }),
      action === "mark_passed" ? "Marked passed" : "Skill reset",
      () => setConfirming(null)
    )
  }

  return (
    <Dialog open onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-xl">
        {detail === undefined ? (
          <>
            <DialogHeader>
              <DialogTitle>Loading…</DialogTitle>
            </DialogHeader>
            <SketchLoader className="h-40" />
          </>
        ) : detail === null ? (
          <DialogHeader>
            <DialogTitle>Flag not found</DialogTitle>
          </DialogHeader>
        ) : (
          <div className="space-y-4">
            <DialogHeader>
              <DialogTitle>{detail.studentName}</DialogTitle>
              <DialogDescription>
                {detail.kpTitle} · {detail.courseTitle}
              </DialogDescription>
            </DialogHeader>

            <div className="flex items-center gap-4">
              <Sparkline values={detail.trend} />
              <p className="text-xs text-muted-foreground">
                Flagged {detail.triggerCount}× · last {ago(detail.lastTriggerMs)}
              </p>
            </div>

            {detail.lessons.length > 0 ? (
              <div className="space-y-1">
                <h3 className="text-sm font-semibold">Lessons</h3>
                <ul className="text-sm text-muted-foreground">
                  {detail.lessons.map((l, i) => (
                    <li key={i}>
                      {l.title}: {l.status.replace("_", " ")}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            <div className="space-y-1.5">
              <h3 className="text-sm font-semibold">Last attempts</h3>
              {detail.attempts.length === 0 ? (
                <p className="text-sm text-muted-foreground">No attempts.</p>
              ) : (
                <ul className="space-y-1">
                  {detail.attempts.map((a, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm">
                      <span className="min-w-0 flex-1 truncate">{a.itemTitle}</span>
                      <span className="text-xs text-muted-foreground">
                        {a.responseType === "answer"
                          ? a.correct
                            ? "Correct"
                            : `Incorrect${a.mistake ? ` · ${a.mistake}` : ""}`
                          : a.responseType === "dont_know"
                            ? "Didn't know"
                            : "Skipped"}
                      </span>
                      <span className="text-xs text-muted-foreground tabular-nums">
                        {ago(a.answeredAtMs)}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {detail.status === "resolved" ? (
              <p className="rounded-sm border border-border p-2 text-sm">
                Resolved {detail.resolvedAtMs ? ago(detail.resolvedAtMs) : ""}
                {detail.resolvedByYou ? " by you" : " by another teacher"}
                {detail.note ? `: ${detail.note}` : "."}
              </p>
            ) : (
              <div className="space-y-2">
                <Textarea
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  maxLength={500}
                  placeholder="Note (optional): Met in office hours, walked through the complement"
                />
                <div className="flex flex-wrap gap-2">
                  <Button
                    type="button"
                    disabled={pending}
                    onClick={() =>
                      run(() => resolve({ classId, flagId, note }), "Resolved", onClose)
                    }
                  >
                    Resolve
                  </Button>
                  <Button type="button" variant="outline" onClick={() => setConfirming("mark_passed")}>
                    Mark passed
                  </Button>
                  <Button type="button" variant="outline" onClick={() => setConfirming("reset")}>
                    Reset skill
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() =>
                      void navigator.clipboard.writeText(summary(detail)).then(
                        () => toast.success("Summary copied"),
                        () => toast.error("Could not copy")
                      )
                    }
                  >
                    Copy summary
                  </Button>
                </div>
                {confirming ? (
                  <div className="flex flex-wrap items-center gap-2 rounded-sm border border-border p-2 text-sm">
                    <span className="flex-1">
                      {confirming === "mark_passed"
                        ? "Mark this skill as passed for this student?"
                        : "Reset this skill? Their progress on it starts over."}
                    </span>
                    <Button type="button" variant="outline" size="sm" onClick={() => setConfirming(null)}>
                      Cancel
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      disabled={pending}
                      onClick={() => override(detail, confirming)}
                    >
                      Confirm
                    </Button>
                  </div>
                ) : null}
              </div>
            )}
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
