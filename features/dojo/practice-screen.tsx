"use client"

import { useMutation } from "convex/react"
import { AnimatePresence } from "framer-motion"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import { useCallback, useEffect, useMemo, useRef, useState } from "react"

import type {
  ServeResult,
  ServedItemPayload,
  SubmitResult,
} from "@/convex/dojo/student/practice"
import { api } from "@/convex/_generated/api"
import type { Id } from "@/convex/_generated/dataModel"
import {
  Alert,
  AlertDescription,
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/design-system"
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
import { PlacementFlow } from "./placement-flow"
import { ReportSheet } from "./report-sheet"
import {
  type DojoGrade,
  type DojoResponse,
  gradeServedItem,
  responseLatex,
  savedGrade,
  servedItemToQuestionBlock,
  typedResultIndex,
} from "./grade"
import { DojoPageLoader, SketchLoader } from "./sketch-loader"
import { SolutionSteps } from "./solution-steps"
import { useStableQuery } from "./use-stable-query"

type ServedItem = ServedItemPayload

/** A screen with no item: nothing left to practise right now. */
type Ended = Exclude<ServeResult, { kind: "item" }>

type SavePayload = {
  responseType: "answer" | "skip" | "dont_know"
  response?: DojoResponse
  correct?: boolean
}

/**
 * An answer given on this screen, until the server's answered row arrives:
 * the instant client grade, and a save error to retry.
 */
type LocalAnswer = {
  servedAtMs: number
  phase: "answered" | "gave_up"
  response?: DojoResponse
  grade?: DojoGrade
  payload: SavePayload
  error?: string
}

/** What happened on the current item, from the student's side. */
type Round = {
  phase: "answered" | "gave_up" | "skipped"
  response?: DojoResponse
  grade?: DojoGrade
  save:
    | { status: "saving" }
    | { status: "saved"; result: SubmitResult }
    | { status: "error"; message: string }
}

/** The served item is for `kpId`'s focus (a foundation question belongs to the KP it was asked for). */
function onFocus(item: ServedItem, kpId: string | null): boolean {
  return kpId == null || item.kpId === kpId || item.probe?.forKpId === kpId
}

const MINUTE_MS = 60_000

function errorMessage(e: unknown): string {
  const data = (e as { data?: unknown } | null)?.data
  if (typeof data === "string") return data
  return "Something went wrong. Try again."
}

/** "in 4 days", "tomorrow", "today": how far off an exam is. */
function daysUntil(dateMs: number, nowMs: number): string {
  const days = Math.max(0, Math.ceil((dateMs - nowMs) / (24 * 60 * MINUTE_MS)))
  if (days === 0) return "today"
  if (days === 1) return "tomorrow"
  return `in ${days} days`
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

  // Stable: the minute tick must not blank the screen or re-serve the item.
  const map = useStableQuery(api.dojo.student.course.getCourse, { slug, nowMs })
  const courseId = map?.course.id

  // The item on screen is the server's served row, and only the student's own
  // actions (Continue, Skip, a focus change) replace it. A query reloading,
  // reconnecting or remounting can't: it reads the same row back.
  const current = useStableQuery(
    api.dojo.student.practice.getCurrent,
    courseId ? { courseId } : "skip"
  )
  const item: ServedItem | null = current?.item ?? null

  const serveNext = useMutation(api.dojo.student.practice.serveNext)
  const advance = useMutation(api.dojo.student.practice.advance)
  const submitAttempt = useMutation(api.dojo.student.practice.submitAttempt)

  const focusParam = params.get("kp") as Id<"dojoKps"> | null
  // `?start=` (after a lesson) serves that KP once and is then dropped, so it
  // never locks the focus the way `?kp=` does.
  const startParam = params.get("start") as Id<"dojoKps"> | null
  const startRef = useRef(startParam)
  const [ended, setEnded] = useState<Ended | null>(null)
  // "Keep practising" after exam prep is done: more of it, with no end.
  const [extraPrep, setExtraPrep] = useState(false)
  const [moving, setMoving] = useState(false)
  const [serveError, setServeError] = useState<string | null>(null)
  const [local, setLocal] = useState<LocalAnswer | null>(null)
  const [focusOpen, setFocusOpen] = useState(false)
  const [testOutOpen, setTestOutOpen] = useState(false)
  const [reportOpen, setReportOpen] = useState(false)

  // "I know this" (engine.md §4a) runs a test-out of one KP. Practice serving
  // waits until it's over.
  const startPlacement = useMutation(api.dojo.student.placement.startPlacement)
  const [placementRunning, setPlacementRunning] = useState(false)
  const [placementSettled, setPlacementSettled] = useState(false)
  if (map?.placement.active && !placementRunning && !placementSettled) {
    setPlacementRunning(true)
  }
  const inPlacement = placementRunning

  // Make sure something is served: on the first visit, when nothing is, and
  // when the focus moves off the served item. Re-running is harmless, since
  // the server keeps the served row (answered or not) on the same focus.
  useEffect(() => {
    if (!courseId || inPlacement || current === undefined || ended || moving) {
      return
    }
    const start = startRef.current
    const kpId = focusParam ?? start
    if (current && onFocus(current.item, kpId) && !(start && current.answered)) {
      startRef.current = null
      return
    }
    startRef.current = null
    let cancelled = false
    // Back from a lesson while reading an answer: the student moves on to it.
    const request =
      current?.answered && start
        ? advance({ courseId, servedAtMs: current.item.servedAtMs, kpId: start })
        : serveNext({
            courseId,
            kpId: kpId ?? undefined,
            ...(extraPrep ? { extraPrep } : {}),
          })
    request
      .then((result) => {
        if (!cancelled && result && result.kind !== "item") setEnded(result)
      })
      .catch((e) => {
        if (!cancelled) setServeError(errorMessage(e))
      })
    return () => {
      cancelled = true
    }
  }, [courseId, inPlacement, current, ended, moving, focusParam, extraPrep, serveNext, advance])

  useEffect(() => {
    if (startParam) router.replace(`/dojo/${slug}`)
  }, [startParam, router, slug])

  // ── The round on the current item: the local answer until the server's
  // answered row arrives, then that row (which survives a reload) ──
  const mine = item && local?.servedAtMs === item.servedAtMs ? local : null
  const answered = current?.answered ?? null
  let round: Round | null = null
  if (item && answered) {
    round = {
      phase:
        answered.responseType === "skip"
          ? "skipped"
          : answered.responseType === "dont_know"
            ? "gave_up"
            : "answered",
      response: mine?.response ?? answered.response,
      grade:
        mine?.grade ??
        (answered.response
          ? savedGrade(item, answered.response, answered.correct ?? false)
          : undefined),
      save: { status: "saved", result: answered.result },
    }
  } else if (mine) {
    round = {
      phase: mine.phase,
      response: mine.response,
      grade: mine.grade,
      save: mine.error
        ? { status: "error", message: mine.error }
        : { status: "saving" },
    }
  }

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

  // Exam prep on a passed KP (engine.md §11a): "Midterm prep · done/total",
  // held across items like the review chip.
  const prep = map?.examPrep ?? null
  const itemExamPrep = item
    ? item.examPrep && prep
      ? { exam: prep.examTitle ?? "Exam", progress: `${prep.done}/${prep.total}` }
      : null
    : undefined
  const [lastExamPrep, setLastExamPrep] = useState<{
    exam: string
    progress: string
  } | null>(null)
  if (
    itemExamPrep !== undefined &&
    (itemExamPrep?.exam !== lastExamPrep?.exam ||
      itemExamPrep?.progress !== lastExamPrep?.progress)
  ) {
    setLastExamPrep(itemExamPrep)
  }
  // The first exam-prep item of a visit says what's changed, once.
  const [prepIntroAt, setPrepIntroAt] = useState<number | null>(null)
  if (item?.examPrep && prep && prepIntroAt === null) {
    setPrepIntroAt(item.servedAtMs)
  }
  const showPrepIntro = item?.examPrep === true && item.servedAtMs === prepIntroAt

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
        if (result.passedNow) sound.play("fanfare")
      } catch (e) {
        setLocal((l) =>
          l?.servedAtMs === forItem.servedAtMs
            ? { ...l, error: errorMessage(e) }
            : l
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
    setLocal({
      servedAtMs: item.servedAtMs,
      phase: "answered",
      response,
      grade,
      payload,
    })
    void save(payload, item)
  }

  function giveUp() {
    if (!item || round) return
    sound.play("reveal")
    const payload: SavePayload = { responseType: "dont_know" }
    setLocal({ servedAtMs: item.servedAtMs, phase: "gave_up", payload })
    void save(payload, item)
  }

  function retrySave() {
    if (!item || !mine) return
    setLocal({ ...mine, error: undefined })
    void save(mine.payload, item)
  }

  /** Leaves the answered item `from` for the next one on `kpId`'s focus. */
  async function moveOn(from: ServedItem, kpId: Id<"dojoKps"> | null) {
    if (!courseId) return
    setMoving(true)
    setServeError(null)
    try {
      const result = await advance({
        courseId,
        servedAtMs: from.servedAtMs,
        kpId: kpId ?? undefined,
        ...(extraPrep ? { extraPrep } : {}),
      })
      if (result && result.kind !== "item") setEnded(result)
    } catch (e) {
      setServeError(errorMessage(e))
    } finally {
      setMoving(false)
    }
  }

  async function skip() {
    if (!item || !courseId || round) return
    setMoving(true)
    try {
      await submitAttempt({
        courseId,
        itemId: item.itemId,
        responseType: "skip",
        answerHash: item.answerHash,
      })
    } catch (e) {
      setServeError(errorMessage(e))
      setMoving(false)
      return
    }
    await moveOn(item, focusParam)
  }

  function next() {
    if (!item || round?.save.status !== "saved" || moving) return
    // A passed focus hands control back to the engine.
    const passed = round.save.result.passedNow
    void moveOn(item, passed ? null : focusParam).then(() => {
      if (passed && focusParam) router.replace(`/dojo/${slug}`)
    })
  }

  // "Quick review": review that KP now (an early review; FSRS handles it).
  // Dropping the focus afterwards keeps the served review, then Continue
  // takes over.
  async function startReview(kpId: Id<"dojoKps">) {
    if (!courseId) return
    setMoving(true)
    try {
      const result = await serveNext({ courseId, kpId, review: true })
      if (result.kind !== "item") setEnded(result)
      if (focusParam) router.replace(`/dojo/${slug}`)
    } catch (e) {
      setServeError(errorMessage(e))
    } finally {
      setMoving(false)
    }
  }

  // "I know this": test out of the current KP (and what it builds on). The
  // server drops the served item; practice serves again once it's over.
  async function testOut() {
    if (!item || !courseId || round) return
    // `moving` holds serving off until the flow takes over: the emptied
    // served row arrives before this call returns.
    setMoving(true)
    try {
      await startPlacement({ courseId, kpId: item.kpId })
      setPlacementRunning(true)
    } catch (e) {
      setServeError(errorMessage(e))
    } finally {
      setMoving(false)
    }
  }

  function endPlacement() {
    setPlacementRunning(false)
    setPlacementSettled(true)
    setEnded(null)
    // A focus the student just tested out of hands control back to the engine.
    if (focusParam) router.replace(`/dojo/${slug}`)
  }

  function changeFocus(kpId: Id<"dojoKps"> | null) {
    setFocusOpen(false)
    if (kpId === focusParam) return
    setEnded(null)
    setServeError(null)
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
  const loading = moving || (!item && !ended && !serveError)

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
    } else if (round.phase === "gave_up") {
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
      {/* Celebrated where it happened, not again on a reload. */}
      {mine && result?.passedNow ? <Confetti key={item?.itemId} /> : null}

      <FocusHeader
        courseTitle={map.course.title}
        passed={map.totals.passed}
        total={map.totals.total}
        focus={shownFocus}
        reviewLeft={lastReviewLeft}
        examPrep={lastExamPrep}
        onChangeFocus={() => setFocusOpen(true)}
        soundEnabled={sound.enabled}
        onToggleSound={sound.toggle}
      />

      <div className="flex min-h-0 flex-1 flex-col px-3 pb-3 sm:px-6 sm:pb-6">
        <div className="glass-panel frost-stage relative min-h-0 flex-1 overflow-hidden">
          <AnimatePresence initial={false} mode="wait">
            <StageOverlay
              key={
                inPlacement
                  ? "placement"
                  : loading
                    ? "loading"
                    : item
                      ? `${item.itemId}:${item.servedAtMs}`
                      : (ended?.kind ?? "error")
              }
            >
              {inPlacement && courseId ? (
                <div className="flex min-h-0 flex-1 flex-col overflow-auto px-5 pt-8 pb-20 md:px-10">
                  <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center gap-5">
                    <PlacementFlow courseId={courseId} onFinished={endPlacement} />
                  </div>
                </div>
              ) : loading ? (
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
                        {showPrepIntro && prep ? (
                          <p className="self-start rounded-2xl bg-white/60 px-4 py-2 text-sm text-pretty text-[#1c2740]/80 ring-1 ring-white/80">
                            <span className="font-semibold text-[#1c2740]">
                              {prep.allPassed
                                ? `Everything for ${prep.examTitle ?? "your exam"} is passed.`
                                : `Exam prep for ${prep.examTitle ?? "your exam"}.`}
                            </span>{" "}
                            Now mixed problems on skills you&apos;ve passed, to
                            build range
                            {prep.remainingKps > 0
                              ? `: ${prep.total - prep.done} to go across ${prep.remainingKps} ${prep.remainingKps === 1 ? "skill" : "skills"}.`
                              : "."}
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
                                onClick={retrySave}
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
                                  onClick={() => setTestOutOpen(true)}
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
                    ) : ended?.kind === "caught_up" ? (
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
                        {ended.examReady ? (
                          <>
                            <h2 className="font-display text-3xl font-medium text-balance text-[#1c2740]">
                              Ready for {ended.examReady.title ?? "your exam"}{" "}
                              {daysUntil(ended.examReady.examMs, nowMs)}
                            </h2>
                            <p className="max-w-md text-balance text-[#1c2740]/70">
                              You solved {ended.examReady.solved} exam-prep
                              problems. Reviews will keep it fresh until exam
                              day.
                            </p>
                          </>
                        ) : (
                          <>
                            <h2 className="font-display text-3xl font-medium text-[#1c2740]">
                              You&apos;re all caught up
                            </h2>
                            <p className="max-w-md text-balance text-[#1c2740]/70">
                              Great work. Everything is fresh in your mind right
                              now, so take a well-earned break.
                            </p>
                          </>
                        )}
                        {ended.nextReviewMs ? (
                          <p className="rounded-full bg-white/60 px-4 py-1.5 text-sm font-semibold text-[#1c2740]/80 ring-1 ring-white/80">
                            Next review{" "}
                            {formatNextReview(ended.nextReviewMs, nowMs)}
                          </p>
                        ) : null}
                        {ended.examReady ? (
                          <div className="flex flex-wrap justify-center gap-2">
                            <Button
                              type="button"
                              onClick={() => {
                                setExtraPrep(true)
                                setEnded(null)
                              }}
                            >
                              Keep practising
                            </Button>
                            <Button
                              type="button"
                              variant="outline"
                              onClick={() => router.push("/dojo")}
                            >
                              Take a break
                            </Button>
                          </div>
                        ) : null}
                      </div>
                    ) : ended?.kind === "no_items" ? (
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

      <Dialog open={testOutOpen} onOpenChange={setTestOutOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Only skip if you&apos;ve mastered this</DialogTitle>
            <DialogDescription>
              You&apos;ll answer two harder questions. Pass and Dojo skips this
              skill and what it builds on, so only continue if you feel
              comfortable that you&apos;ve mastered it.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setTestOutOpen(false)}
            >
              Not yet
            </Button>
            <Button
              type="button"
              onClick={() => {
                setTestOutOpen(false)
                void testOut()
              }}
            >
              I&apos;ve mastered it
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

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
