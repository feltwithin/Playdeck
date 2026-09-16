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
import { Star, CheckCircle2, Users, LogOut, ShoppingBag, Package, Heart, Trophy } from "lucide-react"

import type { RevealSlideModel } from "@/features/decks/slide-timeline"
import { importedSlideRevealBackgroundUrl } from "@/features/decks/parse-slide-import"
import {
  DEFAULT_TEAM_HP,
  findQuestionState,
  isPollClosed,
  myQuestionAnswer,
  questionStatus,
  useMyPollVote,
  usePollTally,
} from "@/features/firestore/live-session-state"
import {
  assignLateJoiner,
  joinLiveSession,
  joinTeam,
  leaveTeam,
  requestPowerup,
  submitQuestionAnswer,
  upsertPollVote,
} from "@/features/firestore/live-session-mutations"
import { pickSmallestTeamId } from "@/features/firestore/live-session-state"
import type { LiveBundle } from "@/features/firestore/live-bundle"
import {
  latestRoundEntries,
  resultForQuestion,
} from "@/features/firestore/live-bundle"
import type { PowerupType } from "@/features/firestore/types"
import { getFirebaseDb } from "@/features/firestore/firebase-app"
import { useAuthUser } from "@/features/firestore/auth-provider"
import { useTeamPowerups } from "@/features/firestore/use-live-session"
import { RevealSlideBody } from "@/features/slides/deck-reveal-presenter"
import { InteractiveErrorCard } from "@/features/slides/interactive-error-card"
import { PollSlideCard } from "@/features/slides/poll-slide-card"
import { QuestionSlideCard } from "@/features/slides/question-slide-card"
import { CodeSlideCard } from "@/features/slides/code-slide-card"
import { BattleLog } from "@/features/slides/battle-log"
import { BattlePodium } from "@/features/slides/battle-podium"
import {
  buildBattleEffectLines,
  computeBattleMvp,
  computeHpDeltas,
} from "@/features/slides/battle-damage"
import { AudienceRevealSummary } from "@/features/slides/audience-reveal-summary"
import { SCORING_COPY } from "@/features/slides/scoring-copy"
import { TeamLeaderboard } from "@/features/slides/team-leaderboard"
import { getQuarterStrikeHiddenCanonicalIndex } from "@/features/slides/battle-powerup-helpers"
import { BattleRoyaleAudience } from "@/features/slides/battle-royale-audience"
import { InventoryOverlayWindow } from "@/features/slides/inventory-overlay-window"
import { ShopOverlayWindow, PowerupStoreCatalog } from "@/features/slides/shop-overlay-window"
import { formatPowerupLabel } from "@/features/slides/powerup-meta"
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
  /** Must match Reveal's current slide for RevealSlideBody lazy window (not only Firestore index). */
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
  const teams = bundle.teams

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

    const db = getFirebaseDb()
    if (!db) return
    joinInFlightRef.current = true
    void joinLiveSession(db, sessionId, uid, displayName).finally(() => {
      joinInFlightRef.current = false
    })
  }, [bundle.loading, players, sessionId, uid, displayName])

  // Student feedback: when the visible question is revealed, toast whether
  // their locked-in answer was correct or incorrect. Skips when they did not
  // answer; fires once per questionKey per session identity.
  useEffect(() => {
    if (!activeQuestionKeyForTally) return
    if (activeQuestionState !== "revealed") return
    if (myQuestionResponse == null) return
    if (revealedToastedRef.current.has(activeQuestionKeyForTally)) return
    revealedToastedRef.current.add(activeQuestionKeyForTally)
    const correctIndex = activeQuestion?.correctOptionIndex
    const isCorrect =
      correctIndex != null && myQuestionResponse === correctIndex
    if (isCorrect) {
      toast.success("Correct!", {
        description: SCORING_COPY.QUESTION_CORRECT_BONUS,
        id: `question-result-${activeQuestionKeyForTally}`,
      })
    } else {
      const correctText =
        correctIndex != null
          ? activeQuestion?.options[correctIndex]?.text
          : undefined
      toast.error("Incorrect", {
        description: correctText
          ? `Correct answer: ${correctText}`
          : undefined,
        id: `question-result-${activeQuestionKeyForTally}`,
      })
    }
  }, [
    activeQuestion,
    activeQuestionKeyForTally,
    activeQuestionState,
    myQuestionResponse,
  ])

  const myPlayerRecord = players.find((p) => p.uid === uid) ?? null
  const playPoints = myPlayerRecord?.playPoints ?? 0

  const formationState = session?.teamFormationState ?? "idle"
  const gamePhase = session?.gamePhase ?? "lobby"
  const battlePhase = session?.battlePhase ?? "target_selection"

  // Task C late-joiner: smallest-team suggestion for the open/store picker.
  const teamMemberCounts = useMemo(() => {
    const counts = new Map<string, number>()
    for (const t of teams) counts.set(t.teamId, 0)
    for (const p of players) {
      if (p.teamId && counts.has(p.teamId)) {
        counts.set(p.teamId, (counts.get(p.teamId) ?? 0) + 1)
      }
    }
    return counts
  }, [teams, players])
  const suggestedTeamId = useMemo(
    () => pickSmallestTeamId(teams, players),
    [teams, players],
  )
  const suggestedTeam = suggestedTeamId
    ? (teams.find((t) => t.teamId === suggestedTeamId) ?? null)
    : null

  // Task C: auto-assign during battle_royale/playing (self-join, smallest
  // team, teamJoinLimit rules). Fires once per session identity while the
  // player is present but teamless.
  const [lateError, setLateError] = useState<string | null>(null)
  const [latePending, setLatePending] = useState(false)
  const [lateNotice, setLateNotice] = useState<{
    missed: number
    teamName: string
  } | null>(null)
  const lateAttemptedRef = useRef<string | null>(null)
  useEffect(() => {
    lateAttemptedRef.current = null
    queueMicrotask(() => {
      setLateError(null)
      setLateNotice(null)
      setLatePending(false)
    })
  }, [sessionId, uid])
  const myTeamIdForLateJoin = myPlayerRecord?.teamId ?? null
  const roundSummaryCount = bundle.roundSummaries.length
  useEffect(() => {
    if (bundle.loading) return
    if (gamePhase !== "playing" && gamePhase !== "battle_royale") return
    if (!myPlayerRecord || myTeamIdForLateJoin) return
    if (teams.length === 0) return
    if (lateAttemptedRef.current === `${sessionId}:${uid}`) return
    lateAttemptedRef.current = `${sessionId}:${uid}`
    const db = getFirebaseDb()
    if (!db) {
      lateAttemptedRef.current = null
      return
    }
    // Deferred via microtask so this stays an external-system sync effect
    // (Firestore auto-assign); the pending/error flags only reflect that
    // async work and must not trigger a cascading render.
    queueMicrotask(() => {
      setLatePending(true)
      setLateError(null)
    })
    void assignLateJoiner(db, sessionId, uid).then((res) => {
      setLatePending(false)
      if (!res.ok) {
        // Let a retry happen on the next bundle change (e.g. slots free up).
        lateAttemptedRef.current = null
        setLateError(res.error)
        return
      }
      const teamName =
        teams.find((t) => t.teamId === res.teamId)?.name ?? res.teamId
      if (roundSummaryCount > 0) {
        setLateNotice({ missed: roundSummaryCount, teamName })
      }
    })
  }, [
    bundle.loading,
    gamePhase,
    myPlayerRecord,
    myTeamIdForLateJoin,
    teams,
    sessionId,
    uid,
    roundSummaryCount,
  ])

  const myTeam = myPlayerRecord?.teamId
    ? teams.find((t) => t.teamId === myPlayerRecord.teamId)
    : undefined
  const { data: myTeamPowerupsData } = useTeamPowerups(
    sessionId,
    myPlayerRecord?.teamId,
  )
  const teamPowerups = myTeamPowerupsData ?? []
  const myPowerups = teamPowerups.filter(
    (pu) => pu.ownerUid === userId && !pu.isUsed,
  )
  const isTeamLeader = Boolean(myTeam && myTeam.leaderUid === userId)

  const [shopOpen, setShopOpen] = useState(false)
  const [inventoryOpen, setInventoryOpen] = useState(false)
  // A2 v1: audience leaderboard visibility is local UI state only
  // (presenter toggle would need a new Firestore field — out of scope).
  const [showLeaderboard, setShowLeaderboard] = useState(false)

  const [teamError, setTeamError] = useState<string | null>(null)
  const [teamPending, startTeamJoin] = useTransition()

  const handleJoinTeam = (teamId: string) => {
    setTeamError(null)
    startTeamJoin(async () => {
      const db = getFirebaseDb()
      if (!db) {
        setTeamError("Connecting...")
        return
      }
      const res = await joinTeam(db, sessionId, uid, teamId)
      if (!res.ok) setTeamError(res.error)
    })
  }

  const handleLeaveTeam = () => {
    setTeamError(null)
    startTeamJoin(async () => {
      const db = getFirebaseDb()
      if (!db) {
        setTeamError("Connecting...")
        return
      }
      const res = await leaveTeam(db, sessionId, uid)
      if (!res.ok) setTeamError(res.error)
    })
  }

  const [buyError, setBuyError] = useState<string | null>(null)
  const [buyPending, startBuy] = useTransition()

  const handleBuyPowerup = (type: PowerupType, cost: number) => {
    setBuyError(null)
    startBuy(async () => {
      if (!myPlayerRecord?.teamId) return
      // Instant fail-fast on the catalog price; the authoritative balance
      // check still runs in requestPowerup + presenter fulfillment.
      if (myPlayerRecord.playPoints < cost) {
        setBuyError("Not enough PlayPoints.")
        return
      }
      const db = getFirebaseDb()
      if (!db) return
      // The member only places an order; the presenter's client settles it
      // (debit + mint in one transaction) so the price can't be bypassed.
      // The charged price is the canonical catalog cost, not the `cost`
      // argument. Inventory refreshes via the team powerups listener once
      // the presenter fulfills.
      const res = await requestPowerup(
        db,
        sessionId,
        uid,
        myPlayerRecord.teamId,
        type,
      )
      if (!res.ok) {
        setBuyError(res.error)
      } else {
        toast.success("Order placed", {
          description: "The presenter is fulfilling it…",
          id: `powerup-order-${res.requestId}`,
        })
      }
    })
  }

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
          <div className="flex items-center gap-1">
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="h-8 gap-1.5 px-2.5 text-xs"
              onClick={() => setShopOpen(true)}
            >
              <ShoppingBag className="h-3.5 w-3.5" aria-hidden />
              Shop
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="h-8 gap-1.5 px-2.5 text-xs"
              onClick={() => setInventoryOpen(true)}
            >
              <Package className="h-3.5 w-3.5" aria-hidden />
              Inventory
            </Button>
          </div>
          {myPlayerRecord?.teamId ? (
              <div className="mr-1 flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary">
                <Users className="h-3.5 w-3.5" />
                <span className="tabular-nums block pt-px">
                   Team: {teams.find(t => t?.teamId === myPlayerRecord?.teamId)?.name ?? "Unknown"}
                </span>
              </div>
           ) : null}
           {myPlayerRecord?.teamId ? (
             <div className="flex items-center gap-1.5 rounded-full border border-red-500/30 bg-red-500/10 px-2.5 py-1 text-xs font-semibold text-red-500">
               <Heart className="h-3.5 w-3.5 fill-red-500/50" />
               <span className="tabular-nums block pt-px">{myTeam?.hp ?? DEFAULT_TEAM_HP} HP</span>
             </div>
           ) : null}
          <div className="flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-1 text-xs font-semibold text-amber-600 dark:border-amber-400/20 dark:bg-amber-400/10 dark:text-amber-400">
            <Star className="h-3.5 w-3.5 fill-amber-500/50" />
            <span className="tabular-nums block pt-px">{playPoints} PlayPoints</span>
          </div>
        </div>
      </header>

      <ShopOverlayWindow
        open={shopOpen}
        onOpenChange={setShopOpen}
        gamePhase={gamePhase}
        hasTeam={Boolean(myPlayerRecord?.teamId)}
        myPlayPoints={playPoints}
        myTeam={myTeam}
        teamPowerups={teamPowerups}
        buyError={buyError}
        buyPending={buyPending}
        onBuy={handleBuyPowerup}
      />
      <InventoryOverlayWindow
        open={inventoryOpen}
        onOpenChange={setInventoryOpen}
        userId={userId}
        hasTeam={Boolean(myPlayerRecord?.teamId)}
        myPowerups={myPowerups}
        teamPowerups={teamPowerups}
        players={players}
        teamName={myTeam?.name}
      />

      {(latePending || lateError || lateNotice) &&
      (gamePhase === "playing" || gamePhase === "battle_royale") ? (
        <div className="shrink-0 border-b border-border bg-muted/40 px-4 py-2">
          {latePending ? (
            <p
              role="status"
              aria-live="polite"
              className="text-center text-xs font-medium text-muted-foreground"
            >
              Finding you the smallest team…
            </p>
          ) : null}
          {lateError ? (
            <p
              role="alert"
              className="text-center text-xs font-semibold text-destructive"
            >
              {lateError}
            </p>
          ) : null}
          {lateNotice && !latePending && !lateError ? (
            <div
              role="status"
              aria-live="polite"
              className="mx-auto flex w-full max-w-2xl items-center justify-between gap-3 text-center"
            >
              <p className="flex-1 text-xs font-medium text-muted-foreground">
                You joined late — you missed {lateNotice.missed} round
                {lateNotice.missed === 1 ? "" : "s"}, no retro points. You&apos;re
                on {lateNotice.teamName} now — good luck from here!
              </p>
              <button
                type="button"
                onClick={() => setLateNotice(null)}
                aria-label="Dismiss late-join notice"
                className="shrink-0 rounded-full border border-border bg-background px-2.5 py-1 text-[11px] font-semibold text-muted-foreground hover:bg-muted"
              >
                Dismiss
              </button>
            </div>
          ) : null}
        </div>
      ) : null}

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
                          <RevealSlideBody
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

            {(() => {
               if (gamePhase === "playing" && myPlayerRecord?.teamId) {
                  return (
                      <div className="absolute top-4 left-4 z-40 flex flex-col gap-2 pointer-events-none">
                         <div className="flex items-center gap-2 rounded-full border border-border/40 bg-background/80 px-3 py-1.5 shadow-sm backdrop-blur-md">
                            <span className="text-red-500 font-bold flex items-center gap-1.5"><Heart className="h-4 w-4 fill-red-500 text-red-500" /> {myTeam?.hp ?? DEFAULT_TEAM_HP} HP</span>
                            <div className="w-px h-3 bg-border" />
                            <span className="flex items-center gap-1 text-sm font-semibold opacity-80">{myTeam?.name}</span>
                            <div className="w-px h-3 bg-border" />
                            <span className="flex items-center gap-1 text-sm font-semibold text-amber-600 tabular-nums"><Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" /> {playPoints}</span>
                         </div>
                        {myPowerups.length > 0 && (
                           <div className="flex flex-col gap-1.5 pointer-events-auto">
                              {myPowerups.map((pu, i) => {
                                 if(!pu) return null
                                 const puName = formatPowerupLabel(pu.type)
                                 return (
                                    <button key={i} className="flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary shadow-sm backdrop-blur-md transition-all hover:bg-primary/20 hover:scale-105 active:scale-95">
                                       <Star className="h-3 w-3 fill-current" />
                                       <span className="capitalize">{puName}</span>
                                    </button>
                                 )
                              })}
                           </div>
                        )}
                     </div>
                  )
               }

               if (gamePhase === "store" && myPlayerRecord?.teamId) {
                  return (
                     <div className="absolute inset-0 z-50 flex flex-col overflow-auto bg-background p-4 md:p-8 duration-500 animate-in fade-in zoom-in-95" role="presentation">
                        <PowerupStoreCatalog
                           variant="fullscreen"
                           canPurchase
                           readOnlyNotice={null}
                           myPlayPoints={playPoints}
                           teamPowerups={teamPowerups}
                           buyError={buyError}
                           buyPending={buyPending}
                           onBuy={handleBuyPowerup}
                        />
                     </div>
                  )
               }

               return null
            })()}

            {teams.length > 0 && formationState !== "open" ? (
              <div className="absolute right-4 bottom-4 z-40 hidden w-72 max-w-[calc(100%-2rem)] flex-col items-end gap-2 md:flex">
                {showLeaderboard ? (
                  <TeamLeaderboard
                    teams={teams}
                    players={players}
                    variant="audience"
                    highlightTeamId={myPlayerRecord?.teamId ?? null}
                    className="w-full"
                  />
                ) : null}
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  aria-expanded={showLeaderboard}
                  aria-label={showLeaderboard ? "Hide team leaderboard" : "Show team leaderboard"}
                  title="Team points leaderboard (local view)"
                  className="h-8 gap-1.5 bg-background/90 px-2.5 text-xs shadow-sm backdrop-blur-md"
                  onClick={() => setShowLeaderboard((v) => !v)}
                >
                  <Trophy className="h-3.5 w-3.5 text-amber-500" aria-hidden />
                  {showLeaderboard ? "Hide board" : "Leaderboard"}
                </Button>
              </div>
            ) : null}

            {formationState === "open" && gamePhase !== "battle_royale" ? (
               <div className="absolute inset-0 z-20 flex flex-col bg-background/95 backdrop-blur-sm p-6 overflow-auto" role="presentation">
                  <div className="mx-auto flex w-full max-w-lg flex-1 flex-col justify-center">
                     {myPlayerRecord?.teamId ? (
                        <div className="text-center flex flex-col items-center animate-in fade-in zoom-in duration-500">
                           <div className="h-20 w-20 rounded-full bg-primary/20 flex items-center justify-center mb-6">
                              <CheckCircle2 className="h-10 w-10 text-primary" />
                           </div>
                           <h2 className="text-3xl font-black tracking-tight mb-2">You&apos;re in!</h2>
                           <p className="text-muted-foreground">Waiting for the presenter to start the game.</p>
                           {(() => {
                              if (isTeamLeader) {
                                  return (
                                     <div className="mt-8 flex items-center gap-2 rounded-full border border-amber-500/20 bg-amber-500/10 px-4 py-1.5 text-sm font-semibold text-amber-500">
                                        <Star className="h-4 w-4 fill-amber-500/50" />
                                        Team Leader
                                     </div>
                                  )
                              }

                              return (
                                 <button
                                    onClick={handleLeaveTeam}
                                    disabled={teamPending}
                                    className={cn(buttonVariants({ variant: "outline", size: "sm" }), "mt-8 text-muted-foreground hover:bg-destructive/10 hover:text-destructive hover:border-destructive/30 transition-colors duration-300 rounded-full px-5")}
                                 >
                                    <LogOut className="mr-2 h-4 w-4" />
                                    Leave Team
                                 </button>
                              )
                           })()}
                           {teamError && <p className="text-destructive text-sm font-medium mt-3 bg-destructive/10 p-2 rounded-md">{teamError}</p>}
                        </div>
                     ) : (
                        <div className="flex flex-col gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                           <div className="text-center">
                              <h2 className="text-3xl font-black tracking-tight">Choose Your Team</h2>
                              <p className="opacity-70 mt-1">Join a team to compete in the Battle Royale.</p>
                              {teamError && <p className="text-destructive text-sm font-medium mt-3 bg-destructive/10 p-2 rounded-md">{teamError}</p>}
                           </div>
                           {suggestedTeam ? (
                             <div className="flex flex-col items-center gap-2 rounded-xl border border-primary/30 bg-primary/5 p-4 text-center sm:flex-row sm:justify-between sm:text-left">
                               <p className="text-sm font-medium">
                                 We suggest{" "}
                                 <span className="font-bold">{suggestedTeam.name}</span>{" "}
                                 <span className="text-muted-foreground tabular-nums">
                                   ({teamMemberCounts.get(suggestedTeam.teamId) ?? 0} members, smallest team)
                                 </span>
                               </p>
                               <Button
                                 type="button"
                                 size="sm"
                                 disabled={teamPending}
                                 onClick={() => handleJoinTeam(suggestedTeam.teamId)}
                                 className="shrink-0 rounded-full"
                               >
                                 Join {suggestedTeam.name}
                               </Button>
                             </div>
                           ) : null}
                           <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                              {teams.map(t => {
                                 const leader = players.find(p => p.uid === t.leaderUid) ?? null
                                 const memberCount = teamMemberCounts.get(t.teamId) ?? 0
                                 const isSuggested = t.teamId === suggestedTeamId
                                 return (
                                    <button
                                       key={t.teamId}
                                       onClick={() => handleJoinTeam(t.teamId)}
                                       disabled={teamPending}
                                       aria-label={`Join ${t.name}${isSuggested ? " (suggested, smallest team)" : ""}`}
                                       className={cn(
                                          "relative flex flex-col items-start gap-1 rounded-xl border-2 p-5 text-left transition-all hover:-translate-y-1 hover:shadow-lg active:scale-95 disabled:pointer-events-none disabled:opacity-50",
                                          t.color,
                                          "bg-background/80 hover:bg-background"
                                       )}
                                    >
                                       {isSuggested ? (
                                         <span className="absolute -top-2.5 left-4 rounded-full bg-primary px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-primary-foreground shadow">
                                           Suggested
                                         </span>
                                       ) : null}
                                       <h3 className="text-xl font-bold">{t.name}</h3>
                                       <p className="text-xs font-semibold opacity-70 tabular-nums">
                                         {memberCount} member{memberCount === 1 ? "" : "s"}
                                       </p>
                                       <div className="mt-2 flex items-center gap-1.5 text-sm font-medium opacity-80">
                                          <Star className="h-3.5 w-3.5 fill-current" />
                                          {leader ? leader.name : "No Leader"}
                                       </div>
                                    </button>
                                 )
                              })}
                           </div>
                        </div>
                     )}
                  </div>
               </div>
            ) : null}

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
                        const db = getFirebaseDb()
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

                    if (gamePhase === "battle_royale") {
                      const phase = battlePhase

                      if (phase === "target_selection") {
                        return (
                          <BattleRoyaleAudience
                            sessionId={sessionId}
                            uid={uid}
                            myPlayerRecord={myPlayerRecord}
                            players={players}
                            teams={teams}
                            teamPrep={bundle.teamPrep}
                            selections={bundle.powerupSelections}
                            battlePhase={phase}
                          />
                        )
                      }

                      if (phase === "battle_log") {
                        // Only cover the slide whose round produced this log.
                        // After the host advances, battlePhase can lag behind
                        // activeSlideIndex — fall through to the new question
                        // instead of pinning its (empty) slide to old results.
                        if (
                          session?.battleQuestionKey &&
                          session.battleQuestionKey === question.questionKey
                        ) {
                          const roundEntries = latestRoundEntries(
                            bundle.roundSummaries,
                            session?.battleQuestionKey,
                          )
                          const teamNameById = Object.fromEntries(
                            teams.map((t) => [t.teamId, t.name]),
                          )
                          return (
                            <BattleLog
                              teams={teams}
                              entries={roundEntries}
                              variant="audience"
                              effectLines={buildBattleEffectLines({
                                entries: roundEntries,
                                selections: bundle.powerupSelections,
                                teamNameById,
                              })}
                            />
                          )
                        }
                      }

                      if (phase === "podium") {
                        const podiumEntries = latestRoundEntries(
                          bundle.roundSummaries,
                          session?.battleQuestionKey,
                        )
                        const hpDeltaMap = computeHpDeltas(podiumEntries)
                        return (
                          <BattlePodium
                            teams={teams}
                            variant="audience"
                            hpDeltas={Object.fromEntries(
                              Object.entries(hpDeltaMap).map(([k, v]) => [k, v.delta]),
                            )}
                            mvp={computeBattleMvp(podiumEntries)}
                          />
                        )
                      }

                      const isLeader = myPlayerRecord?.teamId
                        ? teams.find(
                            (t) => t.teamId === myPlayerRecord.teamId,
                          )?.leaderUid === myPlayerRecord.uid
                        : false

                      const sharedMcq = (
                        <>
                          {state === "revealed" ? (
                            <AudienceRevealSummary
                              counts={counts}
                              answeredCount={answered}
                              correctOptionIndex={
                                resultForQuestion(
                                  bundle.questionResults,
                                  question.questionKey,
                                )?.correctOptionIndex ??
                                question.correctOptionIndex
                              }
                              myAnswer={mine}
                              teamName={myTeam?.name ?? null}
                            />
                          ) : null}
                          <QuestionSlideCard
                          layout="overlay"
                          block={question}
                          variant="audience"
                          state={state}
                          resultsVisible={state === "revealed"}
                          counts={counts}
                          answeredCount={answered}
                          myAnswer={mine}
                          audienceAccountId={userId}
                          audienceHideCanonicalOptionIndex={getQuarterStrikeHiddenCanonicalIndex(
                            bundle.powerupSelections,
                            userId,
                            myPlayerRecord?.teamId,
                            question.options,
                          )}
                          submitError={questionError}
                          submitPending={questionPending}
                          accountReady={accountReady}
                          onSubmit={(optionIndex) => {
                            setQuestionErrorState({
                              questionKey: question.questionKey,
                              message: null,
                            })
                            startQuestionSubmit(async () => {
                              const db = getFirebaseDb()
                              if (!db) {
                                setQuestionErrorState({
                                  questionKey: question.questionKey,
                                  message: "Connecting...",
                                })
                                return
                              }
                              const result = await submitQuestionAnswer(db, sessionId, uid, {
                                questionKey: question.questionKey,
                                optionIndex,
                                optionCount: question.options.length,
                              })
                              if (!result.ok) {
                                setQuestionErrorState({
                                  questionKey: question.questionKey,
                                  message: result.error,
                                })
                              } else {
                                toast.success("Answer received", {
                                  description: SCORING_COPY.QUESTION_ANSWER_RECEIVED,
                                  id: `question-${question.questionKey}`,
                                })
                              }
                            })
                          }}
                        /></>
                      )

                      if (phase === "question_active") {
                        return (
                          <div className="flex h-full flex-col">
                            <div className="border-b border-red-500/30 bg-red-600/20 px-4 py-2 text-center text-sm font-semibold text-red-500 shadow-[0_0_15px_rgba(239,68,68,0.2)]">
                              {isLeader
                                ? "You are the Team Leader! Choose your attack carefully."
                                : "Help your Team Leader decide the correct answer!"}
                            </div>
                            <div className="relative flex-1">{sharedMcq}</div>
                          </div>
                        )
                      }

                      return sharedMcq
                    }

                    return (
                      <>
                        {state === "revealed" ? (
                          <AudienceRevealSummary
                            counts={counts}
                            answeredCount={answered}
                            correctOptionIndex={
                              resultForQuestion(
                                bundle.questionResults,
                                question.questionKey,
                              )?.correctOptionIndex ??
                              question.correctOptionIndex
                            }
                            myAnswer={mine}
                            teamName={myTeam?.name ?? null}
                          />
                        ) : null}
                        <QuestionSlideCard
                        layout="overlay"
                        block={question}
                        variant="audience"
                        state={state}
                        resultsVisible={state === "revealed"}
                        counts={counts}
                        answeredCount={answered}
                        myAnswer={mine}
                        audienceAccountId={userId}
                        submitError={questionError}
                        submitPending={questionPending}
                        accountReady={accountReady}
                        onSubmit={(optionIndex) => {
                          setQuestionErrorState({ questionKey: question.questionKey, message: null })
                          startQuestionSubmit(async () => {
                            const db = getFirebaseDb()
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
                      </>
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
