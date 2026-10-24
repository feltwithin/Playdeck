"use client"

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useTransition,
  type CSSProperties,
} from "react"

import type { RevealApi } from "reveal.js"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { cn } from "@/design-system"
import { ClearSkyBackground } from "@/design-system/components/clear-sky-background"
import Link from "next/link"
import {
  Bookmark,
  BookmarkCheck,
  ChevronLeft,
  ChevronRight,
  Star,
  Trophy,
  Volume2,
  VolumeX,
} from "@react-zero-ui/icon-sprite"

import type { RevealSlideModel } from "@/features/decks/slide-timeline"
import { importedSlideRevealBackgroundUrl } from "@/features/decks/parse-slide-import"
import { SCORING_COPY } from "@/features/slides/scoring-copy"
import {
  questionSpeedWindowMs,
  scoreKahootAnswer,
} from "@/features/live/kahoot-score"
import {
  findQuestionState,
  isPollClosed,
  myQuestionAnswer,
  questionStatus,
  useMyPollVote,
  usePollTally,
} from "@/features/live/live-session-state"
import {
  joinLiveSession,
  saveQuestionToTakeaway,
  submitQuestionAnswer,
  submitTypedQuestionAnswer,
  unsaveQuestionFromTakeaway,
  upsertPollVote,
} from "@/features/live/live-session-mutations"
import { api } from "@/convex/_generated/api"
import type { Id } from "@/convex/_generated/dataModel"
import { useQuery } from "convex-helpers/react/cache/hooks"
import type { LiveBundle } from "@/features/live/live-bundle"
import { resultForQuestion } from "@/features/live/live-bundle"
import { getConvexDb } from "@/features/live/convex-provider"
import { PickedBanner, usePickPing } from "@/features/live/use-pick-ping"
import { useAuthUser } from "@/features/live/auth-provider"
import { MemoRevealSlideBody } from "@/features/slides/deck-reveal-presenter"
import { InteractiveErrorCard } from "@/features/slides/interactive-error-card"
import { PollSlideCard } from "@/features/slides/poll-slide-card"
import { QuestionSlideCard } from "@/features/slides/question-slide-card"
import { SessionLeaderboard } from "@/features/slides/individual-leaderboard"
import { CodeSlideCard } from "@/features/slides/code-slide-card"
import { GlassPanel } from "@/features/live/join-shell"
import { liveFollowerPresenceAction } from "@/features/slides/live-follower-presence"
import { FollowerQuestionTimer } from "@/features/slides/follower-question-timer"
import { FrostProgress, StageOverlay } from "@/features/slides/frost-stage"
import { useRevealAutoLayout } from "@/features/slides/use-reveal-auto-layout"
import { useSound } from "@/features/feedback/sound"
import { Confetti } from "@/features/feedback/confetti"

import "reveal.js/reveal.css"
import "reveal.js/theme/white.css"

// Reveal's white theme paints the viewport; let the frosted stage show through.
const TRANSPARENT_REVEAL_STYLE = {
  background: "transparent",
  "--r-background-color": "transparent",
} as CSSProperties

const NAV_CHIP_CLASS =
  "frost-chip flex size-9 shrink-0 items-center justify-center rounded-full text-[#1c2740]/70 transition-[color,transform,opacity] duration-150 outline-none hover:text-[#1c2740] focus-visible:ring-4 focus-visible:ring-white/50 active:scale-95 disabled:pointer-events-none disabled:opacity-35 [&_svg]:size-4"

export type LiveRevealFollowerProps = {
  /** Keys the Reveal subtree so Strict Mode / destroy() get a fresh DOM per session. */
  sessionId: string
  uid: string
  displayName: string
  deckTitle: string
  slides: RevealSlideModel[]
  /** The presenter's slide: the furthest the student may go. */
  liveSlideIndex: number
  /** The slide this student is looking at (≤ `liveSlideIndex`). */
  viewSlideIndex: number
  onNavigate: (index: number) => void
  bundle: LiveBundle
}

export function LiveRevealFollower({
  sessionId,
  uid,
  displayName,
  deckTitle,
  slides,
  liveSlideIndex,
  viewSlideIndex,
  onNavigate,
  bundle,
}: LiveRevealFollowerProps) {
  const { user } = useAuthUser()
  const accountReady = Boolean(user?.uid ?? uid) || Boolean(uid)
  const userId = uid
  const [voteError, setVoteError] = useState<string | null>(null)
  const [votePending, startVote] = useTransition()
  const [questionErrorState, setQuestionErrorState] = useState<{
    questionKey: string | null
    message: string | null
  }>({ questionKey: null, message: null })
  const [questionPending, startQuestionSubmit] = useTransition()
  const [loadError, setLoadError] = useState<string | null>(null)
  /** Must match Reveal's current slide for RevealSlideBody lazy window (not only Jazz index). */
  const [revealIndex, setRevealIndex] = useState(0)
  const revealRef = useRef<HTMLDivElement>(null)
  const viewportRef = useRef<HTMLDivElement>(null)
  const resizeObserverRef = useRef<ResizeObserver | null>(null)
  const deckApiRef = useRef<RevealApi | null>(null)
  const viewSlideIndexRef = useRef(viewSlideIndex)
  const numSlides = slides.length
  const activeQuestionKey = slides[revealIndex]?.question?.questionKey ?? null
  const questionError =
    activeQuestionKey != null &&
      questionErrorState.questionKey === activeQuestionKey
      ? questionErrorState.message
      : null

  const session = bundle.session
  const players = bundle.players
  const instantFeedback = session?.instantFeedback === true
  const pickPing = usePickPing(session?.pick ?? null, uid)

  // Phase 3: memoize O(votes) tallies for the visible slide only.
  const activePoll = slides[revealIndex]?.poll ?? null
  const activePollKey = activePoll?.pollKey ?? ""
  const activePollOptionCount = activePoll?.options.length ?? 0
  const pollCounts = usePollTally(
    bundle.pollVotes,
    activePollKey,
    activePollOptionCount,
  )
  const myVote = useMyPollVote(bundle.pollVotes, userId, activePollKey)

  const activeQuestion = slides[revealIndex]?.question ?? null
  const activeQuestionKeyForTally = activeQuestion?.questionKey ?? ""
  const activeQuestionOptionCount = activeQuestion?.options.length ?? 0
  const activeQuestionState: ReturnType<typeof questionStatus> =
    activeQuestionKeyForTally
      ? questionStatus(bundle.questionStates, activeQuestionKeyForTally)
      : "idle"
  // Answer docs are owner+presenter readable, so revealed tallies come from
  // the presenter-published aggregate (questionResults), never from rows.
  const activeQuestionResult = useMemo(
    () =>
      activeQuestionKeyForTally
        ? resultForQuestion(bundle.questionResults, activeQuestionKeyForTally)
        : null,
    [bundle.questionResults, activeQuestionKeyForTally],
  )
  const questionCounts = useMemo(() => {
    if (activeQuestionState !== "revealed" || !activeQuestionResult) {
      return Array.from({ length: activeQuestionOptionCount }, () => 0)
    }
    return Array.from(
      { length: activeQuestionOptionCount },
      (_, i) => activeQuestionResult.counts[i] ?? 0,
    )
  }, [activeQuestionState, activeQuestionResult, activeQuestionOptionCount])
  const followerSubmissions = bundle.questionSubmissions
  const questionAnsweredCount =
    activeQuestionState === "revealed" && activeQuestionResult
      ? activeQuestionResult.answeredCount
      : 0
  const myQuestionResponse = useMemo(
    () =>
      activeQuestionKeyForTally
        ? myQuestionAnswer(
            followerSubmissions,
            userId,
            activeQuestionKeyForTally,
          )
        : null,
    [followerSubmissions, userId, activeQuestionKeyForTally],
  )

  const [isKicked, setIsKicked] = useState(false)
  // True once we have observed our own player doc for this session+uid.
  // Kicks are only reported on a present -> absent transition, so initial
  // snapshot lag or a slow join can never read as a removal.
  const seenPresentRef = useRef(false)
  const joinInFlightRef = useRef(false)
  const kickedRef = useRef(false)
  // Tracks which revealed questions already fired a correct/incorrect toast,
  // so re-renders and bundle refetches never spam the student.
  const revealedToastedRef = useRef<Set<string>>(new Set())
  const reduceMotion = useReducedMotion()
  const sound = useSound("player")
  const playCue = sound.play
  // Bumped on each correct result so <Confetti> remounts for a fresh burst.
  const [confettiBurst, setConfettiBurst] = useState(0)

  // Fresh identity (session or user) gets a fresh join/kick lifecycle.
  useEffect(() => {
    seenPresentRef.current = false
    joinInFlightRef.current = false
    kickedRef.current = false
    revealedToastedRef.current.clear()
    queueMicrotask(() => {
      setIsKicked(false)
    })
  }, [sessionId, uid])

  useEffect(() => {
    const action = liveFollowerPresenceAction({
      loading: bundle.loading,
      uid,
      isCurrentlyIn: players.some((p) => p.uid === uid),
      seenPresent: seenPresentRef.current,
      joinInFlight: joinInFlightRef.current,
      kicked: kickedRef.current,
      displayName,
    })
    if (action === "noop") return

    if (action === "mark-present") {
      seenPresentRef.current = true
      joinInFlightRef.current = false
      if (kickedRef.current) {
        kickedRef.current = false
        queueMicrotask(() => {
          setIsKicked(false)
        })
      }
      return
    }

    if (action === "mark-kicked") {
      seenPresentRef.current = false
      kickedRef.current = true
      queueMicrotask(() => {
        setIsKicked(true)
      })
      return
    }

    const db = getConvexDb()
    if (!db) return
    joinInFlightRef.current = true
    void joinLiveSession(db, sessionId, uid, displayName).finally(() => {
      joinInFlightRef.current = false
    })
  }, [bundle.loading, players, sessionId, uid, displayName])

  // Points this viewer earned on the visible question, once it is revealed
  // and they got it right. Shown in the question's result banner.
  const myPointsNote = useMemo(() => {
    if (!activeQuestionKeyForTally || activeQuestionState !== "revealed") {
      return null
    }
    if (
      myQuestionResponse == null ||
      activeQuestion?.correctOptionIndex == null ||
      myQuestionResponse !== activeQuestion.correctOptionIndex
    ) {
      return null
    }
    const state = findQuestionState(
      bundle.questionStates,
      activeQuestionKeyForTally
    )
    const sub = followerSubmissions.find(
      (s) => s.uid === userId && s.questionKey === activeQuestionKeyForTally
    )
    const openedAtMs = state?.openedAtMs ?? null
    const durationMs = questionSpeedWindowMs({
      openedAtMs,
      deadlineMs: state?.deadlineMs,
      durationSec: state?.durationSec,
      revealedAtMs: state?.revealedAtMs,
    })
    const elapsedMs =
      sub?.submittedAtMs != null && openedAtMs != null
        ? sub.submittedAtMs - openedAtMs
        : null
    return SCORING_COPY.questionCorrectBonus(
      scoreKahootAnswer({ correct: true, elapsedMs, durationMs })
    )
  }, [
    activeQuestion,
    activeQuestionKeyForTally,
    activeQuestionState,
    bundle.questionStates,
    followerSubmissions,
    myQuestionResponse,
    userId,
  ])

  // Student feedback: the question card shows Correct / Not quite in place.
  // This adds the sound and, for a correct answer, confetti — once per
  // questionKey, and only when the student answered. With instant feedback
  // on it fires as soon as the answer lands.
  useEffect(() => {
    if (!activeQuestionKeyForTally) return
    const instant = instantFeedback && activeQuestionState === "open"
    if (activeQuestionState !== "revealed" && !instant) return
    if (myQuestionResponse == null) return
    if (revealedToastedRef.current.has(activeQuestionKeyForTally)) return
    revealedToastedRef.current.add(activeQuestionKeyForTally)
    const isCorrect =
      activeQuestion?.correctOptionIndex != null &&
      myQuestionResponse === activeQuestion.correctOptionIndex
    playCue(isCorrect ? "correct" : "wrong")
    if (isCorrect) {
      queueMicrotask(() => setConfettiBurst((n) => n + 1))
    }
  }, [
    activeQuestion,
    activeQuestionKeyForTally,
    activeQuestionState,
    instantFeedback,
    myQuestionResponse,
    playCue,
  ])

  // The viewer's own result on the visible question, once it is known.
  const activeFeedback: "correct" | "incorrect" | null =
    activeQuestion != null &&
    myQuestionResponse != null &&
    (activeQuestionState === "revealed" ||
      (instantFeedback && activeQuestionState === "open"))
      ? myQuestionResponse === activeQuestion.correctOptionIndex
        ? "correct"
        : "incorrect"
      : null

  // Saving to the student's "Saved" TakeAway shows the solution, so it opens
  // once the question ends: revealed, or a past slide that isn't open.
  const savedKeyRows = useQuery(api.savedTakeaways.savedKeysForSession, {
    sessionId: sessionId as Id<"liveSessions">,
  })
  const savedKeys = useMemo(() => new Set(savedKeyRows ?? []), [savedKeyRows])
  const [savePending, startSave] = useTransition()
  const [saveErrorState, setSaveErrorState] = useState<{
    questionKey: string
    message: string
  } | null>(null)
  const saveError =
    saveErrorState && saveErrorState.questionKey === activeQuestion?.questionKey
      ? saveErrorState.message
      : null
  const activeQuestionSaved =
    activeQuestion != null && savedKeys.has(activeQuestion.questionKey)
  const canSaveActiveQuestion =
    activeQuestion != null &&
    (activeQuestionState === "revealed" ||
      (revealIndex < liveSlideIndex && activeQuestionState !== "open"))
  const toggleSaveActiveQuestion = () => {
    if (!activeQuestion) return
    const questionKey = activeQuestion.questionKey
    const slideIndex = revealIndex
    const saved = activeQuestionSaved
    setSaveErrorState(null)
    startSave(async () => {
      const db = getConvexDb()
      const result = saved
        ? await unsaveQuestionFromTakeaway(db, sessionId, questionKey)
        : await saveQuestionToTakeaway(db, sessionId, { slideIndex, questionKey })
      if (!result.ok) setSaveErrorState({ questionKey, message: result.error })
    })
  }

  const myPlayerRecord = players.find((p) => p.uid === uid) ?? null
  const playPoints = myPlayerRecord?.playPoints ?? 0

  // Audience leaderboard visibility is local UI state only. The board loads
  // the class list itself while open; `players` holds only this viewer.
  const [showLeaderboard, setShowLeaderboard] = useState(false)

  useEffect(() => {
    viewSlideIndexRef.current = viewSlideIndex
  }, [viewSlideIndex])

  // ← / → page through the slides the presenter has shown, never past
  // theirs. Typing in an answer field keeps its own arrow keys.
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return
      const target = e.target
      if (
        target instanceof HTMLElement &&
        (target.isContentEditable ||
          target.closest("input, textarea, select, math-field, [contenteditable]"))
      ) {
        return
      }
      const next =
        e.key === "ArrowLeft"
          ? Math.max(0, viewSlideIndex - 1)
          : Math.min(liveSlideIndex, viewSlideIndex + 1)
      if (next === viewSlideIndex) return
      e.preventDefault()
      onNavigate(next)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [liveSlideIndex, onNavigate, viewSlideIndex])

  const requestRevealLayout = useCallback(() => {
    deckApiRef.current?.layout()
  }, [])

  useRevealAutoLayout({
    enabled: numSlides > 0,
    contentRef: revealRef,
    viewportRef,
    onLayout: requestRevealLayout,
  })

  useEffect(() => {
    if (!revealRef.current || numSlides < 1) {
      return
    }

    // Phase 3: lazy-load Reveal so the join code entry + initial bundle
    // stay lean; Reveal (~200KB) splits into its own chunk.
    const el = revealRef.current
    let cancelled = false
    let deck: RevealApi | null = null
    const onRevealSlideChanged = () => {
      const h = deck?.getIndices?.().h
      if (typeof h === "number" && !Number.isNaN(h)) {
        setRevealIndex(h)
      }
    }

    void (async () => {
      try {
        const { default: Reveal } = await import("reveal.js")
        if (cancelled || !revealRef.current) return
        deck = new Reveal(el, {
          embedded: true,
          hash: false,
          controls: false,
          // The header shows our own progress bar.
          progress: false,
          slideNumber: false,
          transition: "slide",
          backgroundTransition: "fade",
          width: 960,
          height: 700,
          margin: 0.04,
          // Reveal switches to its stacked scroll view whenever the deck is
          // ≤435px wide (every phone), which shows the next slides below the
          // current one. Keep the paged, scaled deck at every width.
          scrollActivationWidth: 0,
          keyboard: false,
          touch: false,
          overview: false,
        })
        await deck.initialize()
        if (cancelled || !deck) return
        const h = Math.min(
          Math.max(0, viewSlideIndexRef.current),
          Math.max(0, numSlides - 1),
        )
        deck.slide(h, 0)
        const ih = deck.getIndices().h
        setRevealIndex(ih)
        deckApiRef.current = deck
        deck.layout()
        const viewportEl = viewportRef.current
        if (viewportEl && typeof ResizeObserver !== "undefined") {
          resizeObserverRef.current?.disconnect()
          const ro = new ResizeObserver(() => {
            deckApiRef.current?.layout()
          })
          ro.observe(viewportEl)
          resizeObserverRef.current = ro
        }
        // Converge React overlay index with Reveal truth. Without this,
        // a fast host advance can leave `revealIndex` pointing at the old
        // question, whose `revealed` overlay covers the new slide.
        el.addEventListener("slidechanged", onRevealSlideChanged)
        requestAnimationFrame(() => {
          if (cancelled) return
          deck?.layout()
        })
      } catch (err: unknown) {
        if (cancelled) return
        console.error("Reveal.initialize() failed", err)
        setLoadError("Could not load the live session.")
      }
    })()

    return () => {
      cancelled = true
      resizeObserverRef.current?.disconnect()
      resizeObserverRef.current = null
      el.removeEventListener("slidechanged", onRevealSlideChanged)
      try {
        deck?.destroy()
      } catch {
        // Best-effort teardown during unmount.
      }
      deckApiRef.current = null
    }
  }, [numSlides, sessionId])

  useEffect(() => {
    const deck = deckApiRef.current
    if (!deck || numSlides < 1) return
    const h = Math.min(Math.max(0, viewSlideIndex), numSlides - 1)
    const cur = deck.getIndices?.().h
    if (cur !== h) {
      deck.slide(h, 0)
      deck.layout()
    }
    // Repair stale overlay index even when Reveal already caught up —
    // otherwise the old question's results overlay keeps covering the deck.
    // Reveal moves asynchronously, so trust the clamped view index, not a
    // synchronous getIndices() read (still the old slide here).
    // Deferred via microtask so this stays an external-system sync effect.
    if (revealIndex !== h) {
      queueMicrotask(() => {
        setRevealIndex(h)
      })
    }
  }, [viewSlideIndex, numSlides, revealIndex])

  useEffect(() => {
    deckApiRef.current?.layout()
  }, [slides.length])

  if (isKicked) {
    return (
      <div className="flex min-h-svh flex-col items-center justify-center p-6">
        <ClearSkyBackground />
        <GlassPanel className="flex w-full max-w-sm flex-col items-center gap-3 p-8 text-center">
          <h2 className="text-2xl font-semibold tracking-[-0.015em]">
            You were removed from this session
          </h2>
          <p className="mb-3 text-sm text-[#1c2740]/65">
            The presenter removed you. Ask them if you think this was a mistake.
          </p>
          <Link
            href="/"
            className="inline-flex h-11 w-full items-center justify-center rounded-xl bg-[#1c2740] text-[0.9375rem] font-semibold text-white transition-[background-color,transform] duration-150 outline-none hover:bg-[#1c2740]/90 focus-visible:ring-4 focus-visible:ring-[#1c2740]/15 active:scale-[0.985]"
          >
            Go to the home page
          </Link>
        </GlassPanel>
      </div>
    )
  }

  if (numSlides < 1) {
    return (
      <div className="flex min-h-svh items-center justify-center p-6">
        <ClearSkyBackground />
        <GlassPanel className="px-6 py-4 text-sm">
          No slides in this session.
        </GlassPanel>
      </div>
    )
  }

  const activeSlide = slides[revealIndex]

  return (
    <div className="live-frost relative flex h-svh min-h-[32rem] flex-col">
      <ClearSkyBackground />
      <AnimatePresence>
        {pickPing.picked ? (
          <PickedBanner key="picked" onDismiss={pickPing.dismiss} />
        ) : null}
      </AnimatePresence>
      {confettiBurst > 0 ? <Confetti key={confettiBurst} /> : null}
      <header className="relative z-20 shrink-0 px-3 pt-3 pb-2 sm:px-6 sm:pt-4 sm:pb-3">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="glass-panel flex h-14 items-center gap-2.5 rounded-full pr-2 pl-4 sm:gap-4 sm:pl-6"
        >
          <h1 className="hidden max-w-[14rem] shrink-0 truncate text-sm font-semibold tracking-[-0.01em] md:block">
            {deckTitle}
          </h1>
          <button
            type="button"
            aria-label="Previous slide"
            title="Previous slide (←)"
            disabled={viewSlideIndex <= 0}
            className={NAV_CHIP_CLASS}
            onClick={() => onNavigate(viewSlideIndex - 1)}
          >
            <ChevronLeft />
          </button>
          <FrostProgress
            value={revealIndex + 1}
            max={numSlides}
            label={
              viewSlideIndex < liveSlideIndex
                ? `Slide ${revealIndex + 1} of ${numSlides} · live on ${liveSlideIndex + 1}`
                : `Slide ${revealIndex + 1} of ${numSlides}`
            }
          />
          <button
            type="button"
            aria-label="Next slide"
            title="Next slide (→)"
            disabled={viewSlideIndex >= liveSlideIndex}
            className={NAV_CHIP_CLASS}
            onClick={() => onNavigate(viewSlideIndex + 1)}
          >
            <ChevronRight />
          </button>
          <AnimatePresence initial={false}>
            {(() => {
              const q = activeSlide?.question
              if (!q) return null
              const qs = questionStatus(bundle.questionStates, q.questionKey)
              if (qs !== "open") return null
              const timing = findQuestionState(bundle.questionStates, q.questionKey)
              if (timing?.deadlineMs == null) return null
              return (
                <motion.span
                  key="timer"
                  className="flex shrink-0 items-center"
                  initial={
                    reduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 0.85, width: 0 }
                  }
                  animate={{ opacity: 1, scale: 1, width: "auto" }}
                  exit={
                    reduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 0.85, width: 0 }
                  }
                  transition={{ duration: 0.2, ease: "easeOut" }}
                >
                  <FollowerQuestionTimer
                    sessionId={sessionId}
                    questionKey={q.questionKey}
                    deadlineMs={timing.deadlineMs}
                  />
                </motion.span>
              )
            })()}
          </AnimatePresence>
          <div
            className="frost-chip flex h-9 shrink-0 items-center gap-1.5 rounded-full px-3 text-sm font-bold whitespace-nowrap"
            title="PlayPoints"
          >
            <span key={playPoints} className="animate-pop tabular-nums">
              {playPoints}
            </span>
            <Star
              className="size-4 fill-[#f5b82e] text-[#e09a12]"
              aria-hidden
            />
            <span className="sr-only">PlayPoints</span>
          </div>
          <button
            type="button"
            aria-pressed={sound.enabled}
            aria-label={sound.enabled ? "Mute sounds" : "Turn on sounds"}
            title={sound.enabled ? "Mute sounds" : "Turn on sounds"}
            className="frost-chip flex size-9 shrink-0 items-center justify-center rounded-full text-[#1c2740]/70 transition-[color,transform] duration-150 outline-none hover:text-[#1c2740] focus-visible:ring-4 focus-visible:ring-white/50 active:scale-95 [&_svg]:size-4"
            onClick={sound.toggle}
          >
            {sound.enabled ? <Volume2 /> : <VolumeX />}
          </button>
        </motion.div>
      </header>

      <div className="flex min-h-0 flex-1 flex-col px-3 pb-3 sm:px-6 sm:pb-6">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        className="glass-panel frost-stage relative min-h-0 flex-1 overflow-hidden"
        data-feedback={activeFeedback ?? undefined}
      >
        {loadError ? (
          <p className="p-6 text-center text-sm text-[#b03a2e]">{loadError}</p>
        ) : (
          <>
            <div key={sessionId} className="absolute inset-0 z-0 flex flex-col">
              <div
                ref={viewportRef}
                className="reveal-viewport h-full min-h-0 w-full flex-1"
                style={TRANSPARENT_REVEAL_STYLE}
              >
                <div ref={revealRef} className="reveal h-full min-h-[50vh]">
                  <div className="slides">
                    {slides.map((slide, i) => {
                      const importedBgUrl =
                        slide.importedImage &&
                        importedSlideRevealBackgroundUrl(
                          slide.importedImage.src,
                        )
                      return (
                        <section
                          key={i}
                          className={cn(
                            "flex items-center justify-center",
                            slide.importedImage ? "p-0!" : "p-4!",
                          )}
                          data-background-color="transparent"
                          {...(importedBgUrl
                            ? {
                                "data-background-image": importedBgUrl,
                                "data-background-size": "cover",
                                "data-background-position": "center",
                                "data-background-repeat": "no-repeat",
                              }
                            : {})}
                        >
                          <MemoRevealSlideBody
                            slide={slide}
                            slideIndex={i}
                            activeIndex={revealIndex}
                          />
                        </section>
                      )
                    })}
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute right-3 bottom-3 z-40 flex w-72 max-w-[calc(100%-1.5rem)] flex-col items-end gap-2 sm:right-4 sm:bottom-4">
              <AnimatePresence>
                {showLeaderboard ? (
                  <motion.div
                    key="board"
                    initial={{ opacity: 0, y: reduceMotion ? 0 : 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, transition: { duration: 0.12 } }}
                    transition={{ duration: 0.18, ease: "easeOut" }}
                    className="glass-panel w-full rounded-3xl bg-[rgb(244_248_255/0.97)] p-3 [backdrop-filter:none]"
                  >
                    <p className="mb-2 px-2 pt-1 text-sm font-semibold">
                      Leaderboard
                    </p>
                    <SessionLeaderboard
                      sessionId={sessionId}
                      highlightUid={userId}
                    />
                  </motion.div>
                ) : null}
              </AnimatePresence>
              {saveError ? (
                <p
                  role="alert"
                  className="frost-chip rounded-2xl px-3 py-2 text-xs font-medium text-[#b03a2e]"
                >
                  {saveError}
                </p>
              ) : null}
              <div className="flex items-center gap-2">
              {activeQuestion ? (
                <button
                  type="button"
                  aria-pressed={activeQuestionSaved}
                  aria-label={
                    activeQuestionSaved
                      ? "Remove from Saved TakeAway"
                      : "Save question to TakeAway"
                  }
                  title={
                    activeQuestionSaved
                      ? "Saved to TakeAway. Tap to remove."
                      : canSaveActiveQuestion
                        ? "Save to your TakeAway to practise later"
                        : "Save after the question ends"
                  }
                  disabled={
                    savePending || (!activeQuestionSaved && !canSaveActiveQuestion)
                  }
                  className="frost-chip inline-flex h-10 items-center gap-1.5 rounded-full px-3.5 text-sm font-semibold transition-[background-color,transform,opacity] duration-200 ease-(--ease-smooth) outline-none hover:bg-white/80 focus-visible:ring-4 focus-visible:ring-white/50 active:scale-[0.98] disabled:opacity-45 [&_svg]:size-4"
                  onClick={toggleSaveActiveQuestion}
                >
                  {activeQuestionSaved ? (
                    <BookmarkCheck className="text-[#4a7fd4]" aria-hidden />
                  ) : (
                    <Bookmark aria-hidden />
                  )}
                  <span className="hidden sm:inline">
                    {activeQuestionSaved ? "Saved" : "Save"}
                  </span>
                </button>
              ) : null}
              <button
                type="button"
                aria-expanded={showLeaderboard}
                aria-label={showLeaderboard ? "Hide leaderboard" : "Show leaderboard"}
                title="Points leaderboard"
                className="frost-chip inline-flex h-10 items-center gap-1.5 rounded-full px-4 text-sm font-semibold transition-[background-color,transform] duration-200 ease-(--ease-smooth) outline-none hover:bg-white/80 focus-visible:ring-4 focus-visible:ring-white/50 active:scale-[0.98] [&_svg]:size-4"
                onClick={() => setShowLeaderboard((v) => !v)}
              >
                <Trophy className="text-[#e09a12]" aria-hidden />
                Leaderboard
              </button>
              </div>
            </div>

            {viewSlideIndex < liveSlideIndex ? (
              <button
                type="button"
                className="frost-chip absolute bottom-3 left-3 z-40 inline-flex h-10 items-center gap-1.5 rounded-full px-4 text-sm font-semibold transition-[background-color,transform] duration-200 ease-(--ease-smooth) outline-none hover:bg-white/80 focus-visible:ring-4 focus-visible:ring-white/50 active:scale-[0.98] sm:bottom-4 sm:left-4 [&_svg]:size-4"
                onClick={() => onNavigate(liveSlideIndex)}
              >
                Back to live
                <ChevronRight aria-hidden />
              </button>
            ) : null}

            <AnimatePresence initial={false}>
            {activeSlide?.interactiveError ? (
              <StageOverlay key={`error-${revealIndex}`}>
                <div className="flex min-h-0 flex-1 flex-col overflow-auto px-5 pt-8 pb-20 md:px-10">
                  <div className="mx-auto flex w-full max-w-lg flex-1 flex-col justify-center">
                    <InteractiveErrorCard
                      layout="overlay"
                      title={slides[revealIndex].title}
                      message={slides[revealIndex].interactiveError!.message}
                    />
                  </div>
                </div>
              </StageOverlay>
            ) : null}

            {slides[revealIndex]?.poll ? (
              <StageOverlay key={`poll-${revealIndex}`}>
                <div className="flex min-h-0 flex-1 flex-col overflow-auto px-5 pt-8 pb-20 md:px-10">
                  <PollSlideCard
                    layout="overlay"
                    block={slides[revealIndex].poll!}
                    variant="audience"
                    counts={pollCounts}
                    myVote={myVote}
                    pollClosed={isPollClosed(
                      session?.closedPollKeys,
                      slides[revealIndex].poll!.pollKey,
                    )}
                    name={`join-poll-${sessionId}-${revealIndex}`}
                    voteError={voteError}
                    votePending={votePending}
                    voteAccountReady={accountReady}
                    onVote={(optionIndex) => {
                      setVoteError(null)
                      startVote(async () => {
                        const db = getConvexDb()
                        if (!db) {
                          setVoteError(
                            "Still connecting. Try again in a moment.",
                          )
                          return
                        }
                        const r = await upsertPollVote(db, sessionId, uid, {
                          pollKey: slides[revealIndex].poll!.pollKey,
                          optionIndex,
                          optionCount:
                            slides[revealIndex].poll!.options.length,
                        })
                        if (!r.ok) setVoteError(r.error)
                      })
                    }}
                  />
                </div>
              </StageOverlay>
            ) : null}

            {slides[revealIndex]?.question ? (
              <StageOverlay key={`question-${revealIndex}`}>
                <div className="flex min-h-0 flex-1 flex-col overflow-auto px-5 pt-8 pb-20 md:px-10">
                  <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center">
                    {(() => {
                      const question = slides[revealIndex].question!
                    const state = questionStatus(bundle.questionStates, question.questionKey)
                    // Memoized for the visible slide (same key as activeQuestion in this render).
                    const counts =
                      question.questionKey === activeQuestion?.questionKey
                        ? questionCounts
                        : Array.from({ length: question.options.length }, () => 0)
                    const answered =
                      question.questionKey === activeQuestion?.questionKey
                        ? questionAnsweredCount
                        : state === "revealed"
                          ? (resultForQuestion(
                              bundle.questionResults,
                              question.questionKey,
                            )?.answeredCount ?? 0)
                          : 0
                    const mine =
                      question.questionKey === activeQuestion?.questionKey
                        ? myQuestionResponse
                        : myQuestionAnswer(
                            bundle.questionSubmissions,
                            userId,
                            question.questionKey,
                          )

                    return (
                        <QuestionSlideCard
                        layout="overlay"
                        block={question}
                        variant="audience"
                        state={state}
                        resultsVisible={state === "revealed"}
                        instantFeedback={instantFeedback}
                        counts={counts}
                        answeredCount={answered}
                        myAnswer={mine}
                        myResultNote={
                          question.questionKey === activeQuestion?.questionKey
                            ? myPointsNote
                            : null
                        }
                        audienceAccountId={userId}
                        submitError={questionError}
                        submitPending={questionPending}
                        accountReady={accountReady}
                        myAnswerLatex={
                          question.input
                            ? (bundle.questionSubmissions.find(
                                (row) =>
                                  row.uid === userId &&
                                  row.questionKey === question.questionKey,
                              )?.answerLatex ?? null)
                            : null
                        }
                        onSubmitInput={(responses) => {
                          setQuestionErrorState({ questionKey: question.questionKey, message: null })
                          startQuestionSubmit(async () => {
                            const db = getConvexDb()
                            if (!db) {
                              setQuestionErrorState({ questionKey: question.questionKey, message: "Connecting..." })
                              return
                            }
                            const result = await submitTypedQuestionAnswer(
                              db,
                              sessionId,
                              uid,
                              question,
                              responses,
                            )
                            if (!result.ok) {
                              setQuestionErrorState({ questionKey: question.questionKey, message: result.error })
                            }
                          })
                        }}
                        onSubmit={(optionIndex) => {
                          setQuestionErrorState({ questionKey: question.questionKey, message: null })
                          startQuestionSubmit(async () => {
                            const db = getConvexDb()
                            if (!db) {
                              setQuestionErrorState({ questionKey: question.questionKey, message: "Connecting..." })
                              return
                            }
                            const result = await submitQuestionAnswer(db, sessionId, uid, {
                              questionKey: question.questionKey,
                              optionIndex,
                              optionCount: question.options.length,
                            })
                            if (!result.ok) {
                              setQuestionErrorState({ questionKey: question.questionKey, message: result.error })
                            }
                          })
                        }}
                      />
                    )
                  })()}
                  </div>
                </div>
              </StageOverlay>
            ) : null}

            {slides[revealIndex]?.code ? (
              <StageOverlay key={`code-${revealIndex}`}>
                <div className="flex min-h-0 flex-1 flex-col overflow-auto px-5 pt-8 pb-20 md:px-10">
                  <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col justify-center">
                    <CodeSlideCard
                      block={slides[revealIndex].code!}
                      layout="overlay"
                    />
                  </div>
                </div>
              </StageOverlay>
            ) : null}
            </AnimatePresence>
          </>
        )}
      </motion.div>
      </div>
    </div>
  )
}
