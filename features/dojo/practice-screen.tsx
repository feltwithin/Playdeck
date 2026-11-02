"use client"

import { useMutation } from "convex/react"
import type { MathAnswer } from "@/features/math-input/answer"
import { useQuery } from "convex-helpers/react/cache/hooks"
import { AnimatePresence, motion } from "framer-motion"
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
import { Alert, AlertDescription, Button, cn } from "@/design-system"
import { ClearSkyBackground } from "@/design-system/components/clear-sky-background"
import { slideMarkdownToSafeHtml } from "@/features/decks/render-slide-markdown"
import { Confetti } from "@/features/feedback/confetti"
import { useSound } from "@/features/feedback/sound"
import { useAuthUser } from "@/features/live/auth-provider"
import { GlassPanel } from "@/features/live/join-shell"
import { StageOverlay } from "@/features/slides/frost-stage"
import { QuestionSlideCard } from "@/features/slides/question-slide-card"

import { ChangeFocusDialog, type CourseMap } from "./change-focus"
import { attemptXp } from "@/convex/dojo/engine/xp"

import { localDay } from "./day"
import { FocusHeader, type FocusInfo } from "./focus-header"
import { LearnFirstCard } from "./learn-first-card"
import { LeaderboardView } from "./leaderboard-view"
import { OfferPanel } from "./offer-panel"
import { XpPill } from "./xp-pill"
import { ReportSheet } from "./report-sheet"
import {
  type DojoGrade,
  type DojoResponse,
  gradeServedItem,
  responseLatex,
  responseRaw,
  savedGrade,
  servedItemToQuestionBlock,
  typedResultIndex,
} from "./grade"
import { DojoPageLoader, SketchLoader } from "./sketch-loader"
import { SolutionSteps } from "./solution-steps"
import { useDojoClock } from "./use-dojo-clock"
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
  /** XP this answer should earn, predicted here so the pill needn't wait for the server. */
  predictedXp: number
  /** Today's XP before this answer, for the pill's goal bar. */
  baseXp: number | null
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

  // The next review wakes the query clock, so it comes due on time.
  const [wakeAtMs, setWakeAtMs] = useState<number | null>(null)
  const { nowMs, queryNowMs } = useDojoClock(wakeAtMs)

  // Stable: the clock tick must not blank the screen or re-serve the item.
  const map = useStableQuery(api.dojo.student.course.getCourse, {
    slug,
    nowMs: queryNowMs,
  })
  const nextReviewMs = map?.reviews.nextReviewMs ?? null
  if (map && nextReviewMs !== wakeAtMs) setWakeAtMs(nextReviewMs)
  // Resolved on its own (and cached), so `getCurrent` and the serve mutation
  // start with `getCourse` instead of waiting behind the whole course model.
  const slugCourseId = useQuery(api.dojo.student.course.courseIdForSlug, {
    slug,
  })
  const courseId = map?.course.id ?? slugCourseId ?? undefined

  // The item on screen is the server's served row, and only the student's own
  // actions (Continue, Skip, a focus change) replace it. A query reloading,
  // reconnecting or remounting can't: it reads the same row back.
  const current = useStableQuery(
    api.dojo.student.practice.getCurrent,
    courseId ? { courseId } : "skip"
  )
  const item: ServedItem | null = current?.item ?? null

  const daily = useQuery(api.dojo.student.today.getDaily, {
    day: localDay(nowMs),
  })

  const serveNext = useMutation(api.dojo.student.practice.serveNext)
  const advance = useMutation(api.dojo.student.practice.advance)
  const submitAttempt = useMutation(api.dojo.student.practice.submitAttempt)
  const setFocus = useMutation(api.dojo.student.focus.setFocus)
  const setLearnFirst = useMutation(api.dojo.student.focus.setLearnFirst)
  const notReady = useMutation(api.dojo.student.practice.notReady)
  const [readyKpId, setReadyKpId] = useState<Id<"dojoKps"> | null>(null)

  const focusParam = params.get("kp") as Id<"dojoKps"> | null
  // `?start=` (after a lesson) serves that KP once and is then dropped, so it
  // never locks the focus the way `?kp=` does.
  const startParam = params.get("start") as Id<"dojoKps"> | null
  const startRef = useRef(startParam)
  // `?focus=reviews` (the fading-topics quest): due reviews before anything else.
  const reviewsFocus = params.get("focus") === "reviews"
  const reviewsAskedRef = useRef(false)
  const [ended, setEnded] = useState<Ended | null>(null)
  // "Keep practising" after exam prep is done: more of it, with no end.
  const [extraPrep, setExtraPrep] = useState(false)
  const [moving, setMoving] = useState(false)
  const [serveError, setServeError] = useState<string | null>(null)
  const [local, setLocal] = useState<LocalAnswer | null>(null)
  const [focusOpen, setFocusOpen] = useState(false)
  const [leaderboardOpen, setLeaderboardOpen] = useState(false)
  const closeLeaderboard = useCallback(() => setLeaderboardOpen(false), [])
  const [reportOpen, setReportOpen] = useState(false)

  // Make sure something is served: on the first visit, when nothing is, and
  // when the focus moves off the served item. Re-running is harmless, since
  // the server keeps the served row (answered or not) on the same focus.
  useEffect(() => {
    if (!courseId || current === undefined || ended || moving) {
      return
    }
    const start = startRef.current
    const kpId = focusParam ?? start
    // Arriving from the fading-topics quest swaps an unanswered practice
    // item for a due review, once.
    const swapForReview =
      reviewsFocus &&
      !reviewsAskedRef.current &&
      current != null &&
      !current.answered &&
      current.item.mode !== "review"
    if (
      current &&
      onFocus(current.item, kpId) &&
      !(start && current.answered) &&
      !swapForReview
    ) {
      reviewsAskedRef.current = true
      startRef.current = null
      return
    }
    startRef.current = null
    reviewsAskedRef.current = true
    let cancelled = false
    // Back from a lesson while reading an answer: the student moves on to it.
    const request =
      current?.answered && start
        ? advance({
            courseId,
            servedAtMs: current.item.servedAtMs,
            kpId: start,
          })
        : serveNext({
            courseId,
            kpId: kpId ?? undefined,
            ...(extraPrep ? { extraPrep } : {}),
            ...(reviewsFocus && !kpId ? { reviewsFirst: true } : {}),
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
  }, [
    courseId,
    current,
    ended,
    moving,
    focusParam,
    extraPrep,
    reviewsFocus,
    serveNext,
    advance,
  ])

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
  // A picked focus group heads the screen with the group's own progress,
  // unless `?kp=` pins one KP.
  const group =
    !focusParam && map?.focus?.current
      ? map.focus.groups.find((g) => g.key === map.focus?.current)
      : undefined
  const focus: FocusInfo | null = group
    ? {
        title: group.title,
        pPass: group.passed / Math.max(group.total, 1),
        passAt: 1,
        passed: group.passed >= group.total,
        progressLabel: `${group.passed} of ${group.total} skills passed`,
      }
    : focusKp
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
      lastFocus.passAt !== focus.passAt ||
      lastFocus.progressLabel !== focus.progressLabel)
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
      ? {
          exam: prep.examTitle ?? "Exam",
          progress: `${prep.done}/${prep.total}`,
        }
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
  const showPrepIntro =
    item?.examPrep === true && item.servedAtMs === prepIntroAt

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
          day: localDay(Date.now()),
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
      predictedXp: attemptXp({
        responseType: "answer",
        correct: grade.correct,
      }),
      baseXp: daily?.xp ?? null,
    })
    void save(payload, item)
  }

  function giveUp() {
    if (!item || round) return
    sound.play("reveal")
    const payload: SavePayload = { responseType: "dont_know" }
    setLocal({
      servedAtMs: item.servedAtMs,
      phase: "gave_up",
      payload,
      predictedXp: 0,
      baseXp: daily?.xp ?? null,
    })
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
        ...(reviewsFocus && !kpId ? { reviewsFirst: true } : {}),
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
        day: localDay(Date.now()),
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

  // Enter = Continue once the answer is saved (and no offer panel is up).
  const enterRef = useRef<(() => void) | null>(null)
  enterRef.current =
    round?.save.status === "saved" &&
    !(round.save.result.offer && round.save.result.offer.kind !== "probe")
      ? next
      : null
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key !== "Enter" || e.repeat || e.isComposing) return
      if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return
      const el = e.target as HTMLElement | null
      if (el?.closest("button, a, textarea, [contenteditable], [role=dialog]"))
        return
      if (!enterRef.current) return
      e.preventDefault()
      enterRef.current()
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [])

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

  // Learn First's "Questions first": serve the new KP once, without its
  // lesson. The answer opens the KP, so its lesson card doesn't return.
  async function questionsFirst(kpId: Id<"dojoKps">) {
    if (!courseId) return
    setMoving(true)
    try {
      const result = await serveNext({ courseId, kpId })
      setEnded(result.kind === "item" ? null : result)
    } catch (e) {
      setServeError(errorMessage(e))
    } finally {
      setMoving(false)
    }
  }

  // "I'm not ready" on the lesson card: a foundation question is served (the
  // serve effect shows it), a prerequisite's lesson opens, or nothing is
  // missing and the card says so.
  async function checkFoundations(kpId: Id<"dojoKps">) {
    if (!courseId) return
    setMoving(true)
    try {
      const result = await notReady({ courseId, kpId })
      if (result.kind === "probe") setEnded(null)
      else if (result.kind === "ready") setReadyKpId(kpId)
      else if (result.kind === "review_first") {
        setEnded(null)
        await startReview(result.kpId)
      } else {
        router.push(
          `/dojo/${slug}/lesson/${encodeURIComponent(result.lessonKey)}?kp=${result.kpId}`
        )
      }
    } catch (e) {
      setServeError(errorMessage(e))
    } finally {
      setMoving(false)
    }
  }

  async function changeLearnFirst(on: boolean) {
    try {
      await setLearnFirst({ on, ...(courseId ? { courseId } : {}) })
      // A lesson card on screen was picked under the old setting.
      if (ended?.kind === "lesson") setEnded(null)
    } catch (e) {
      setServeError(errorMessage(e))
    }
  }

  /**
   * Auto (null) or a focus group, saved on the server. Its unanswered item is
   * dropped there, so the serve effect picks again for the new focus.
   */
  async function changeFocus(groupKey: string | null) {
    setFocusOpen(false)
    if (!courseId) return
    const current = map?.focus?.current ?? null
    if (groupKey === current && !focusParam && ended?.kind !== "focus_done")
      return
    setServeError(null)
    try {
      await setFocus({ courseId, groupKey })
      setEnded(null)
      if (focusParam) router.replace(`/dojo/${slug}`)
    } catch (e) {
      setServeError(errorMessage(e))
    }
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
  // The pill shows the client's prediction at once and the server's number
  // when it lands. Today's XP is the pre-answer total plus that, so the goal
  // bar doesn't wait for the daily query either.
  const pillXp = mine ? (result?.xp ?? mine.predictedXp) : 0
  const baseXp = mine?.baseXp ?? null
  // This answer, given here, took today's XP over the goal.
  const goalMetNow =
    mine != null &&
    result?.xp != null &&
    daily != null &&
    (baseXp != null
      ? baseXp < daily.goalXp && baseXp + result.xp >= daily.goalXp
      : daily.xp >= daily.goalXp && daily.xp - result.xp < daily.goalXp)
  // A foundation question is already served: Continue goes to it, with no
  // panel or notice, so it looks like any other question.
  const panelOffer =
    result?.offer && result.offer.kind !== "probe" ? result.offer : null
  const kpTitle = (id: string) => kpById.get(id)?.title ?? "this topic"
  const block = item ? servedItemToQuestionBlock(item) : null
  const typed = item?.format === "input"
  const loading = moving || (!item && !ended && !serveError)

  // The card shows an own-result state once the student has answered or given up.
  let myAnswer: number | null = null
  let myAnswers: number[] | null = null
  let myAnswerLatex: string | null = null
  let myAnswerRaw: MathAnswer[] | null = null
  if (item && round) {
    if (round.phase === "answered" && round.response && round.grade) {
      myAnswer = typed
        ? typedResultIndex(round.grade.correct)
        : round.response.kind === "option"
          ? round.response.index
          : null
      if (round.response.kind === "options") myAnswers = round.response.indices
      myAnswerLatex = responseLatex(item, round.response)
      myAnswerRaw = responseRaw(round.response)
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
        leaderboardOpen={leaderboardOpen}
        onToggleLeaderboard={() => setLeaderboardOpen((o) => !o)}
        soundEnabled={sound.enabled}
        onToggleSound={sound.toggle}
      />

      <div className="flex min-h-0 flex-1 flex-col px-3 pb-3 sm:px-6 sm:pb-6">
        <div className="glass-panel frost-stage relative min-h-0 flex-1 overflow-hidden">
          <AnimatePresence initial={false}>
            {leaderboardOpen && courseId ? (
              <motion.div
                key="leaderboard"
                className="absolute inset-0 z-30 flex flex-col"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{
                  opacity: 0,
                  transition: { duration: 0.12, ease: "easeOut" },
                }}
                transition={{ duration: 0.2, ease: "easeOut" }}
              >
                <LeaderboardView
                  courseId={courseId}
                  onClose={closeLeaderboard}
                />
              </motion.div>
            ) : null}
          </AnimatePresence>
          {/* Hidden, not unmounted, under the leaderboard: a half-typed answer survives. */}
          <div
            className={cn(
              "absolute inset-0 flex flex-col",
              leaderboardOpen && "invisible"
            )}
            inert={leaderboardOpen}
          >
            {mine && pillXp > 0 ? (
              <XpPill
                key={`${mine.servedAtMs}`}
                id={`${mine.servedAtMs}`}
                xp={pillXp}
              />
            ) : null}
            <AnimatePresence initial={false} mode="wait">
              <StageOverlay
                key={
                  loading
                    ? "loading"
                    : item
                      ? `${item.itemId}:${item.servedAtMs}`
                      : (ended?.kind ?? "error")
                }
              >
                {loading ? (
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
                          {showPrepIntro && prep ? (
                            <p className="self-start rounded-2xl bg-white/60 px-4 py-2 text-sm text-pretty text-[#1c2740]/80 ring-1 ring-white/80">
                              <span className="font-semibold text-[#1c2740]">
                                {prep.allPassed
                                  ? `Everything for ${prep.examTitle ?? "your exam"} is passed.`
                                  : `Exam prep for ${prep.examTitle ?? "your exam"}.`}
                              </span>{" "}
                              Now mixed problems on skills you&apos;ve passed,
                              to build range
                              {prep.remainingKps > 0
                                ? `: ${prep.total - prep.done} to go across ${prep.remainingKps} ${prep.remainingKps === 1 ? "skill" : "skills"}.`
                                : "."}
                            </p>
                          ) : null}
                          {/* Block wrapper: the overlay card has m-auto, which in this
                            flex column soaks up free space as a gap below it. */}
                          <div className="[&_.mb-6:last-child]:mb-0">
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
                              myAnswers={myAnswers}
                              myAnswerLatex={myAnswerLatex}
                              myAnswerRaw={myAnswerRaw}
                              audienceAccountId={user?.uid}
                              accountReady
                              onSubmit={(index) =>
                                void answer({ kind: "option", index })
                              }
                              onSubmitMany={(indices) =>
                                void answer({ kind: "options", indices })
                              }
                              onSubmitInput={(value) =>
                                void answer({ kind: "math", value })
                              }
                            />
                          </div>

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
                                {focus?.title ?? "This topic"} is done. Dojo
                                will bring it back for review before you forget
                                it.
                              </AlertDescription>
                            </Alert>
                          ) : null}

                          {goalMetNow && daily ? (
                            <Alert variant="success">
                              <AlertDescription>
                                <strong>Daily goal met!</strong> Come back
                                tomorrow, or keep practising for extra XP.
                              </AlertDescription>
                            </Alert>
                          ) : null}

                          {result && panelOffer ? (
                            <OfferPanel
                              offer={panelOffer}
                              slug={slug}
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
                      ) : ended?.kind === "lesson" ? (
                        <LearnFirstCard
                          lesson={ended}
                          slug={slug}
                          disabled={moving}
                          onQuestionsFirst={() => void questionsFirst(ended.kpId)}
                          onNotReady={() => void checkFoundations(ended.kpId)}
                          ready={readyKpId === ended.kpId}
                        />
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
                                Great work. Everything is fresh in your mind
                                right now, so take a well-earned break.
                              </p>
                            </>
                          )}
                          {ended.nextReviewMs ? (
                            <p className="rounded-full bg-white/60 px-4 py-1.5 text-sm font-semibold text-[#1c2740]/80 ring-1 ring-white/80">
                              Next review{" "}
                              {formatNextReview(ended.nextReviewMs, nowMs)}
                            </p>
                          ) : null}
                          {daily ? (
                            <p className="text-sm text-[#1c2740]/65 tabular-nums">
                              Today: {daily.xp} / {daily.goalXp} XP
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
                      ) : ended?.kind === "focus_done" ? (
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
                          <div className="space-y-2">
                            <h2 className="font-display text-2xl font-medium text-[#1c2740]">
                              {ended.title} is done
                            </h2>
                            <p className="text-[#1c2740]/70">
                              Every skill in it is passed. Choose what to
                              practise next.
                            </p>
                          </div>
                          <div className="flex flex-wrap justify-center gap-2">
                            <Button
                              type="button"
                              onClick={() => void changeFocus(null)}
                            >
                              Back to Auto
                            </Button>
                            <Button
                              type="button"
                              variant="outline"
                              onClick={() => setFocusOpen(true)}
                            >
                              Pick another focus
                            </Button>
                          </div>
                        </div>
                      ) : ended?.kind === "no_items" ? (
                        <div className="space-y-2 text-left">
                          <h2 className="font-display text-2xl font-medium text-[#1c2740]">
                            No practice here yet
                          </h2>
                          <p className="text-[#1c2740]/70">
                            This topic has no questions available right now.
                            Pick another.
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
        current={focusParam ? undefined : (map.focus?.current ?? null)}
        onPick={(key) => void changeFocus(key)}
        onLearnFirstChange={(on) => void changeLearnFirst(on)}
      />
    </div>
  )
}
