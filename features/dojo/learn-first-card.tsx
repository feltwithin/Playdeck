"use client"

import { useQuery } from "convex-helpers/react/cache/hooks"
import Link from "next/link"

import type { ServeResult } from "@/convex/dojo/student/practice"
import { api } from "@/convex/_generated/api"
import { Button, buttonVariants, cn } from "@/design-system"

import { sliceArgs } from "./lesson-slice-player"

export type LearnFirst = Extract<ServeResult, { kind: "lesson" }>

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`

/**
 * Learn First (engine.md §4c): a new topic opens with its lesson. The student
 * can still go straight to questions; the first answer opens the topic, so
 * this card doesn't come back for it.
 */
export function LearnFirstCard({
  lesson,
  slug,
  onQuestionsFirst,
  onNotReady,
  ready = false,
  disabled = false,
}: {
  lesson: LearnFirst
  slug: string
  onQuestionsFirst: () => void
  /** "I'm not ready": check the foundations this topic builds on. */
  onNotReady: () => void
  /** The check found nothing missing below this topic. */
  ready?: boolean
  disabled?: boolean
}) {
  // Warm the slice the player asks for first (the part for this KP), so
  // opening is instant (see offer-panel).
  useQuery(
    api.dojo.student.lessons.getLessonSlice,
    sliceArgs(slug, lesson.lessonKey, lesson.kpId, undefined)
  )

  const contents = [
    lesson.examples > 0 ? plural(lesson.examples, "worked example") : null,
    lesson.checks > 0 ? plural(lesson.checks, "quick check") : null,
  ].filter(Boolean)

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col items-center gap-5 rounded-3xl bg-white/75 px-6 py-8 text-center shadow-[0_12px_40px_-12px_rgba(28,39,64,0.25)] ring-1 ring-white sm:px-10 sm:py-10">
      <p className="rounded-full bg-[#dbe7ff] px-4 py-1.5 text-sm font-semibold text-[#1c2740]/80 ring-1 ring-[#b9cff7]">
        New topic
      </p>
      <div className="space-y-2">
        <h2 className="font-display text-3xl font-medium text-balance text-[#1c2740]">
          {lesson.kpTitle}
        </h2>
        <p className="mx-auto max-w-md text-balance text-[#1c2740]/70">
          A short lesson first, about {lesson.estMinutes} min
          {contents.length > 0 ? `: ${contents.join(", ")}` : ""}. Then a few
          easier questions to lock it in.
        </p>
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        <Link
          href={`/dojo/${slug}/lesson/${encodeURIComponent(lesson.lessonKey)}?kp=${lesson.kpId}&lf=1`}
          prefetch
          className={cn(buttonVariants({ size: "lg" }), "text-sm")}
        >
          Start lesson
        </Link>
        <Button
          type="button"
          variant="outline"
          size="lg"
          className="text-sm"
          disabled={disabled}
          onClick={onQuestionsFirst}
        >
          Questions first
        </Button>
      </div>
      {ready ? (
        <p className="max-w-md text-sm text-balance text-[#1c2740]/70" role="status">
          You&apos;ve got what this builds on. Start the lesson when you&apos;re set.
        </p>
      ) : (
        <button
          type="button"
          disabled={disabled}
          onClick={onNotReady}
          title="Dojo asks a quick question or two on what this builds on"
          className="text-sm font-semibold text-[#1c2740]/60 underline-offset-2 outline-none hover:text-[#1c2740] hover:underline focus-visible:ring-4 focus-visible:ring-white/50 disabled:opacity-50"
        >
          I&apos;m not ready
        </button>
      )}
    </div>
  )
}
