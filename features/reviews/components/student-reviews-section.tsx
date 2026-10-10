"use client"

import Link from "next/link"
import { ClipboardCheck } from "@react-zero-ui/icon-sprite"
import { useEffect, useRef, useState, useTransition } from "react"

import { getConvexDb } from "@/features/live/convex-provider"
import {
  claimStudentId,
  ensureStudentIdFromEmail,
} from "@/features/reviews/reviews-mutations"
import {
  useMyReviews,
  useMyStudentProfile,
} from "@/features/reviews/use-reviews"
import {
  Alert,
  AlertDescription,
  Button,
  Input,
  GlassLoaderInline,
} from "@/design-system"
import { STUDENT_ROW_CLASS } from "@/features/takeaway/components/student-takeaway-shell"
import { formatRelativeTimeShort } from "@/lib/format-relative-time"

function formatPoints(n: number): string {
  return Number.isInteger(n) ? String(n) : String(Number(n.toFixed(2)))
}

/** Reviews for the signed-in student, once their student ID is linked. */
export function StudentReviewsSection({ classId }: { classId: string }) {
  const profileState = useMyStudentProfile()
  const linking = useRef(false)
  const [linkError, setLinkError] = useState<string | null>(null)
  const [autoLinkFailed, setAutoLinkFailed] = useState(false)

  const profile = profileState.data?.profile ?? null
  const derivable = profileState.data?.derivable ?? false

  // School email carries the ID: link it silently the first time.
  useEffect(() => {
    if (profileState.loading || profile || !derivable || linking.current) return
    linking.current = true
    void ensureStudentIdFromEmail(getConvexDb()).then((r) => {
      if (!r.ok) setLinkError(r.error)
      else if (!r.studentId) setAutoLinkFailed(true)
    })
  }, [profileState.loading, profile, derivable])

  return (
    <section className="space-y-3">
      <h2 className="font-display text-2xl font-medium tracking-[-0.02em] text-white [text-shadow:0_1px_12px_rgb(60_80_140/0.3)]">
        Reviews
      </h2>
      {profileState.loading ||
      (!profile && derivable && !linkError && !autoLinkFailed) ? (
        <GlassLoaderInline label="Loading reviews…" className="py-4" />
      ) : linkError ? (
        <Alert variant="error">
          <AlertDescription>{linkError}</AlertDescription>
        </Alert>
      ) : profile ? (
        <MyReviewsList classId={classId} />
      ) : (
        <ClaimStudentIdForm />
      )}
    </section>
  )
}

function MyReviewsList({ classId }: { classId: string }) {
  const state = useMyReviews(classId)
  if (state.loading)
    return <GlassLoaderInline label="Loading reviews…" className="py-4" />
  if (state.data.length === 0) {
    return <p className="text-sm text-white/85">No reviews yet.</p>
  }
  return (
    <ul className="space-y-3">
      {state.data.map((r) => (
        <li key={r.reviewId}>
          <Link
            href={`/takeaway/${classId}/reviews/${r.reviewId}`}
            className={STUDENT_ROW_CLASS}
          >
            <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-white/70 text-[#1c2740]">
              <ClipboardCheck
                className="size-5"
                strokeWidth={2.5}
                aria-hidden
              />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate font-bold">{r.title}</span>
              <span className="text-sm text-[#1c2740]/65 tabular-nums">
                {formatRelativeTimeShort(r.updatedAt)}
              </span>
            </span>
            <span className="shrink-0 rounded-full bg-success-soft px-3 py-1 text-sm font-extrabold text-success-edge tabular-nums">
              {formatPoints(r.score)}
              {r.maxScore != null ? ` / ${formatPoints(r.maxScore)}` : ""}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  )
}

function ClaimStudentIdForm() {
  const [error, setError] = useState<string | null>(null)
  const [pending, startTransition] = useTransition()

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const studentId = String(
      new FormData(e.currentTarget).get("studentId") ?? ""
    )
    startTransition(async () => {
      const r = await claimStudentId(getConvexDb(), studentId)
      setError(r.ok ? null : r.error)
    })
  }

  return (
    <form onSubmit={onSubmit} className="glass-panel space-y-3 rounded-2xl p-5">
      <div className="space-y-1">
        <label htmlFor="studentId" className="text-sm font-bold">
          Your student ID
        </label>
        <p className="text-sm text-muted-foreground">
          Needed to show your reviews. Check it carefully: you can only set it
          once.
        </p>
      </div>
      {error ? (
        <Alert variant="error">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      ) : null}
      <div className="flex gap-2">
        <Input
          id="studentId"
          name="studentId"
          inputMode="numeric"
          autoComplete="off"
          required
          placeholder="10425072"
          className="max-w-48"
        />
        <Button type="submit" disabled={pending}>
          {pending ? "Saving…" : "Save"}
        </Button>
      </div>
    </form>
  )
}
