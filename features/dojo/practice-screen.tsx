"use client"

import { useMutation } from "convex/react"
import { useQuery } from "convex-helpers/react/cache/hooks"
import { AnimatePresence } from "framer-motion"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import { useCallback, useEffect, useMemo, useRef, useState } from "react"

import type { ServeResult, SubmitResult } from "@/convex/dojo/student/practice"
import { api } from "@/convex/_generated/api"
import type { Id } from "@/convex/_generated/dataModel"
import { Alert, AlertDescription, Button } from "@/design-system"
import { ClearSkyBackground } from "@/design-system/components/clear-sky-background"
import { slideMarkdownToSafeHtml } from "@/features/decks/render-slide-markdown"
import { Confetti } from "@/features/feedback/confetti"
import { useSound } from "@/features/feedback/sound"
import { useAuthUser } from "@/features/live/auth-provider"
import { GlassPanel } from "@/features/live/join-shell"
import { StageOverlay } from "@/features/slides/frost-stage"
import { QuestionSlideCard } from "@/features/slides/question-slide-card"

import { ChangeFocusDialog, type CourseMap } from "./change-focus"
import { FocusHeader, type FocusInfo } from "./focus-header"
import { OfferPanel } from "./offer-panel"
import { PlacementFlow, PlacementOffer } from "./placement-flow"
import { ReportSheet } from "./report-sheet"
import {
  type DojoGrade,
  type DojoResponse,
  gradeServedItem,
  responseLatex,
  servedItemToQuestionBlock,
  typedResultIndex,
} from "./grade"
import { DojoPageLoader, SketchLoader } from "./sketch-loader"
import { SolutionSteps } from "./solution-steps"

type ServedItem = Extract<ServeResult, { kind: "item" }>["item"]

type SavePayload = {
  responseType: "answer" | "skip" | "dont_know"
  response?: DojoResponse
  correct?: boolean
}

/** What happened on the current item, from the student's side. */
type Round = {
  phase: "answered" | "gave_up"
  response?: DojoResponse
  grade?: DojoGrade
  payload: SavePayload
  save:
    | { status: "saving" }
    | { status: "saved"; result: SubmitResult }
    | { status: "error"; message: string }
}

const MINUTE_MS = 60_000

function errorMessage(e: unknown): string {
  const data = (e as { data?: unknown } | null)?.data
  if (typeof data === "string") return data
  return "Something went wrong. Try again."
}

/** FSRS dues can be hours away, so near ones read as a countdown. */
export function formatNextReview(dueMs: number, nowMs: number): string {
  const minutes = Math.max(Math.ceil((dueMs - nowMs) / MINUTE_MS), 1)
  if (minutes < 60) return `in ${minutes} min`
  if (minutes < 24 * 60) {
    const h = Math.floor(minutes / 60)
    const m = minutes % 60
    return m === 0 ? `in ${h} h` : `in ${h} h ${m} min`
  }
  return new Date(dueMs).toLocaleString(undefined, {
    weekday: "short",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  })
}

/**
 * Dojo's main screen: the live viewer's frosted chrome and question card,
 * with Alcumus-style focus controls. Feedback is graded in the browser from
 * the key that shipped with the item; the server call only moves the ring.
 */
export function DojoPracticeScreen({ slug }: { slug: string }) {
  const router = useRouter()
  const params = useSearchParams()
  const { user } = useAuthUser()
  const sound = useSound("player")

  // Queries can't read the clock, so the client supplies it, a minute at a time.
  const [nowMs, setNowMs] = useState(
    () => Math.floor(Date.now() / MINUTE_MS) * MINUTE_MS
  )
  useEffect(() => {
    const id = window.setInterval(
      () => setNowMs(Math.floor(Date.now() / MINUTE_MS) * MINUTE_MS),
      MINUTE_MS
    )
    return () => window.clearInterval(id)
  }, [])

  const map = useQuery(api.dojo.student.course.getCourse, { slug, nowMs })
  const courseId = map?.course.id

  const serveNext = useMutation(api.dojo.student.practice.serveNext)
  const submitAttempt = useMutation(api.dojo.student.practice.submitAttempt)

  const focusParam = params.get("kp") as Id<"dojoKps"> | null
  // `?start=` (after a lesson) serves that KP once and is then dropped, so it
  // never locks the focus the way `?kp=` does.
  const startParam = params.get("start") as Id<"dojoKps"> | null
  const startRef = useRef(startParam)
  const [served, setServed] = useState<ServeResult | null>(null)
  const [serveError, setServeError] = useState<string | null>(null)
  const [round, setRound] = useState<Round | null>(null)
  const [focusOpen, setFocusOpen] = useState(false)
  const [reportOpen, setReportOpen] = useState(false)

  // Placement (engine.md §4a): offered on a first visit; "I know this" runs
  // a test-out of one KP. Practice serving waits until it's over.
  const startPlacement = useMutation(api.dojo.student.placement.startPlacement)
  const [placementRunning, setPlacementRunning] = useState(false)
  const [placementSettled, setPlacementSettled] = useState(false)
  if (map?.placement.active && !placementRunning && !placementSettled) {
    setPlacementRunning(true)
  }
  const placementMode: "offer" | "flow" | null = placementRunning
    ? "flow"
    : map?.placement.offer && !placementSettled
      ? "offer"
      : null
  const inPlacement = placementMode !== null

  const load = useCallback(
    async (kpId: Id<"dojoKps"> | null) => {
      if (!courseId) return
      try {
        const result = await serveNext({ courseId, kpId: kpId ?? undefined })
        setServed(result)
        setRound(null)
      } catch (e) {
        setServeError(errorMessage(e))
      }
    },
    [courseId, serveNext]
  )

  // First item, and whenever the focus changes.
  useEffect(() => {
    if (!courseId || inPlacement) return
    let cancelled = false
    const start = startRef.current
    startRef.current = null
    serveNext({ courseId, kpId: focusParam ?? start ?? undefined })
      .then((result) => {
        if (cancelled) return
        setServed(result)
        setRound(null)
      })
      .catch((e) => {
        if (!cancelled) setServeError(errorMessage(e))
      })
    return () => {
      cancelled = true
    }
  }, [courseId, focusParam, serveNext, inPlacement])

  useEffect(() => {
    if (startParam) router.replace(`/dojo/${slug}`)
  }, [startParam, router, slug])

  const item: ServedItem | null = served?.kind === "item" ? served.item : null

  // ── Header data: the KP being practised, from the live map ──
  const kpById = useMemo(() => {
    const out = new Map<string, CourseMap["topics"][number]["kps"][number]>()
    for (const topic of map?.topics ?? []) {
      for (const kp of topic.kps) out.set(kp.id, kp)
    }
    return out
  }, [map])
  const focusKp = item
    ? kpById.get(item.kpId)
    : focusParam
      ? kpById.get(focusParam)
      : undefined
  const focus: FocusInfo | null = focusKp
    ? {
        title: focusKp.title,
        pPass: focusKp.pPass,
        passAt: map?.course.passRingTarget ?? 0.8,
        passed: focusKp.status === "passed",
      }
    : null

  // While the next item loads `focus` goes null; hold the last one so the
  // header bar stays put and then moves, instead of emptying and refilling.
  const [lastFocus, setLastFocus] = useState<FocusInfo | null>(null)
  if (
    focus &&
    (lastFocus?.title !== focus.title ||
      lastFocus.pPass !== focus.pPass ||
      lastFocus.passed !== focus.passed ||
      lastFocus.passAt !== focus.passAt)
  ) {
    setLastFocus(focus)
  }
  const shownFocus = focus ?? lastFocus

  // The review chip holds its last value while the next item loads, so it
  // doesn't blink out between two reviews.
  const itemReviewLeft = item ? (item.review?.left ?? null) : undefined
  const [lastReviewLeft, setLastReviewLeft] = useState<number | null>(null)
  if (itemReviewLeft !== undefined && itemReviewLeft !== lastReviewLeft) {
    setLastReviewLeft(itemReviewLeft)
  }

  // ── Answering ──
  const save = useCallback(
    async (payload: SavePayload, forItem: ServedItem) => {
      if (!courseId) return
      try {
        const result = await submitAttempt({
          courseId,
          itemId: forItem.itemId,
          responseType: payload.responseType,
          response: payload.response,
          correct: payload.correct,
          answerHash: forItem.answerHash,
        })
        setRound((r) => (r ? { ...r, save: { status: "saved", result } } : r))
        if (result.passedNow) sound.play("fanfare")
      } catch (e) {
        setRound((r) =>
          r ? { ...r, save: { status: "error", message: errorMessage(e) } } : r
        )
      }
    },
    [courseId, submitAttempt, sound]
  )

  async function answer(response: DojoResponse) {
    if (!item || round) return
    let grade: DojoGrade
    try {
      grade = await gradeServedItem(item, response)
    } catch {
      setServeError("Could not check that answer. Reload and try again.")
      return
    }
    sound.play(grade.correct ? "correct" : "wrong")
    const payload: SavePayload = {
      responseType: "answer",
      response,
      correct: grade.correct,
    }
    setRound({
      phase: "answered",
      response,
      grade,
      payload,
      save: { status: "saving" },
    })
    void save(payload, item)
  }

  function giveUp() {
    if (!item || round) return
    sound.play("reveal")
    const payload: SavePayload = { responseType: "dont_know" }
    setRound({ phase: "gave_up", payload, save: { status: "saving" } })
    void save(payload, item)
  }

  async function skip() {
    if (!item || !courseId || round) return
    try {
      await submitAttempt({
        courseId,
        itemId: item.itemId,
        responseType: "skip",
        answerHash: item.answerHash,
      })
      setServed(null)
      await load(focusParam)
    } catch (e) {
      setServeError(errorMessage(e))
    }
  }

  function next() {
    if (round?.save.status !== "saved") return
    const passed = round.save.result.passedNow
    setServed(null)
    setRound(null)
    // A passed focus hands control back to the engine.
    if (passed && focusParam) {
      router.replace(`/dojo/${slug}`)
    } else {
      void load(focusParam)
    }
  }

  // "Quick review": review that KP now (an early review; FSRS handles it).
  // Dropping the focus afterwards resumes the served review, then Continue
  // takes over.
  async function startReview(kpId: Id<"dojoKps">) {
    if (!courseId) return
    setServed(null)
    setRound(null)
    try {
      const result = await serveNext({ courseId, kpId, review: true })
      if (focusParam) router.replace(`/dojo/${slug}`)
      else setServed(result)
    } catch (e) {
      setServeError(errorMessage(e))
    }
  }

  // "I know this": test out of the current KP (and what it builds on).
  async function testOut() {
    if (!item || !courseId || round) return
    try {
      await startPlacement({ courseId, kpId: item.kpId })
      setServed(null)
      setPlacementRunning(true)
    } catch (e) {
      setServeError(errorMessage(e))
    }
  }

  function endPlacement() {
    setPlacementRunning(false)
    setPlacementSettled(true)
    setServed(null)
    setRound(null)
    // A focus the student just tested out of hands control back to the engine.
    if (focusParam) router.replace(`/dojo/${slug}`)
  }

  function changeFocus(kpId: Id<"dojoKps"> | null) {
    setFocusOpen(false)
    if (kpId === focusParam) return
    setServed(null)
    setRound(null)
    router.replace(kpId ? `/dojo/${slug}?kp=${kpId}` : `/dojo/${slug}`)
  }

  // ── Render ──
  if (map === undefined) return <DojoPageLoader />

  if (map === null) {
    return (
      <div className="flex min-h-svh items-center justify-center p-6">
        <ClearSkyBackground />
        <GlassPanel className="max-w-sm space-y-3 p-6 text-center text-[#1c2740]">
          <p className="font-bold">This course isn&apos;t available</p>
          <p className="text-sm text-[#1c2740]/65">
            It may not be linked to your class yet.
          </p>
          <Link
            href="/dojo"
            className="inline-flex h-11 w-full items-center justify-center rounded-xl bg-[#1c2740] text-[0.9375rem] font-semibold text-white"
          >
            Back to Dojo
          </Link>
        </GlassPanel>
      </div>
    )
  }

  const result = round?.save.status === "saved" ? round.save.result : null
  // A foundation question is already served: Continue goes to it, no panel.
  const probeNext = result?.offer?.kind === "probe" ? result.offer : null
  const panelOffer =
    result?.offer && result.offer.kind !== "probe" ? result.offer : null
  const kpTitle = (id: string) => kpById.get(id)?.title ?? "this topic"
  const block = item ? servedItemToQuestionBlock(item) : null
  const typed = item?.format === "input"

  // The card shows an own-result state once the student has answered or given up.
  let myAnswer: number | null = null
  let myAnswerLatex: string | null = null
  if (item && round) {
    if (round.phase === "answered" && round.response && round.grade) {
      myAnswer = typed
        ? typedResultIndex(round.grade.correct)
        : round.response.kind === "option"
          ? round.response.index
          : null
      myAnswerLatex = responseLatex(item, round.response)
    } else {
      // Gave up: show the key. -1 matches no tile, so only the answer is marked.
      myAnswer = typed ? typedResultIndex(false) : -1
    }
  }
  // The Solution is the one walkthrough, shown after every answer (right or wrong).
  const solutionSteps = item?.solutionSteps ?? []
  const showSteps =
    solutionSteps.length > 0 &&
    (round?.phase === "gave_up" ||
      (round?.phase === "answered" && round.grade != null))

  return (
    <div className="live-frost relative flex h-svh min-h-[32rem] flex-col">
      <ClearSkyBackground />
      {result?.passedNow ? <Confetti key={item?.itemId} /> : null}

      <FocusHeader
        courseTitle={map.course.title}
        passed={map.totals.passed}
        total={map.totals.total}
        focus={shownFocus}
        reviewLeft={lastReviewLeft}
        onChangeFocus={() => setFocusOpen(true)}
        soundEnabled={sound.enabled}
        onToggleSound={sound.toggle}
      />

      <div className="flex min-h-0 flex-1 flex-col px-3 pb-3 sm:px-6 sm:pb-6">
        <div className="glass-panel frost-stage relative min-h-0 flex-1 overflow-hidden">
          <AnimatePresence initial={false} mode="wait">
            <StageOverlay
              key={
                placementMode
                  ? `placement:${placementMode}`
                  : item
                    ? `${item.itemId}:${item.servedAtMs}`
                    : (served?.kind ?? "loading")
              }
            >
              {placementMode && courseId ? (
                <div className="flex min-h-0 flex-1 flex-col overflow-auto px-5 pt-8 pb-20 md:px-10">
                  <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center gap-5">
                    {placementMode === "offer" ? (
                      <PlacementOffer
                        courseId={courseId}
                        onStarted={() => setPlacementRunning(true)}
                        onDeclined={() => setPlacementSettled(true)}
                      />
                    ) : (
                      <PlacementFlow courseId={courseId} onFinished={endPlacement} />
                    )}
                  </div>
                </div>
              ) : !served && !serveError ? (
                <SketchLoader
                  label="Loading next question"
                  className="absolute inset-0"
                  tone="blue"
                />
              ) : (
                <div className="flex min-h-0 flex-1 flex-col overflow-auto px-5 pt-8 pb-20 md:px-10">
                  <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center gap-5">
                    {serveError ? (
                      <Alert variant="error">
                        <AlertDescription>{serveError}</AlertDescription>
                      </Alert>
                    ) : null}

                    {item && block ? (
                      <>
                        {item.probe ? (
                          <p className="self-start rounded-full bg-white/60 px-3 py-1 text-sm font-semibold text-[#1c2740]/80 ring-1 ring-white/80">
                            Checking the basics for{" "}
                            {kpTitle(item.probe.forKpId)}
                          </p>
                        ) : null}
                        <QuestionSlideCard
                          layout="overlay"
                          variant="audience"
                          block={block}
                          state="open"
                          instantFeedback
                          showExplanation={!showSteps}
                          selfResultFootnote={null}
                          counts={block.options.map(() => 0)}
                          answeredCount={0}
                          myAnswer={myAnswer}
                          myAnswerLatex={myAnswerLatex}
                          audienceAccountId={user?.uid}
                          accountReady
                          onSubmit={(index) =>
                            void answer({ kind: "option", index })
                          }
                          onSubmitInput={(value) =>
                            void answer({ kind: "math", value })
                          }
                        />

                        {round?.grade?.mistakeMessage ? (
                          <Alert variant="warning">
                            <AlertDescription>
                              <span
                                dangerouslySetInnerHTML={{
                                  __html: slideMarkdownToSafeHtml(
                                    round.grade.mistakeMessage
                                  ),
                                }}
                              />
                            </AlertDescription>
                          </Alert>
                        ) : null}

                        {showSteps ? (
                          <SolutionSteps steps={solutionSteps} />
                        ) : null}

                        {result?.passedNow ? (
                          <Alert variant="success">
                            <AlertDescription>
                              <strong>Passed!</strong>{" "}
                              {focus?.title ?? "This topic"} is done. Dojo will
                              bring it back for review before you forget it.
                            </AlertDescription>
                          </Alert>
                        ) : null}

                        {result && panelOffer ? (
                          <OfferPanel
                            offer={panelOffer}
                            slug={slug}
                            targetKpId={item.probe?.forKpId ?? result.kpId}
                            kpTitle={kpTitle}
                            onKeepPracticing={next}
                            keepPracticingDisabled={
                              round?.save.status !== "saved"
                            }
                            onReviewFirst={(kpId) => void startReview(kpId)}
                          />
                        ) : null}

                        {round?.save.status === "error" ? (
                          <Alert variant="error">
                            <AlertDescription>
                              {round.save.message}{" "}
                              <button
                                type="button"
                                className="font-bold underline"
                                onClick={() => {
                                  setRound((r) =>
                                    r ? { ...r, save: { status: "saving" } } : r
                                  )
                                  void save(round.payload, item)
                                }}
                              >
                                Retry
                              </button>
                            </AlertDescription>
                          </Alert>
                        ) : null}

                        {probeNext ? (
                          <p className="text-sm text-[#1c2740]/75">
                            Next: a quick question on{" "}
                            <strong>{kpTitle(probeNext.kpId)}</strong>, which{" "}
                            {kpTitle(probeNext.thenKpId)} builds on.
                          </p>
                        ) : null}

                        <div className="flex flex-wrap items-center gap-3">
                          {round && panelOffer ? null : round ? (
                            <Button
                              type="button"
                              size="lg"
                              className="w-full"
                              onClick={next}
                              disabled={round.save.status !== "saved"}
                              pending={round.save.status === "saving"}
                            >
                              Continue
                            </Button>
                          ) : (
                            <>
                              {item.review?.skipsLeft === 0 ? null : (
                                <Button
                                  type="button"
                                  variant="outline"
                                  onClick={() => void skip()}
                                >
                                  Skip
                                </Button>
                              )}
                              <Button
                                type="button"
                                variant="outline"
                                onClick={giveUp}
                                title="Counts like a wrong answer and helps Dojo find the right lesson"
                              >
                                I don&apos;t know
                              </Button>
                              {item.mode === "practice" &&
                              !item.probe &&
                              focusKp?.status !== "passed" ? (
                                <Button
                                  type="button"
                                  variant="outline"
                                  onClick={() => void testOut()}
                                  title="Answer two harder questions to skip this skill and what it builds on"
                                >
                                  I know this
                                </Button>
                              ) : null}
                            </>
                          )}
                          <button
                            type="button"
                            className="ml-auto text-sm font-semibold text-[#1c2740]/60 underline-offset-2 outline-none hover:text-[#1c2740] hover:underline focus-visible:ring-4 focus-visible:ring-white/50"
                            onClick={() => setReportOpen(true)}
                          >
                            Report a problem
                          </button>
                        </div>

                      </>
                    ) : served?.kind === "caught_up" ? (
                      <div className="flex flex-col items-center gap-4 py-4 text-center">
                        <div className="flex size-16 items-center justify-center rounded-full bg-white/70 shadow-[0_8px_24px_-8px_rgba(60,100,200,0.45)] ring-1 ring-white/80">
                          <svg
                            viewBox="0 0 24 24"
                            className="size-8 text-[#3b6fd8]"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth={2.4}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <path d="M5 12.5l4.5 4.5L19 7.5" />
                          </svg>
                        </div>
                        <h2 className="font-display text-3xl font-medium text-[#1c2740]">
                          You&apos;re all caught up
                        </h2>
                        <p className="max-w-md text-balance text-[#1c2740]/70">
                          Great work. Everything is fresh in your mind right
                          now, so take a well-earned break.
                        </p>
                        {served.nextReviewMs ? (
                          <p className="rounded-full bg-white/60 px-4 py-1.5 text-sm font-semibold text-[#1c2740]/80 ring-1 ring-white/80">
                            Next review{" "}
                            {formatNextReview(served.nextReviewMs, nowMs)}
                          </p>
                        ) : null}
                      </div>
                    ) : served?.kind === "no_items" ? (
                      <div className="space-y-2 text-left">
                        <h2 className="font-display text-2xl font-medium text-[#1c2740]">
                          No practice here yet
                        </h2>
                        <p className="text-[#1c2740]/70">
                          This topic has no questions available right now. Pick
                          another.
                        </p>
                        <Button
                          type="button"
                          onClick={() => setFocusOpen(true)}
                        >
                          Change focus
                        </Button>
                      </div>
                    ) : null}
                  </div>
                </div>
              )}
            </StageOverlay>
          </AnimatePresence>
        </div>
      </div>

      {courseId && item ? (
        <ReportSheet
          // A fresh form per item, so a sent report doesn't carry over.
          key={`${item.itemId}:${item.servedAtMs}`}
          open={reportOpen}
          onOpenChange={setReportOpen}
          courseId={courseId}
          target={{
            kind: "item",
            itemId: item.itemId,
            ...(result ? { attemptId: result.attemptId } : {}),
          }}
        />
      ) : null}

      <ChangeFocusDialog
        open={focusOpen}
        onOpenChange={setFocusOpen}
        map={map}
        focusKpId={focusParam}
        onPick={changeFocus}
      />
    </div>
  )
}
