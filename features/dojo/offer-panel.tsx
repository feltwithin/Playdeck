"use client"

import Link from "next/link"

import type { SubmitOffer } from "@/convex/dojo/student/practice"
import { Button, buttonVariants, cn } from "@/design-system"

// Same variant/size as the sibling <Button>s so the row shares weight and size.
const ACTION_TEXT = "text-sm"
const LINK_PRIMARY = cn(buttonVariants({ size: "lg" }), ACTION_TEXT)

type Copy = { title: string; body: string }

function lessonCopy(
  reason: string,
  offerKp: string,
  targetKp: string
): Copy {
  switch (reason) {
    case "repeated_dont_know":
      return {
        title: "A short lesson will help",
        body: `You've pressed “I don't know” twice in a row on ${offerKp}.`,
      }
    case "routed_prereq":
      return {
        title: `Learn ${offerKp} first`,
        body: `${targetKp} builds on ${offerKp}, and that question shows it needs a lesson.`,
      }
    case "review_lapse":
      return {
        title: "Time for a refresher",
        body: "It's been a while. A quick recap will bring it back.",
      }
    case "new_topic":
      return {
        title: "Something new",
        body: "This one's new to you. A short lesson will get you started.",
      }
    default:
      return {
        title: "A short lesson will help",
        body: `The last few answers on ${offerKp} suggest a lesson first.`,
      }
  }
}

/**
 * What the engine decided after an attempt (student-experience.md §3): a
 * lesson, a quick review of a prerequisite, or the "lesson didn't help" path.
 * Inline rather than a modal so the worked solution above stays readable.
 * A foundation question isn't an offer: the screen just serves it next.
 */
export function OfferPanel({
  offer,
  slug,
  kpTitle,
  targetKpId,
  onKeepPracticing,
  keepPracticingDisabled = false,
  onReviewFirst,
}: {
  offer: Exclude<SubmitOffer, { kind: "probe" }>
  slug: string
  kpTitle: (kpId: string) => string
  /** The KP the student was answering (differs from the lesson's KP when routed). */
  targetKpId: string
  onKeepPracticing: () => void
  /** Stands in for Continue on this screen, so it waits for the save too. */
  keepPracticingDisabled?: boolean
  /** Serves an early review of the prerequisite (no due date is changed). */
  onReviewFirst: (kpId: SubmitOffer["kpId"]) => void
}) {
  const lessonHref = (key: string, kpId: string) =>
    `/dojo/${slug}/lesson/${encodeURIComponent(key)}?kp=${kpId}`

  let copy: Copy
  let primary: React.ReactNode = null
  let note: string | null = null

  if (offer.kind === "lesson") {
    copy = lessonCopy(
      offer.reason,
      kpTitle(offer.kpId),
      kpTitle(targetKpId)
    )
    primary = (
      <Link href={lessonHref(offer.lessonKey, offer.kpId)} className={LINK_PRIMARY}>
        Start lesson
      </Link>
    )
  } else if (offer.kind === "review_first") {
    const reviewKpId = offer.kpId
    copy = {
      title: "A quick review first",
      body: `${kpTitle(offer.thenKpId)} builds on ${kpTitle(offer.kpId)}, which may have faded. A short review first?`,
    }
    primary = (
      <Button
        type="button"
        size="lg"
        className={ACTION_TEXT}
        onClick={() => onReviewFirst(reviewKpId)}
      >
        Quick review of {kpTitle(offer.kpId)}
      </Button>
    )
  } else {
    copy = offer.alternativeLessonKey
      ? {
          title: "Let's try it another way",
          body: "That lesson didn't click. Here's a different take on the same idea.",
        }
      : {
          title: "This one's tough",
          body: "Go through the solution above, then keep going or take a break.",
        }
    if (offer.alternativeLessonKey) {
      primary = (
        <Link
          href={lessonHref(offer.alternativeLessonKey, offer.kpId)}
          className={LINK_PRIMARY}
        >
          Try another lesson
        </Link>
      )
    }
    if (offer.hasClass) {
      note =
        "Your teacher has been let know you're stuck on this. Keep going or take a break."
    }
  }

  return (
    <section
      aria-live="polite"
      className="space-y-3 rounded-2xl border-2 border-[#4a7fd4]/30 bg-[#4a7fd4]/10 p-4 text-[#1c2740]"
    >
      <div className="space-y-1">
        <h3 className="font-display text-lg font-medium">{copy.title}</h3>
        <p className="text-sm text-[#1c2740]/75">{copy.body}</p>
        {note ? <p className="text-sm text-[#1c2740]/75">{note}</p> : null}
      </div>
      <div className="flex flex-wrap items-center gap-3">
        {primary}
        <Button
          type="button"
          variant="outline"
          size="lg"
          className={ACTION_TEXT}
          disabled={keepPracticingDisabled}
          onClick={onKeepPracticing}
        >
          Keep practicing
        </Button>
      </div>
    </section>
  )
}
