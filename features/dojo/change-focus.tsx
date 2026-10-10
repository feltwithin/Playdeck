"use client"

import type { FunctionReturnType } from "convex/server"
import Link from "next/link"

import type { api } from "@/convex/_generated/api"
import type { Id } from "@/convex/_generated/dataModel"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/design-system"
import { cn } from "@/design-system"

export type CourseMap = NonNullable<
  FunctionReturnType<typeof api.dojo.student.course.getCourse>
>
type MapKp = CourseMap["topics"][number]["kps"][number]

const STATUS_LABEL: Record<MapKp["status"], string> = {
  not_started: "Not started",
  learning: "In progress",
  needs_lesson: "Lesson ready",
  passed: "Passed",
  relearning: "Refresh",
}

const STATUS_TONE: Record<MapKp["status"], string> = {
  not_started: "bg-[#1c2740]/8 text-[#1c2740]/70",
  learning: "bg-[#4a7fd4]/15 text-[#2c55a0]",
  needs_lesson: "bg-[#f5b82e]/25 text-[#8a5a00]",
  passed: "bg-[#3aa76d]/20 text-[#1f6b41]",
  relearning: "bg-[#f5b82e]/25 text-[#8a5a00]",
}

/**
 * "Change focus" (the course map): every topic and its KPs with real status
 * and progress. "Auto" is Continue: the engine picks. Picking a KP whose
 * prerequisites aren't passed is allowed, with a soft heads-up.
 */
export function ChangeFocusDialog({
  open,
  onOpenChange,
  map,
  focusKpId,
  onPick,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  map: CourseMap
  /** The explicit focus, or null when the engine is choosing. */
  focusKpId: Id<"dojoKps"> | null
  onPick: (kpId: Id<"dojoKps"> | null) => void
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[85svh] overflow-y-auto sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>Change focus</DialogTitle>
          <DialogDescription>
            Choose what to practise, or let Dojo pick what comes next.
          </DialogDescription>
        </DialogHeader>

        <button
          type="button"
          onClick={() => onPick(null)}
          aria-pressed={focusKpId === null}
          className={cn(
            "flex w-full items-center justify-between gap-3 rounded-2xl border-2 px-4 py-3 text-left outline-none focus-visible:ring-4 focus-visible:ring-[#4a7fd4]/30",
            focusKpId === null
              ? "border-[#4a7fd4] bg-[#4a7fd4]/10"
              : "border-border hover:bg-muted/60"
          )}
        >
          <span>
            <span className="block font-bold">Auto (recommended)</span>
            <span className="text-sm text-muted-foreground">{map.next.label}</span>
          </span>
        </button>

        <div className="space-y-5">
          {map.topics.map((topic) => (
            <section key={topic.id} className="space-y-2">
              <h3 className="text-sm font-extrabold tracking-wide text-muted-foreground uppercase">
                {topic.title}
              </h3>
              <ul className="space-y-2">
                {topic.kps.map((kp) => {
                  const selected = focusKpId === kp.id
                  const unmet = kp.unmetPrerequisites
                  return (
                    <li key={kp.id}>
                      <button
                        type="button"
                        onClick={() => onPick(kp.id)}
                        aria-pressed={selected}
                        className={cn(
                          "flex w-full flex-col gap-1 rounded-2xl border-2 px-4 py-3 text-left outline-none focus-visible:ring-4 focus-visible:ring-[#4a7fd4]/30",
                          selected
                            ? "border-[#4a7fd4] bg-[#4a7fd4]/10"
                            : "border-border hover:bg-muted/60"
                        )}
                      >
                        <span className="flex items-center justify-between gap-3">
                          <span className="min-w-0 font-semibold">{kp.title}</span>
                          <span
                            className={cn(
                              "shrink-0 rounded-full px-2.5 py-0.5 text-xs font-bold",
                              STATUS_TONE[kp.status]
                            )}
                          >
                            {STATUS_LABEL[kp.status]}
                          </span>
                        </span>
                        {kp.status !== "not_started" && kp.status !== "passed" ? (
                          <span
                            role="progressbar"
                            aria-label={`${kp.title} progress`}
                            aria-valuemin={0}
                            aria-valuemax={100}
                            aria-valuenow={Math.round(kp.pPass * 100)}
                            className="h-1.5 w-full overflow-hidden rounded-full bg-[#1c2740]/10"
                          >
                            <span
                              className="block h-full rounded-full bg-[#4a7fd4]"
                              style={{ width: `${Math.round(kp.pPass * 100)}%` }}
                            />
                          </span>
                        ) : null}
                        {unmet.length > 0 && kp.status === "not_started" ? (
                          <span className="text-xs text-muted-foreground">
                            Builds on {unmet.map((u) => u.title).join(", ")}. Practise that
                            first?
                          </span>
                        ) : null}
                      </button>
                      {kp.pendingLessonKey ? (
                        <Link
                          href={`/dojo/${map.course.slug}/lesson/${encodeURIComponent(kp.pendingLessonKey)}?kp=${kp.id}`}
                          className="mt-1 ml-4 inline-block text-sm font-semibold text-[#4a7fd4] underline-offset-2 hover:underline"
                        >
                          Start the lesson
                        </Link>
                      ) : null}
                    </li>
                  )
                })}
              </ul>
            </section>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  )
}
