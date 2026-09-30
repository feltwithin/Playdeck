"use client"

import Link from "next/link"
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
  Skeleton,
} from "@/design-system"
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
      <h2 className="text-sm font-semibold">Reviews</h2>
      {profileState.loading ||
      (!profile && derivable && !linkError && !autoLinkFailed) ? (
        <Skeleton className="h-16 w-full" />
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
  if (state.loading) return <Skeleton className="h-16 w-full" />
  if (state.data.length === 0) {
    return <p className="text-sm text-muted-foreground">No reviews yet.</p>
  }
  return (
    <ul className="divide-y divide-border rounded-sm border border-border">
      {state.data.map((r) => (
        <li key={r.reviewId}>
          <Link
            href={`/join/takeaway/${classId}/reviews/${r.reviewId}`}
            className="flex items-center justify-between gap-3 px-4 py-3 hover:bg-muted/40"
          >
            <span className="min-w-0">
              <span className="block truncate text-sm font-medium">
                {r.title}
              </span>
              <span className="text-xs text-muted-foreground tabular-nums">
                {formatRelativeTimeShort(r.updatedAt)}
              </span>
            </span>
            <span className="shrink-0 text-sm font-semibold tabular-nums">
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
    <form
      onSubmit={onSubmit}
      className="space-y-3 rounded-sm border border-border bg-card p-4"
    >
      <div className="space-y-1">
        <label htmlFor="studentId" className="text-sm font-medium">
          Your student ID
        </label>
        <p className="text-xs text-muted-foreground">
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
