"use client"

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useTransition,
} from "react"

import type { RevealApi } from "reveal.js"
import { Button, buttonVariants, cn, toast } from "@/design-system"
import Link from "next/link"
import { Star, Trophy } from "lucide-react"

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
  useIndividualLeaderboard,
  useMyPollVote,
  usePollTally,
} from "@/features/live/live-session-state"
import {
  joinLiveSession,
  submitQuestionAnswer,
  submitTypedQuestionAnswer,
  upsertPollVote,
} from "@/features/live/live-session-mutations"
import type { LiveBundle } from "@/features/live/live-bundle"
import { resultForQuestion } from "@/features/live/live-bundle"
import { getConvexDb } from "@/features/live/convex-provider"
import { PickedBanner, usePickPing } from "@/features/live/use-pick-ping"
import { useAuthUser } from "@/features/live/auth-provider"
import { MemoRevealSlideBody } from "@/features/slides/deck-reveal-presenter"
import { InteractiveErrorCard } from "@/features/slides/interactive-error-card"
import { PollSlideCard } from "@/features/slides/poll-slide-card"
import { QuestionSlideCard } from "@/features/slides/question-slide-card"
import { IndividualLeaderboard } from "@/features/slides/individual-leaderboard"
import { CodeSlideCard } from "@/features/slides/code-slide-card"
import { SLIDE_PAPER } from "@/features/slides/slide-visual"
import { liveFollowerPresenceAction } from "@/features/slides/live-follower-presence"
import { FollowerQuestionTimer } from "@/features/slides/follower-question-timer"
import { useRevealAutoLayout } from "@/features/slides/use-reveal-auto-layout"

import "reveal.js/reveal.css"
import "reveal.js/theme/white.css"

export type LiveRevealFollowerProps = {
  /** Keys the Reveal subtree so Strict Mode / destroy() get a fresh DOM per session. */
  sessionId: string
  uid: string
  displayName: string
  deckTitle: string
  slides: RevealSlideModel[]
  activeSlideIndex: number
  bundle: LiveBundle
}

export function LiveRevealFollower({
  sessionId,
  uid,
  displayName,
  deckTitle,
  slides,
  activeSlideIndex,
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
  const activeSlideIndexRef = useRef(activeSlideIndex)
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

  // Student feedback: submit already toasts "Answer locked". When the
  // visible question is revealed, toast only Correct/Incorrect — never the
  // answer text. Skips when they did not answer; fires once per questionKey.
  // With instant feedback on, the toast fires as soon as the answer lands
  // (no points yet — those settle when the question ends).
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
    if (isCorrect && instant) {
      toast.success("Correct!", {
        id: `question-result-${activeQuestionKeyForTally}`,
      })
    } else if (isCorrect) {
      const state = findQuestionState(
        bundle.questionStates,
        activeQuestionKeyForTally,
      )
      const sub = followerSubmissions.find(
        (s) =>
          s.uid === userId && s.questionKey === activeQuestionKeyForTally,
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
      const points = scoreKahootAnswer({
        correct: true,
        elapsedMs,
        durationMs,
      })
      toast.success("Correct!", {
        description: SCORING_COPY.questionCorrectBonus(points),
        id: `question-result-${activeQuestionKeyForTally}`,
      })
    } else {
      toast.error("Incorrect", {
        id: `question-result-${activeQuestionKeyForTally}`,
      })
    }
  }, [
    activeQuestion,
    activeQuestionKeyForTally,
    activeQuestionState,
    bundle.questionStates,
    followerSubmissions,
    instantFeedback,
    myQuestionResponse,
    userId,
  ])

  const myPlayerRecord = players.find((p) => p.uid === uid) ?? null
  const playPoints = myPlayerRecord?.playPoints ?? 0

  // Audience leaderboard visibility is local UI state only.
  const individualRows = useIndividualLeaderboard(players)
  const [showLeaderboard, setShowLeaderboard] = useState(false)

  useEffect(() => {
    activeSlideIndexRef.current = activeSlideIndex
  }, [activeSlideIndex])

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
          progress: true,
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
          Math.max(0, activeSlideIndexRef.current),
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
    const h = Math.min(Math.max(0, activeSlideIndex), numSlides - 1)
    const cur = deck.getIndices?.().h
    if (cur !== h) {
      deck.slide(h, 0)
      deck.layout()
    }
    // Repair stale overlay index even when Reveal already caught up —
    // otherwise the old question's results overlay keeps covering the deck.
    // Reveal moves asynchronously, so trust the clamped host index, not a
    // synchronous getIndices() read (still the old slide here).
    // Deferred via microtask so this stays an external-system sync effect.
    if (revealIndex !== h) {
      queueMicrotask(() => {
        setRevealIndex(h)
      })
    }
  }, [activeSlideIndex, numSlides, revealIndex])

  useEffect(() => {
    deckApiRef.current?.layout()
  }, [slides.length])

  if (isKicked) {
    return (
      <div className="flex min-h-svh flex-col items-center justify-center gap-4 bg-background p-6 text-center">
        <h2 className="text-3xl font-bold tracking-tight text-primary">You have been kicked</h2>
        <p className="max-w-sm text-sm text-muted-foreground mb-4">
          The presenter has removed you from this session.
        </p>
        <Link
          href="/"
          className={cn(buttonVariants({ variant: "default" }))}
        >
          Return to Homepage
        </Link>
      </div>
    )
  }

  if (numSlides < 1) {
    return (
      <div className="flex min-h-svh items-center justify-center p-6 text-sm text-muted-foreground">
        No slides in this session.
      </div>
    )
  }

  return (
    <div className="relative flex min-h-svh flex-col bg-background">
      {pickPing.picked ? <PickedBanner onDismiss={pickPing.dismiss} /> : null}
      <header className="flex shrink-0 items-center justify-between gap-3 border-b border-border px-4 py-3">
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium">{deckTitle}</p>
        </div>
        <div className="flex shrink-0 items-center justify-center">
          {(() => {
            const q = slides[revealIndex]?.question
            if (!q) return null
            const qs = questionStatus(bundle.questionStates, q.questionKey)
            if (qs !== "open") return null
            const timing = findQuestionState(
              bundle.questionStates,
              q.questionKey
            )
            if (timing?.deadlineMs == null) return null
            return (
              <FollowerQuestionTimer
                sessionId={sessionId}
                questionKey={q.questionKey}
                deadlineMs={timing.deadlineMs}
              />
            )
          })()}
        </div>
        <div className="flex flex-1 flex-wrap items-center justify-end gap-2">
          <div className="flex shrink-0 items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-1 text-xs font-semibold whitespace-nowrap text-amber-600 dark:border-amber-400/20 dark:bg-amber-400/10 dark:text-amber-400">
            <Star className="h-3.5 w-3.5 fill-amber-500/50" aria-hidden />
            <span className="block pt-px tabular-nums">
              {playPoints}
              <span className="max-[380px]:sr-only"> PlayPoints</span>
            </span>
          </div>
        </div>
      </header>

      <div className="relative min-h-0 flex-1">
        {loadError ? (
          <p className="p-6 text-center text-sm text-destructive">{loadError}</p>
        ) : (
          <>
            <div key={sessionId} className="absolute inset-0 z-0 flex flex-col">
              <div
                ref={viewportRef}
                className="reveal-viewport h-full min-h-0 w-full flex-1"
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
                          data-background-color={SLIDE_PAPER}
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

            <div className="absolute right-4 bottom-4 z-40 flex w-72 max-w-[calc(100%-2rem)] flex-col items-end gap-2">
              {showLeaderboard ? (
                <div className="w-full rounded-xl border border-border bg-background/95 p-3 shadow-sm backdrop-blur-md">
                  <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                    Leaderboard
                  </p>
                  <IndividualLeaderboard
                    rows={individualRows}
                    highlightUid={userId}
                  />
                </div>
              ) : null}
              <Button
                type="button"
                variant="outline"
                size="sm"
                aria-expanded={showLeaderboard}
                aria-label={showLeaderboard ? "Hide leaderboard" : "Show leaderboard"}
                title="Points leaderboard (local view)"
                className="h-8 gap-1.5 bg-background/90 px-2.5 text-xs shadow-sm backdrop-blur-md"
                onClick={() => setShowLeaderboard((v) => !v)}
              >
                <Trophy className="h-3.5 w-3.5 text-amber-500" aria-hidden />
                {showLeaderboard ? "Hide board" : "Leaderboard"}
              </Button>
            </div>

            {slides[revealIndex]?.interactiveError ? (
              <div
                className="absolute inset-0 z-10 flex flex-col bg-background"
                role="presentation"
              >
                <div className="flex min-h-0 flex-1 flex-col overflow-auto px-6 py-8 md:px-10">
                  <div className="mx-auto flex w-full max-w-lg flex-1 flex-col justify-center">
                    <InteractiveErrorCard
                      layout="overlay"
                      title={slides[revealIndex].title}
                      message={slides[revealIndex].interactiveError!.message}
                    />
                  </div>
                </div>
              </div>
            ) : null}

            {slides[revealIndex]?.poll ? (
              <div
                className="absolute inset-0 z-10 flex flex-col bg-background"
                role="presentation"
              >
                <div className="flex min-h-0 flex-1 flex-col overflow-auto px-6 py-8 md:px-10">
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
                        const pollKey = slides[revealIndex].poll!.pollKey
                        const r = await upsertPollVote(db, sessionId, uid, {
                          pollKey,
                          optionIndex,
                          optionCount:
                            slides[revealIndex].poll!.options.length,
                        })
                        if (!r.ok) {
                          setVoteError(r.error)
                        } else {
                          toast.success("Vote received", {
                            description: SCORING_COPY.POLL_VOTE_RECEIVED,
                            id: `poll-${pollKey}`,
                          })
                        }
                      })
                    }}
                  />
                </div>
              </div>
            ) : null}

            {slides[revealIndex]?.question ? (
              <div
                className="absolute inset-0 z-10 flex flex-col bg-background"
                role="presentation"
              >
                <div className="flex min-h-0 flex-1 flex-col overflow-auto px-6 py-8 md:px-10">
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
                            } else {
                              toast.success("Answer received", {
                                description: SCORING_COPY.QUESTION_ANSWER_RECEIVED,
                                id: `question-${question.questionKey}`,
                              })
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
                            } else {
                              toast.success("Answer received", {
                                description: SCORING_COPY.QUESTION_ANSWER_RECEIVED,
                                id: `question-${question.questionKey}`,
                              })
                            }
                          })
                        }}
                      />
                    )
                  })()}
                  </div>
                </div>
              </div>
            ) : null}

            {slides[revealIndex]?.code ? (
              <div
                className="absolute inset-0 z-10 flex flex-col bg-background"
                role="presentation"
              >
                <div className="flex min-h-0 flex-1 flex-col overflow-auto px-6 py-8 md:px-10">
                  <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col justify-center">
                    <CodeSlideCard
                      block={slides[revealIndex].code!}
                      layout="overlay"
                    />
                  </div>
                </div>
              </div>
            ) : null}
          </>
        )}
      </div>
    </div>
  )
}
