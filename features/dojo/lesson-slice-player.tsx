"use client"

import { useMutation } from "convex/react"
import { useQuery } from "convex-helpers/react/cache/hooks"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import { useEffect, useRef, useState } from "react"

import { api } from "@/convex/_generated/api"
import type { Id } from "@/convex/_generated/dataModel"
import { Alert, AlertDescription, Button, toast } from "@/design-system"
import { ClearSkyBackground } from "@/design-system/components/clear-sky-background"
import { useSound } from "@/features/feedback/sound"
import { GlassPanel } from "@/features/live/join-shell"
import { localDay } from "./day"
import { ReportSheet } from "./report-sheet"
import { DojoPageLoader } from "./sketch-loader"
import {
  LessonBlockCard,
  isBlockDone,
  useLessonBlockState,
} from "@/features/takeaway/components/lesson-block-runner"
import type { LessonBlock } from "@/features/takeaway/parse-lesson-blocks"

/**
 * Shown before any card. The lesson opens on the one part that helps with the
 * student's question; the whole lesson is a second choice, never the default.
 * When the part is the whole lesson there is nothing to choose between.
 */
function ScopeChooser({
  kpTitle,
  lessonTitle,
  partSize,
  fullSize,
  onChoose,
}: {
  kpTitle: string
  lessonTitle: string
  partSize: number
  fullSize: number
  onChoose: (scope: "part" | "full") => void
}) {
  const hasMore = fullSize > partSize
  return (
    <GlassPanel className="space-y-5 p-6 text-[#1c2740]">
      <div className="space-y-2">
        <h2 className="font-display text-2xl font-medium">
          Here&apos;s the part that helps
        </h2>
        <p className="text-[#1c2740]/75">
          Dojo found the piece of this lesson that goes with your question:{" "}
          <span className="font-semibold">{kpTitle}</span>. You&apos;ll get a
          short explanation, worked examples and a few quick checks, then you&apos;re
          straight back to practice.
        </p>
        <p className="text-sm text-[#1c2740]/60">
          {partSize} {partSize === 1 ? "card" : "cards"}
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <Button type="button" size="lg" onClick={() => onChoose("part")}>
          {hasMore ? "Continue with this part" : "Start the lesson"}
        </Button>
        {hasMore ? (
          <Button
            type="button"
            variant="outline"
            size="lg"
            onClick={() => onChoose("full")}
          >
            View full lesson
          </Button>
        ) : null}
      </div>
      {hasMore ? (
        <p className="text-sm text-[#1c2740]/60">
          The full lesson walks through everything in {lessonTitle}, from the
          first idea on, {fullSize} cards in all.
        </p>
      ) : null}
    </GlassPanel>
  )
}

function errorMessage(e: unknown): string {
  const data = (e as { data?: unknown } | null)?.data
  return typeof data === "string" ? data : "Something went wrong. Try again."
}

/**
 * A KP slice of a Dojo lesson (student-experience.md §4). Blocks are the
 * TakeAway blocks and grade locally; nothing about check answers reaches the
 * server. Only completing (Continue) or leaving (Exit) is recorded.
 */
export function DojoLessonSlicePlayer({
  slug,
  lessonKey,
}: {
  slug: string
  lessonKey: string
}) {
  const router = useRouter()
  const kpId = useSearchParams().get("kp") as Id<"dojoKps"> | null
  const sound = useSound("player")

  // The student first picks how much to take in: the part that helps with
  // this KP (the default, and what the offer panel warms), or the whole lesson.
  const [scope, setScope] = useState<"part" | "full">("part")
  const [chosen, setChosen] = useState(false)

  const slice = useQuery(
    api.dojo.student.lessons.getLessonSlice,
    kpId
      ? { slug, lessonKey, kpId, ...(scope === "full" ? { scope } : {}) }
      : "skip"
  )
  const startLesson = useMutation(api.dojo.student.lessons.startLesson)
  const completeLesson = useMutation(api.dojo.student.lessons.completeLesson)
  const abandonLesson = useMutation(api.dojo.student.lessons.abandonLesson)

  const state = useLessonBlockState({
    onResult: (correct) => sound.play(correct ? "correct" : "wrong"),
  })
  const [step, setStep] = useState(0)
  const [pending, setPending] = useState<"complete" | "abandon" | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [reportIndex, setReportIndex] = useState<number | null>(null)
  const [reportOpen, setReportOpen] = useState(false)
  const cardRefs = useRef<(HTMLElement | null)[]>([])
  const endRef = useRef<HTMLDivElement | null>(null)

  // Bring the newly added card (or the end panel) into view on each step.
  const prevStep = useRef(step)
  useEffect(() => {
    if (prevStep.current === step) return
    prevStep.current = step
    const el = cardRefs.current[step] ?? endRef.current
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
    el?.scrollIntoView({
      behavior: reduced ? "auto" : "smooth",
      block: "start",
    })
  }, [step])

  // Mark the offer started once, as soon as the slice resolves.
  const startedFor = useRef<string | null>(null)
  useEffect(() => {
    if (!slice) return
    const key = `${slice.lessonId}:${slice.kpId}`
    if (startedFor.current === key) return
    startedFor.current = key
    void startLesson({
      courseId: slice.courseId,
      lessonId: slice.lessonId,
      kpId: slice.kpId,
    }).catch(() => {
      // Starting is bookkeeping; completion creates the row if it's missing.
    })
  }, [slice, startLesson])

  if (!kpId || slice === null) {
    return (
      <div className="flex min-h-svh items-center justify-center p-6">
        <ClearSkyBackground />
        <GlassPanel className="max-w-sm space-y-3 p-6 text-center text-[#1c2740]">
          <p className="font-bold">This lesson isn&apos;t available</p>
          <Link
            href={`/dojo/${slug}`}
            className="inline-flex h-11 w-full items-center justify-center rounded-xl bg-[#1c2740] text-[0.9375rem] font-semibold text-white"
          >
            Back to practice
          </Link>
        </GlassPanel>
      </div>
    )
  }
  if (slice === undefined) return <DojoPageLoader />

  const blocks = slice.blocks as unknown as LessonBlock[]
  const total = blocks.length
  const atEnd = step >= total
  const lessonRef = `${slice.lessonId}`

  // Navigate immediately and let the save land behind us. The Convex client
  // sends mutations in order, so the destination's queries and mutations are
  // sequenced after this one; a failure surfaces as a toast on the new page.
  function finish(kind: "complete" | "abandon") {
    if (!slice) return
    setPending(kind)
    setError(null)
    const args = {
      courseId: slice.courseId,
      lessonId: slice.lessonId,
      kpId: slice.kpId,
    }
    if (kind === "complete") {
      completeLesson({ ...args, day: localDay(Date.now()) }).catch((e) =>
        toast.error(errorMessage(e))
      )
      // Start on the lesson's KP without locking to it; Continue interleaves after.
      router.replace(`/dojo/${slug}?start=${slice.kpId}`)
    } else {
      abandonLesson(args).catch((e) => toast.error(errorMessage(e)))
      router.replace(`/dojo/${slug}`)
    }
  }

  return (
    <div className="live-frost relative flex h-svh min-h-[32rem] flex-col">
      <ClearSkyBackground />
      <header className="relative z-20 shrink-0 px-3 pt-3 pb-2 sm:px-6 sm:pt-4">
        <div className="glass-panel relative flex items-center gap-3 overflow-hidden rounded-3xl p-3 sm:px-5">
          {total > 0 ? (
            <div
              role="progressbar"
              aria-label={`${Math.min(step, total)} of ${total} done`}
              aria-valuemin={0}
              aria-valuemax={total}
              aria-valuenow={Math.min(step, total)}
              className="pointer-events-none absolute inset-y-0 left-0 bg-linear-to-r from-[#8db4ee]/10 to-[#4a7fd4]/25 transition-[width] duration-700 ease-(--ease-out) motion-reduce:transition-none"
              style={{ width: `${(Math.min(step, total) / total) * 100}%` }}
            >
              <span
                aria-hidden
                className="absolute inset-y-0 right-0 w-px bg-[#4a7fd4]/40"
              />
            </div>
          ) : null}
          <div className="relative min-w-0 flex-1">
            <h1 className="truncate text-base font-bold text-[#1c2740]">
              {slice.lessonTitle}
            </h1>
            <p className="truncate text-xs text-[#1c2740]/65">
              {chosen && scope === "full" ? "Full lesson" : slice.kpTitle}
            </p>
          </div>
          <button
            type="button"
            disabled={pending !== null}
            onClick={() => finish("abandon")}
            className="relative text-sm font-semibold text-[#1c2740]/70 underline-offset-2 hover:underline disabled:opacity-50"
          >
            Exit
          </button>
        </div>
      </header>

      <div className="flex min-h-0 flex-1 flex-col px-3 pb-3 sm:px-6 sm:pb-6">
        <div className="relative min-h-0 flex-1 overflow-auto">
          <div className="mx-auto flex w-full max-w-2xl flex-col gap-5 px-1 pt-4 pb-20 sm:px-3">
            {error ? (
              <Alert variant="error">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            ) : null}

            {!chosen ? (
              <ScopeChooser
                kpTitle={slice.kpTitle}
                lessonTitle={slice.lessonTitle}
                partSize={slice.partSize}
                fullSize={slice.fullSize}
                onChoose={(next) => {
                  setStep(0)
                  setScope(next)
                  setChosen(true)
                }}
              />
            ) : null}

            {(chosen ? blocks.slice(0, Math.min(step + 1, total)) : []).map((block, i) => (
              <section
                key={`${block.type}-${i}`}
                ref={(el) => {
                  cardRefs.current[i] = el
                }}
                className="flex scroll-mt-6 flex-col gap-2"
              >
                <LessonBlockCard
                  block={block}
                  index={i}
                  lessonId={lessonRef}
                  state={state}
                  onContinue={
                    i === step &&
                    (isBlockDone(block, i, state) || block.type === "content")
                      ? () => setStep((s) => s + 1)
                      : undefined
                  }
                />
                {i === Math.min(step, total - 1) &&
                slice.blockIndexes[i] !== undefined ? (
                  <button
                    type="button"
                    className="self-end text-sm font-semibold text-[#1c2740]/60 underline-offset-2 outline-none hover:text-[#1c2740] hover:underline focus-visible:ring-4 focus-visible:ring-white/50"
                    onClick={() => {
                      setReportIndex(i)
                      setReportOpen(true)
                    }}
                  >
                    Report a problem
                  </button>
                ) : null}
              </section>
            ))}

            {chosen && atEnd ? (
              <div
                ref={endRef}
                className="scroll-mt-6 space-y-4 text-left text-[#1c2740]"
              >
                <h2 className="font-display text-2xl font-medium">
                  {scope === "full" ? "That's the whole lesson" : "That's the part"}
                </h2>
                <p className="text-[#1c2740]/70">
                  Back to practice on {slice.kpTitle}. Dojo will start with
                  easier questions and build up from there.
                </p>
                <Button
                  type="button"
                  size="lg"
                  pending={pending === "complete"}
                  disabled={pending !== null}
                  onClick={() => finish("complete")}
                >
                  Continue
                </Button>
              </div>
            ) : null}
          </div>
        </div>
      </div>
      {reportIndex !== null && slice.blockIndexes[reportIndex] !== undefined ? (
        <ReportSheet
          key={reportIndex}
          open={reportOpen}
          onOpenChange={setReportOpen}
          courseId={slice.courseId}
          target={{
            kind: "lessonBlock",
            lessonId: slice.lessonId,
            blockIndex: slice.blockIndexes[reportIndex],
          }}
        />
      ) : null}
    </div>
  )
}
