"use client"

import { useState, useTransition } from "react"

import { getConvexDb } from "@/features/live/convex-provider"
import { relinkReview } from "@/features/reviews/reviews-mutations"
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Input,
  toast,
} from "@/design-system"

type Props = {
  reviewId: string
  currentId: string
  /** The class member this result currently reaches, if any. */
  memberName?: string | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

function ChangeStudentIdForm({
  reviewId,
  currentId,
  memberName,
  onDone,
}: Omit<Props, "open" | "onOpenChange"> & { onDone: () => void }) {
  const [studentId, setStudentId] = useState(currentId)
  const [pending, startTransition] = useTransition()
  const unchanged = studentId.trim() === currentId

  function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (unchanged) return
    startTransition(async () => {
      const r = await relinkReview(getConvexDb(), reviewId, studentId)
      if (!r.ok) {
        toast.error("Could not update the ID", { description: r.error })
        return
      }
      toast.success("Student ID updated")
      onDone()
    })
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <DialogHeader>
        <DialogTitle>Change student ID</DialogTitle>
        <DialogDescription>
          {memberName
            ? `This result currently goes to ${memberName}. After the change, they'll no longer see it.`
            : "Correct a mistyped ID so this result reaches the right student."}
        </DialogDescription>
      </DialogHeader>
      <Input
        value={studentId}
        onChange={(e) => setStudentId(e.target.value)}
        inputMode="numeric"
        aria-label="Student ID"
        autoFocus
      />
      <DialogFooter>
        <Button
          type="button"
          variant="outline"
          disabled={pending}
          onClick={onDone}
        >
          Cancel
        </Button>
        <Button type="submit" disabled={pending || unchanged}>
          {pending ? "Saving…" : "Save"}
        </Button>
      </DialogFooter>
    </form>
  )
}

/** Teacher-only: reassign one review result to another student ID. */
export function ChangeStudentIdDialog({
  open,
  onOpenChange,
  ...form
}: Props) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <ChangeStudentIdForm {...form} onDone={() => onOpenChange(false)} />
      </DialogContent>
    </Dialog>
  )
}
