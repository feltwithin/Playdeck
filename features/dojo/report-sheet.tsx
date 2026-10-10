"use client"

import { useMutation } from "convex/react"
import { useState } from "react"

import { api } from "@/convex/_generated/api"
import type { Id } from "@/convex/_generated/dataModel"
import {
  Alert,
  AlertDescription,
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  Textarea,
} from "@/design-system"

export type ReportTarget =
  | { kind: "item"; itemId: Id<"dojoItems">; attemptId?: Id<"dojoAttempts"> }
  | { kind: "lessonBlock"; lessonId: Id<"dojoLessons">; blockIndex: number }

type Category =
  | "wrong_answer_key"
  | "typo"
  | "unclear"
  | "broken_display"
  | "other"

const CATEGORIES: { id: Category; label: string }[] = [
  {
    id: "wrong_answer_key",
    label: "My answer should be marked correct / the answer key is wrong",
  },
  { id: "typo", label: "Typo or formatting" },
  { id: "unclear", label: "The question is unclear" },
  { id: "broken_display", label: "Something is displayed wrong" },
  { id: "other", label: "Something else" },
]

const MAX_MESSAGE = 1000

function errorMessage(e: unknown): string {
  const data = (e as { data?: unknown } | null)?.data
  return typeof data === "string" ? data : "Could not send that. Try again."
}

/** student-experience.md §6: report a broken item or lesson block. */
export function ReportSheet({
  open,
  onOpenChange,
  courseId,
  target,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  courseId: Id<"dojoCourses">
  target: ReportTarget
}) {
  const fileReport = useMutation(api.dojo.student.reports.fileReport)
  const [category, setCategory] = useState<Category | null>(null)
  const [message, setMessage] = useState("")
  const [pending, setPending] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [sent, setSent] = useState(false)

  // Lesson blocks have no answer key to dispute.
  const options =
    target.kind === "item"
      ? CATEGORIES
      : CATEGORIES.filter((c) => c.id !== "wrong_answer_key")
  const needsMessage = category === "other"
  const canSend =
    category !== null && (!needsMessage || message.trim().length > 0) && !pending

  async function send() {
    if (!category) return
    setPending(true)
    setError(null)
    try {
      await fileReport({ courseId, target, category, message })
      setSent(true)
    } catch (e) {
      setError(errorMessage(e))
    } finally {
      setPending(false)
    }
  }

  function close(next: boolean) {
    onOpenChange(next)
    if (!next) {
      // Reset after the close animation so a second report starts clean.
      window.setTimeout(() => {
        setSent(false)
        setCategory(null)
        setMessage("")
        setError(null)
      }, 200)
    }
  }

  return (
    <Dialog open={open} onOpenChange={close}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{sent ? "Thanks" : "Report a problem"}</DialogTitle>
          <DialogDescription>
            {sent
              ? "The course author will review this. You can follow it under My reports."
              : "Tell the course author what's wrong with this."}
          </DialogDescription>
        </DialogHeader>

        {sent ? (
          <Button type="button" onClick={() => close(false)}>
            Done
          </Button>
        ) : (
          <div className="space-y-4">
            <fieldset className="space-y-2">
              <legend className="sr-only">What&apos;s wrong?</legend>
              {options.map((c) => (
                <label
                  key={c.id}
                  className="flex cursor-pointer items-start gap-3 rounded-xl border-2 border-border px-3 py-2.5 text-sm has-[:checked]:border-[#4a7fd4] has-[:checked]:bg-[#4a7fd4]/10"
                >
                  <input
                    type="radio"
                    name="report-category"
                    className="mt-0.5"
                    checked={category === c.id}
                    onChange={() => setCategory(c.id)}
                  />
                  <span>{c.label}</span>
                </label>
              ))}
            </fieldset>

            <div className="space-y-1.5">
              <label htmlFor="report-message" className="text-sm font-semibold">
                Message {needsMessage ? "" : "(optional)"}
              </label>
              <Textarea
                id="report-message"
                rows={3}
                maxLength={MAX_MESSAGE}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </div>

            {error ? (
              <Alert variant="error">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            ) : null}

            <div className="flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={() => close(false)}>
                Cancel
              </Button>
              <Button
                type="button"
                disabled={!canSend}
                pending={pending}
                onClick={() => void send()}
              >
                Send report
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
