"use client"

import { useMutation } from "convex/react"
import { useQuery } from "convex-helpers/react/cache/hooks"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import { useEffect, useRef, useState } from "react"

import { api } from "@/convex/_generated/api"
import type { Id } from "@/convex/_generated/dataModel"
import { Alert, AlertDescription, Button } from "@/design-system"
import { ClearSkyBackground } from "@/design-system/components/clear-sky-background"
import { useSound } from "@/features/feedback/sound"
import { GlassPanel } from "@/features/live/join-shell"
import { FrostProgress } from "@/features/slides/frost-stage"
import { localDay } from "./day"
import { ReportSheet } from "./report-sheet"
import { DojoPageLoader } from "./sketch-loader"
import {
  LessonBlockCard,
  isBlockDone,
  useLessonBlockState,
} from "@/features/takeaway/components/lesson-block-runner"
import type { LessonBlock } from "@/features/takeaway/parse-lesson-blocks"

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

  const slice = useQuery(
    api.dojo.student.lessons.getLessonSlice,
    kpId ? { slug, lessonKey, kpId } : "skip"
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

  async function finish(kind: "complete" | "abandon") {
    if (!slice) return
    setPending(kind)
    setError(null)
    const args = {
      courseId: slice.courseId,
      lessonId: slice.lessonId,
      kpId: slice.kpId,
    }
    try {
      if (kind === "complete") {
        await completeLesson({ ...args, day: localDay(Date.now()) })
        // Start on the lesson's KP without locking to it; Continue interleaves after.
        router.replace(`/dojo/${slug}?start=${slice.kpId}`)
      } else {
        await abandonLesson(args)
        router.replace(`/dojo/${slug}`)
      }
    } catch (e) {
      setError(errorMessage(e))
      setPending(null)
    }
  }

  return (
    <div className="live-frost relative flex h-svh min-h-[32rem] flex-col">
      <ClearSkyBackground />
      <header className="relative z-20 shrink-0 px-3 pt-3 pb-2 sm:px-6 sm:pt-4">
        <div className="glass-panel flex items-center gap-3 rounded-3xl p-3 sm:px-5">
          <div className="min-w-0 flex-1">
            <h1 className="truncate text-base font-bold text-[#1c2740]">
              {slice.lessonTitle}
            </h1>
            <p className="truncate text-xs text-[#1c2740]/65">
              {slice.kpTitle}
            </p>
          </div>
          {total > 0 ? (
            <div className="hidden w-40 sm:block">
              <FrostProgress
                value={Math.min(step, total)}
                max={total}
                label={`${Math.min(step, total)} of ${total} done`}
              />
            </div>
          ) : null}
          <button
            type="button"
            disabled={pending !== null}
            onClick={() => void finish("abandon")}
            className="text-sm font-semibold text-[#1c2740]/70 underline-offset-2 hover:underline disabled:opacity-50"
          >
            Exit
          </button>
        </div>
      </header>

      <div className="flex min-h-0 flex-1 flex-col px-3 pb-3 sm:px-6 sm:pb-6">
        <div className="glass-panel frost-stage relative min-h-0 flex-1 overflow-auto">
          <div className="mx-auto flex w-full max-w-2xl flex-col gap-5 px-5 pt-8 pb-20 md:px-10">
            {error ? (
              <Alert variant="error">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            ) : null}

            {blocks.slice(0, Math.min(step + 1, total)).map((block, i) => (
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
                {slice.blockIndexes[i] !== undefined ? (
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

            {atEnd ? (
              <div
                ref={endRef}
                className="scroll-mt-6 space-y-4 text-left text-[#1c2740]"
              >
                <h2 className="font-display text-2xl font-medium">
                  That&apos;s the lesson
                </h2>
                <p className="text-[#1c2740]/70">
                  Ready to practise {slice.kpTitle}? Dojo will start with easier
                  questions.
                </p>
                <Button
                  type="button"
                  size="lg"
                  pending={pending === "complete"}
                  disabled={pending !== null}
                  onClick={() => void finish("complete")}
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
