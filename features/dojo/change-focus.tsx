"use client"

import type { FunctionReturnType } from "convex/server"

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
/**
 * "Change focus". Only "Auto" (the engine picks) is available for now; the
 * exam and per-KP pickers are parked until advanced settings ship.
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

        <p className="text-center text-sm text-muted-foreground">
          Advanced Settings Coming Soon
        </p>
      </DialogContent>
    </Dialog>
  )
}
