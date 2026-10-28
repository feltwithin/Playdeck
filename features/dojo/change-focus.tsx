"use client"

import type { FunctionReturnType } from "convex/server"

import type { api } from "@/convex/_generated/api"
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

const choiceClass =
  "flex w-full items-center justify-between gap-3 rounded-2xl border-2 px-4 py-3 text-left outline-none focus-visible:ring-4 focus-visible:ring-[#4a7fd4]/30 disabled:cursor-default disabled:opacity-60"
const onClass = "border-[#4a7fd4] bg-[#4a7fd4]/10"
const offClass = "border-border hover:bg-muted/60"

/**
 * "Change focus": Auto (the engine picks) or one of the course's focus
 * groups, the author's chapters or lectures. Students never pick a single
 * topic. Courses without groups show Auto only.
 */
export function ChangeFocusDialog({
  open,
  onOpenChange,
  map,
  current,
  onPick,
  onLearnFirstChange,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  map: CourseMap
  /** The picked group's key, null for Auto, undefined while `?kp=` pins a KP. */
  current: string | null | undefined
  onPick: (groupKey: string | null) => void
  onLearnFirstChange: (on: boolean) => void
}) {
  const groups = map.focus?.groups ?? []
  const learnFirst = map.learnFirst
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
          aria-pressed={current === null}
          className={cn(choiceClass, current === null ? onClass : offClass)}
        >
          <span>
            <span className="block font-bold">Auto (recommended)</span>
            <span className="text-sm text-muted-foreground">{map.next.label}</span>
          </span>
        </button>

        {groups.length > 0 ? (
          <div className="space-y-2">
            {groups.map((g) => {
              const done = g.passed >= g.total
              const on = current === g.key
              const pct =
                g.total > 0 ? Math.min(g.passed / g.total, 1) * 100 : 0
              return (
                <button
                  key={g.key}
                  type="button"
                  disabled={done && !on}
                  onClick={() => onPick(g.key)}
                  aria-pressed={on}
                  className={cn(
                    choiceClass,
                    "relative overflow-hidden",
                    done
                      ? on
                        ? "border-[#2f9e6b] bg-[#2f9e6b]/15"
                        : "border-[#2f9e6b]/45 bg-[#2f9e6b]/10 disabled:opacity-100"
                      : on
                        ? onClass
                        : offClass
                  )}
                >
                  {pct > 0 ? (
                    <span
                      role="progressbar"
                      aria-label={`${g.passed} of ${g.total} passed`}
                      aria-valuemin={0}
                      aria-valuemax={g.total}
                      aria-valuenow={g.passed}
                      className={cn(
                        "pointer-events-none absolute inset-y-0 left-0 bg-linear-to-r transition-[width] duration-700 ease-(--ease-out) motion-reduce:transition-none",
                        done
                          ? "from-[#5cc79a]/20 to-[#2f9e6b]/30"
                          : "from-[#8db4ee]/10 to-[#4a7fd4]/25"
                      )}
                      style={{ width: `${pct}%` }}
                    >
                      {done ? null : (
                        <span
                          aria-hidden
                          className="absolute inset-y-0 right-0 w-px bg-[#4a7fd4]/40"
                        />
                      )}
                    </span>
                  ) : null}
                  <span
                    className={cn(
                      "relative min-w-0 font-bold",
                      done && "text-[#1d6b49]"
                    )}
                  >
                    {g.title}
                  </span>
                  <span
                    className={cn(
                      "relative shrink-0 text-sm tabular-nums",
                      done
                        ? "font-semibold text-[#1d6b49]"
                        : "text-muted-foreground"
                    )}
                  >
                    {done ? "Done ✓" : `${g.passed}/${g.total} passed`}
                  </span>
                </button>
              )
            })}
          </div>
        ) : null}

        {/* Learn First (engine.md §4c): a student setting, not a focus. */}
        <button
          type="button"
          role="switch"
          aria-checked={learnFirst}
          onClick={() => onLearnFirstChange(!learnFirst)}
          className={cn(choiceClass, "mt-2", offClass)}
        >
          <span>
            <span className="block font-bold">Lesson before questions</span>
            <span className="text-sm text-muted-foreground">
              New topics open with a short lesson. Turn off to try questions
              first.
            </span>
          </span>
          <span
            aria-hidden
            className={cn(
              "relative h-6 w-10 shrink-0 rounded-full transition-colors duration-200",
              learnFirst ? "bg-[#4a7fd4]" : "bg-muted-foreground/30"
            )}
          >
            <span
              className={cn(
                "absolute top-0.5 left-0.5 size-5 rounded-full bg-white shadow transition-transform duration-200 ease-(--ease-out) motion-reduce:transition-none",
                learnFirst && "translate-x-4"
              )}
            />
          </span>
        </button>
      </DialogContent>
    </Dialog>
  )
}
