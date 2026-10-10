"use client"

import Link from "next/link"
import { memo, useEffect, useMemo, useRef, useState } from "react"
import { ArrowLeft, ChevronLeft, ChevronRight, Pencil } from "lucide-react"

import { ChangeStudentIdDialog } from "@/features/reviews/components/change-student-id-dialog"
import { slideMarkdownToSafeHtml } from "@/features/decks/render-slide-markdown"
import { useReview } from "@/features/reviews/use-reviews"
import {
  Alert,
  AlertDescription,
  AlertTitle,
  Button,
  Dialog,
  DialogContent,
  DialogTitle,
  Skeleton,
  cn,
} from "@/design-system"

const MD = "lesson-md text-sm leading-relaxed [&_p]:mb-2 [&_p:last-child]:mb-0"

type Review = NonNullable<ReturnType<typeof useReview>["data"]>
type Page = Review["pages"][number]

/** Teacher-authored Markdown + LaTeX, sanitized by the slide renderer. */
const Markdown = memo(function Markdown({
  markdown,
  className,
}: {
  markdown: string
  className?: string
}) {
  const html = useMemo(
    () => (markdown.trim() ? slideMarkdownToSafeHtml(markdown) : ""),
    [markdown]
  )
  if (!html) return null
  return (
    <div
      className={cn(MD, className)}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
})

function formatPoints(n: number): string {
  return Number.isInteger(n) ? String(n) : String(Number(n.toFixed(2)))
}

/** The scanned paper: one page at a time, with page buttons underneath. */
function PaperViewer({ pages }: { pages: Page[] }) {
  const [current, setCurrent] = useState(0)
  const [zoomed, setZoomed] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)
  const last = pages.length - 1
  const page = pages[Math.min(current, last)]

  const go = (i: number) => setCurrent(Math.max(0, Math.min(last, i)))

  const prevUrl = pages[current - 1]?.fullUrl
  const nextUrl = pages[current + 1]?.fullUrl

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 })
  }, [current])

  // Warm the neighbours so flipping pages feels instant.
  useEffect(() => {
    for (const url of [prevUrl, nextUrl]) {
      if (url) new Image().src = url
    }
  }, [prevUrl, nextUrl])

  return (
    <div
      tabIndex={0}
      aria-label="Your paper"
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") {
          e.preventDefault()
          go(current - 1)
        } else if (e.key === "ArrowRight") {
          e.preventDefault()
          go(current + 1)
        }
      }}
      className="flex flex-col gap-3 rounded-2xl outline-none focus-visible:ring-4 focus-visible:ring-ring/35 lg:sticky lg:top-6 lg:h-[calc(100svh-3rem)]"
    >
      <div
        ref={scrollRef}
        className="max-h-[70svh] min-h-0 flex-1 overflow-auto rounded-2xl border-2 border-border bg-card shadow-chunky lg:max-h-none"
      >
        <button
          type="button"
          className="block w-full cursor-zoom-in"
          onClick={() => setZoomed(true)}
          aria-label={`Zoom page ${current + 1}`}
        >
          {/* Convex storage URLs: plain img, no Next image optimizer */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            key={page.fullUrl}
            src={page.fullUrl}
            alt={`Page ${current + 1}`}
            className="h-auto w-full"
          />
        </button>
      </div>

      {pages.length > 1 ? (
        <nav
          aria-label="Pages"
          className="flex flex-wrap items-center justify-center gap-1 self-center rounded-full border-2 border-border bg-card p-1 shadow-chunky-sm"
        >
          <Button
            variant="ghost"
            size="icon-sm"
            className="rounded-full"
            onClick={() => go(current - 1)}
            disabled={current === 0}
            aria-label="Previous page"
          >
            <ChevronLeft />
          </Button>
          {pages.map((p, i) => (
            <Button
              key={p.fullUrl}
              variant="ghost"
              size="icon-sm"
              onClick={() => go(i)}
              aria-label={`Page ${i + 1}`}
              aria-current={i === current ? "page" : undefined}
              className={cn(
                "rounded-full font-bold tabular-nums",
                i === current &&
                  "bg-foreground text-background hover:bg-foreground hover:text-background"
              )}
            >
              {i + 1}
            </Button>
          ))}
          <Button
            variant="ghost"
            size="icon-sm"
            className="rounded-full"
            onClick={() => go(current + 1)}
            disabled={current === last}
            aria-label="Next page"
          >
            <ChevronRight />
          </Button>
        </nav>
      ) : null}

      <Dialog open={zoomed} onOpenChange={setZoomed}>
        <DialogContent className="max-h-[92vh] max-w-[min(92vw,56rem)] overflow-auto p-2 sm:max-w-[min(92vw,56rem)]">
          <DialogTitle className="sr-only">Page {current + 1}</DialogTitle>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={page.fullUrl}
            alt={`Page ${current + 1}`}
            className="h-auto w-full"
          />
        </DialogContent>
      </Dialog>
    </div>
  )
}

/** Full marks green, some marks yellow, none red. */
function scoreTone(awarded: number, max: number) {
  if (max > 0 && awarded >= max)
    return "border-success-edge/40 bg-success-soft text-success-edge"
  if (awarded > 0)
    return "border-warning-edge/50 bg-warning-soft text-warning-foreground"
  return "border-destructive/40 bg-destructive-soft text-destructive-edge"
}

function FeedbackPanel({ review }: { review: Review }) {
  return (
    <div className="space-y-4">
      {review.generalNote.trim() ? (
        <section className="rounded-2xl border-2 border-brand/20 bg-brand-soft p-5">
          <h2 className="mb-2 font-display text-sm font-bold text-brand-edge">
            Teacher&apos;s note
          </h2>
          <Markdown markdown={review.generalNote} />
        </section>
      ) : null}

      <ul className="space-y-3">
        {review.questions.map((q) => (
          <li
            key={q.label}
            className="space-y-3 rounded-2xl border-2 border-border bg-card p-5 shadow-chunky-sm"
          >
            <div className="flex items-center justify-between gap-3">
              <h3 className="font-display text-lg font-bold">
                Question {q.label}
              </h3>
              <span
                className={cn(
                  "rounded-full border px-2.5 py-0.5 text-sm font-bold tabular-nums",
                  scoreTone(q.awarded, q.max)
                )}
              >
                {formatPoints(q.awarded)} / {formatPoints(q.max)}
              </span>
            </div>
            {q.earnedBecause.trim() ? (
              <div>
                <p className="mb-1 text-xs font-bold text-muted-foreground">
                  Points earned because
                </p>
                <Markdown markdown={q.earnedBecause} />
              </div>
            ) : null}
            {q.notes.length > 0 ? (
              <div className="space-y-2 rounded-xl bg-muted p-3">
                <p className="text-xs font-bold text-muted-foreground">
                  Teacher&apos;s feedback
                </p>
                {q.notes.map((note, i) => (
                  <Markdown key={i} markdown={note} />
                ))}
              </div>
            ) : null}
          </li>
        ))}
      </ul>
    </div>
  )
}

const META_PILL =
  "rounded-full border border-border bg-card px-2.5 py-0.5 font-medium"

/** Total score with a bar showing how much of the maximum was earned. */
function ScoreCard({
  score,
  maxScore,
}: {
  score: number
  maxScore: number | null | undefined
}) {
  const pct =
    maxScore != null && maxScore > 0
      ? Math.max(0, Math.min(1, score / maxScore))
      : null
  return (
    <div className="min-w-44 rounded-2xl border-2 border-border bg-card px-5 py-3 shadow-chunky-sm">
      <p className="text-xs font-bold text-muted-foreground">Score</p>
      <p className="font-display text-3xl font-bold tabular-nums">
        {formatPoints(score)}
        {maxScore != null ? (
          <span className="text-lg text-muted-foreground">
            {" "}
            / {formatPoints(maxScore)}
          </span>
        ) : null}
      </p>
      {pct != null ? (
        <div
          className="mt-2 h-2 overflow-hidden rounded-full bg-muted"
          aria-hidden
        >
          <div
            className={cn(
              "h-full rounded-full",
              pct >= 0.8
                ? "bg-success"
                : pct >= 0.5
                  ? "bg-warning"
                  : "bg-destructive"
            )}
            style={{ width: `${pct * 100}%` }}
          />
        </div>
      ) : null}
    </div>
  )
}

type Props = {
  reviewId: string
  backHref: string
  backLabel: string
}

export function ReviewDetail({ reviewId, backHref, backLabel }: Props) {
  const state = useReview(reviewId)
  const [changingId, setChangingId] = useState(false)

  const back = (
    <Link
      href={backHref}
      className="inline-flex h-9 items-center gap-1.5 rounded-full border-2 border-border bg-card px-3 text-sm font-bold text-muted-foreground shadow-chunky-sm outline-none hover:text-foreground focus-visible:ring-4 focus-visible:ring-ring/35"
    >
      <ArrowLeft className="size-3.5" aria-hidden />
      {backLabel}
    </Link>
  )

  if (state.loading) {
    return (
      <div className="mx-auto max-w-7xl space-y-6 px-5 py-8">
        <Skeleton className="h-8 w-48" />
        <div className="grid gap-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          <Skeleton className="aspect-[3/4] w-full" />
          <div className="space-y-4">
            <Skeleton className="h-32 w-full" />
            <Skeleton className="h-32 w-full" />
          </div>
        </div>
      </div>
    )
  }

  const review = state.data
  if (state.error || !review) {
    return (
      <div className="mx-auto max-w-3xl space-y-4 px-5 py-10">
        {back}
        <Alert variant="error">
          <AlertTitle>Review not found</AlertTitle>
          <AlertDescription>
            It may have been removed, or it belongs to another student.
          </AlertDescription>
        </Alert>
      </div>
    )
  }

  const hasPaper = review.pages.length > 0

  return (
    <div
      className={cn(
        "mx-auto space-y-6 px-5 py-8",
        hasPaper ? "max-w-7xl" : "max-w-3xl"
      )}
    >
      <div className="space-y-4">
        {back}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-2">
            <h1 className="font-display text-3xl font-bold tracking-tight text-balance">
              {review.title}
            </h1>
            <div className="flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground">
              <span className={META_PILL}>{review.className}</span>
              <span className={META_PILL}>Student {review.studentId}</span>
              {review.examCode ? (
                <span className={META_PILL}>Version {review.examCode}</span>
              ) : null}
              {review.canEdit ? (
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-7 rounded-full px-2.5"
                  onClick={() => setChangingId(true)}
                >
                  <Pencil aria-hidden />
                  Change ID
                </Button>
              ) : null}
            </div>
          </div>
          <ScoreCard score={review.score} maxScore={review.maxScore} />
        </div>
      </div>

      {hasPaper ? (
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          <PaperViewer pages={review.pages} />
          <FeedbackPanel review={review} />
        </div>
      ) : (
        <FeedbackPanel review={review} />
      )}

      {review.canEdit ? (
        <ChangeStudentIdDialog
          reviewId={reviewId}
          currentId={review.studentId}
          open={changingId}
          onOpenChange={setChangingId}
        />
      ) : null}
    </div>
  )
}
