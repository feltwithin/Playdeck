"use client"

import { useQuery } from "convex-helpers/react/cache/hooks"
import Link from "next/link"

import { api } from "@/convex/_generated/api"
import type { Id } from "@/convex/_generated/dataModel"
import type { SubmitOffer } from "@/convex/dojo/student/practice"
import { Button, buttonVariants, cn } from "@/design-system"

import { sliceArgs } from "./lesson-slice-player"

// Same variant/size as the sibling <Button>s so the row shares weight and size.
const ACTION_TEXT = "text-sm"
const LINK_PRIMARY = cn(buttonVariants({ size: "lg" }), ACTION_TEXT)

type Copy = { title: string; body: string }

// Copy stays vague on purpose: it never names a skill or says what builds on
// what, so the prerequisite graph isn't revealed.
function lessonCopy(reason: string): Copy {
  switch (reason) {
    case "routed_prereq":
      return {
        title: "Dojo suggests a lesson",
        body: "Dojo thinks a short lesson will help here.",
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
        body: "Dojo thinks a short lesson will help before you keep going.",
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
  onKeepPracticing,
  keepPracticingDisabled = false,
  onReviewFirst,
}: {
  offer: Exclude<SubmitOffer, { kind: "probe" }>
  slug: string
  onKeepPracticing: () => void
  /** Stands in for Continue on this screen, so it waits for the save too. */
  keepPracticingDisabled?: boolean
  /** Serves an early review of the prerequisite (no due date is changed). */
  onReviewFirst: (kpId: SubmitOffer["kpId"]) => void
}) {
  const lessonHref = (key: string, kpId: string, section?: string) =>
    `/dojo/${slug}/lesson/${encodeURIComponent(key)}?kp=${kpId}` +
    (section ? `&ex=${encodeURIComponent(section)}` : "")

  // Warm the slice the player will ask for (the same args, see
  // `sliceArgs`). The cached hook keeps the subscription alive after this
  // panel unmounts, so opening is instant.
  const warmLessonKey =
    offer.kind === "lesson"
      ? offer.lessonKey
      : offer.kind === "didnt_help"
        ? offer.alternativeLessonKey
        : undefined
  const section = offer.kind === "lesson" ? offer.sectionKey : undefined
  useQuery(
    api.dojo.student.lessons.getLessonSlice,
    warmLessonKey
      ? sliceArgs(slug, warmLessonKey, offer.kpId as Id<"dojoKps">, section)
      : "skip"
  )

  let copy: Copy
  let primary: React.ReactNode = null
  let note: string | null = null

  if (offer.kind === "lesson") {
    copy = lessonCopy(offer.reason)
    primary = (
      <Link
        href={lessonHref(offer.lessonKey, offer.kpId, offer.sectionKey)}
        prefetch
        className={LINK_PRIMARY}
      >
        See what helps
      </Link>
    )
  } else if (offer.kind === "review_first") {
    const reviewKpId = offer.kpId
    copy = {
      title: "A quick review first",
      body: "Dojo thinks a quick review will help before you keep going.",
    }
    primary = (
      <Button
        type="button"
        size="lg"
        className={ACTION_TEXT}
        onClick={() => onReviewFirst(reviewKpId)}
      >
        Start review
      </Button>
    )
  } else {
    copy = offer.alternativeLessonKey
      ? {
          title: "Let's try it another way",
          body: "That lesson didn't click. Here's a different take on the same idea.",
        }
      : {
          title: "This is a hard one, and you're powering through",
          body: "Take a look at the solution above, then keep going.",
        }
    if (offer.alternativeLessonKey) {
      primary = (
        <Link
          href={lessonHref(offer.alternativeLessonKey, offer.kpId)}
          prefetch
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
