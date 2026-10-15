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
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  map: CourseMap
  /** The picked group's key, null for Auto, undefined while `?kp=` pins a KP. */
  current: string | null | undefined
  onPick: (groupKey: string | null) => void
}) {
  const groups = map.focus?.groups ?? []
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
              return (
                <button
                  key={g.key}
                  type="button"
                  disabled={done && !on}
                  onClick={() => onPick(g.key)}
                  aria-pressed={on}
                  className={cn(choiceClass, on ? onClass : offClass)}
                >
                  <span className="min-w-0 font-bold">{g.title}</span>
                  <span className="shrink-0 text-sm text-muted-foreground tabular-nums">
                    {done ? "Done" : `${g.passed}/${g.total} passed`}
                  </span>
                </button>
              )
            })}
          </div>
        ) : (
          <p className="text-center text-sm text-muted-foreground">
            Advanced Settings Coming Soon
          </p>
        )}
      </DialogContent>
    </Dialog>
  )
}
