"use client"

import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { usePathname, useRouter } from "next/navigation"

import type { RevealSlideModel } from "@/features/decks/slide-timeline"
import { importedSlideRevealBackgroundUrl } from "@/features/decks/parse-slide-import"
import type { LiveBundle } from "@/features/firestore/live-bundle"
import { latestRoundEntries } from "@/features/firestore/live-bundle"
import {
  countQuestionAnswers,
  DEFAULT_TEAM_HP,
  findQuestionState,
  isPollClosed,
  questionStatus,
  usePollTally,
  useQuestionTally,
  validateQuestionDuration,
} from "@/features/firestore/live-session-state"
import {
  loadQuestionDurationPreference,
  MAX_QUESTION_DURATION_SEC,
  MIN_QUESTION_DURATION_SEC,
  saveQuestionDurationPreference,
  useQuestionCountdown,
} from "@/features/slides/use-question-countdown"
import type { PowerupDoc } from "@/features/firestore/types"
import { InteractiveErrorCard } from "@/features/slides/interactive-error-card"
import {
  ImportedSlideFrame,
  useImportedSlidePrefetch,
} from "@/features/slides/imported-slide-frame"
import { PollSlideCard } from "@/features/slides/poll-slide-card"
import { QuestionSlideCard } from "@/features/slides/question-slide-card"
import { CodeSlideCard } from "@/features/slides/code-slide-card"
import { GridSlideThumbnail } from "@/features/slides/grid-slide-thumbnail"
import { SLIDE_PAPER } from "@/features/slides/slide-visual"
import { useAutoFitSlideMath } from "@/features/slides/fit-slide-math"
import { useRevealAutoLayout } from "@/features/slides/use-reveal-auto-layout"
import { BattleLog } from "@/features/slides/battle-log"
import { BattlePodium } from "@/features/slides/battle-podium"
import {
  BattleAutoAdvanceBanner,
  useBattleAutoAdvance,
} from "@/features/slides/use-battle-auto-advance"
import {
  buildBattleEffectLines,
  computeBattleMvp,
  computeHpDeltas,
} from "@/features/slides/battle-damage"
import {
  PresenterHeaderCountdown,
  usePresenterOpenQuestion,
} from "@/features/slides/presenter-question-hud"
import { QuestionParticipationPanel } from "@/features/slides/question-participation-panel"
import { TeamLeaderboard } from "@/features/slides/team-leaderboard"
import { BattleRoyaleArena } from "@/features/slides/battle-royale-arena"
import {
  getLobbyBlockReason,
  type LobbyBlockReason,
} from "@/features/slides/lobby-navigation-guard"
import { Button, buttonVariants, cn } from "@/design-system"
import {
  ChevronLeft,
  ChevronRight,
  Heart,
  LayoutGrid,
  Loader2,
  Minimize2,
  NotebookPen,
  Play,
  Plus,
  Radio,
  RotateCcw,
  Square,
  Star,
  Timer,
  Trophy,
  Users,
  X,
} from "lucide-react"
import Link from "next/link"
import type { RevealApi } from "reveal.js"
import { PresenterNotesOverlay } from "@/features/presenter-view/presenter-notes-overlay"

import "reveal.js/reveal.css"
import "reveal.js/theme/white.css"

/**
 * B4 presenter-only auto-advance host. Mounted inside the battle results /
 * battle_log branches; the countdown lives here (local timer) and fires the
 * existing showBattleLog / battle-log-next mutations. Skip advances now,
 * Stay cancels the timer — audience windows never mount
 * this and follow battlePhase via subscription. Back (when provided) holds
 * the timer and steps one phase back via onGoBackBattlePhase.
 */
function BattleAutoAdvanceHost({
  phaseKey,
  label,
  onAdvance,
  onBack,
}: {
  phaseKey: string
  label: string
  onAdvance: () => void
  onBack?: () => void
}) {
  const { secondsLeft, held, hold, skip } = useBattleAutoAdvance({
    enabled: true,
    phaseKey,
    onAdvance,
  })
  const handleBack = onBack
    ? () => {
        hold()
        onBack()
      }
    : undefined
  return (
    <BattleAutoAdvanceBanner
      label={label}
      secondsLeft={secondsLeft}
      held={held}
      onSkip={skip}
      onStay={hold}
      onBack={handleBack}
    />
  )
}

export type DeckLiveControls = {
  isActive: boolean
  joinCode: string | null
  /** True while handleGoLive's Firestore writes are in flight. */
  isStartingLive?: boolean
  onGoLive: (currentSlideIndex: number) => void | Promise<void>
  onEndLive: () => void | Promise<void>
  onChangeCode?: (newCode: string) => unknown
  onSlideIndexSync?: (index: number) => void
  /** When live, poll slides show tallies from this Firestore bundle. */
  liveSession?: LiveBundle | null
  onSetLobbyVisible?: (visible: boolean) => void | Promise<void>
  onKickPlayer?: (accountId: string) => void | Promise<void>
  onClosePoll?: (pollKey: string) => void | Promise<void>
  onStartQuestion?: (
    questionKey: string,
    opts?: { durationSec?: number; correctOptionIndex?: number },
  ) => void | Promise<void>
  onStopQuestion?: (questionKey: string, correctOptionIndex?: number) => void | Promise<void>
  onExpireQuestion?: (questionKey: string, correctOptionIndex?: number) => void | Promise<void>
  /** Task D: bump the open question's deadline by extraSec (default 10s). */
  onExtendQuestion?: (questionKey: string, extraSec?: number) => void | Promise<void>
  /** Task D: reopen the question with a fresh window; clears its answers. */
  onRestartQuestion?: (questionKey: string) => void | Promise<void>
  onStartTeamFormation?: (numTeams: number) => void | Promise<void>
  onAssignTeamLeader?: (teamId: string, accountId: string | undefined) => void | Promise<void>
  onOpenTeamJoining?: () => void | Promise<void>
  onAutoAssignTeams?: () => void | Promise<void>
  onStartGameStore?: () => void | Promise<void>
  onStartGameplay?: () => void | Promise<void>
  /** Reset battle targets / phase before advancing to the next question slide (presenter only). */
  onResetBattleRound?: () => void | Promise<void>
  /** Fill missing battle targets with deterministic random picks (presenter only). */
  onAssignRandomBattleTargets?: () => void | Promise<void>
  /** After revealed results, move everyone to the shared Battle Log screen (presenter only). */
  onShowBattleLog?: () => void | Promise<void>
  /** After battle log on the final battle question, show the Podium (presenter only). */
  onShowPodium?: () => void | Promise<void>
  /** B4 Back: one step back in results ← battle_log ← podium (presenter only). */
  onGoBackBattlePhase?: () => void | Promise<void>
  /** Leave battle royale after Podium and return to normal slides (presenter only). */
  onLeaveBattleRoyaleAfterPodium?: () => void | Promise<void>
}

export type DeckRevealPresenterProps = {
  deckTitle: string
  slides: RevealSlideModel[]
  backHref: string
  initialSlideIndex?: number
  live?: DeckLiveControls
  role?: "full" | "audience" | "presenter"
  /** Channel-driven nav target. When role==="audience" and this changes, we navigate. */
  externalSlideIndex?: number | null
  /** Called on every local nav (goPrev/goNext/goToSlide/slidechanged), in addition to live.onSlideIndexSync. */
  onSlideChange?: (index: number) => void
  /** Speaker notes for the current slide (presenter and full roles, never audience).
   * Falls back to the active slide's notes when omitted, so callers only need
   * to provide the toggle state. */
  notes?: string | null
  notesOpen?: boolean
  /** When provided, a Notes toggle appears in the header (presenter and full roles, never audience). */
  onToggleNotes?: () => void
  /** Presenter popup close (role==="presenter" only). Defaults to window.close(). */
  onClosePresenter?: () => void
  /** Exit cascade handler (all roles): broadcast close, end session, self-close.
   * Falls back to onClosePresenter (presenter) or backHref navigation. */
  onExit?: () => void
  /** True while the confirmed Exit teardown is in flight; disables Exit. */
  isExiting?: boolean
  /** Bumped when the other window asks us to exit; triggers self-close. */
  closeSignal?: number
}

const LAZY_RADIUS = 2

const BATTLE_ROYALE_TITLE_LC = "battle royale"

/** First question slide after `# Battle Royale`, else first slide with a question in the deck. */
export function findFirstBattleQuestionSlideIndex(
  slides: RevealSlideModel[],
): number | null {
  const n = slides.length
  if (n < 1) return null

  let battleRoyaleIdx = -1
  for (let i = 0; i < n; i++) {
    if (slides[i]?.title?.trim().toLowerCase() === BATTLE_ROYALE_TITLE_LC) {
      battleRoyaleIdx = i
      break
    }
  }

  if (battleRoyaleIdx >= 0) {
    for (let j = battleRoyaleIdx + 1; j < n; j++) {
      if (slides[j]?.question) return j
    }
  }

  for (let k = 0; k < n; k++) {
    if (slides[k]?.question) return k
  }

  return null
}

/** Last question slide in the Battle Royale section (after `# Battle Royale`), else last question in deck. */
export function findLastBattleQuestionSlideIndex(
  slides: RevealSlideModel[],
): number | null {
  const n = slides.length
  if (n < 1) return null

  let battleRoyaleIdx = -1
  for (let i = 0; i < n; i++) {
    if (slides[i]?.title?.trim().toLowerCase() === BATTLE_ROYALE_TITLE_LC) {
      battleRoyaleIdx = i
      break
    }
  }

  let lastQuestionIdx = -1
  if (battleRoyaleIdx >= 0) {
    for (let j = battleRoyaleIdx + 1; j < n; j++) {
      if (slides[j]?.question) lastQuestionIdx = j
    }
    if (lastQuestionIdx >= 0) return lastQuestionIdx
  }

  for (let k = n - 1; k >= 0; k--) {
    if (slides[k]?.question) return k
  }

  return null
}

export function RevealSlideBody({
  slide,
  slideIndex,
  activeIndex,
}: {
  slide: RevealSlideModel
  slideIndex: number
  activeIndex: number
}) {
  const show = Math.abs(slideIndex - activeIndex) <= LAZY_RADIUS
  const containerRef = useRef<HTMLDivElement>(null)
  useAutoFitSlideMath(containerRef, show ? slide.html : "")

  if (slide.poll || slide.question || slide.interactiveError || slide.code) {
    return (
      <div className="h-0 w-0 overflow-hidden opacity-0" aria-hidden />
    )
  }

  if (!show) {
    if (
      slide.importedImage &&
      importedSlideRevealBackgroundUrl(slide.importedImage.src)
    ) {
      return (
        <div className="h-0 w-0 overflow-hidden opacity-0" aria-hidden />
      )
    }
    return (
      <div
        className="flex min-h-[min(70vh,700px)] w-full max-w-4xl items-center justify-center"
        aria-hidden
      >
        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground/40" />
      </div>
    )
  }

  if (slide.importedImage) {
    const bgUrl = importedSlideRevealBackgroundUrl(slide.importedImage.src)
    if (bgUrl) {
      return (
        <div className="flex h-full w-full min-h-0 flex-col">
          <span className="sr-only">
            {slide.title.trim() || "Imported slide"}
          </span>
          <div className="min-h-0 flex-1" aria-hidden />
        </div>
      )
    }
    return (
      <ImportedSlideFrame
        source={slide.importedImage.src}
        title={slide.title}
        priority={slideIndex === activeIndex}
        className="h-full w-full max-w-full"
      />
    )
  }

  const inner =
    slide.html.trim() === ""
      ? "<p>Empty slide</p>"
      : slide.html

  return (
    <div
      ref={containerRef}
      className="w-full"
      dangerouslySetInnerHTML={{ __html: inner }}
    />
  )
}

const HEADER_QUESTION_COUNTDOWN_SECONDS = 27

function QuestionHeaderControls({
  questionKey,
  correctOptionIndex,
  state,
  deadlineMs,
  onStart,
  onStop,
  onExpire,
  onExtend,
  onRestart,
  disabled,
  disabledTitle,
}: {
  questionKey: string
  correctOptionIndex?: number
  state: "idle" | "open" | "revealed"
  deadlineMs?: number | null
  onStart?: (opts?: { durationSec?: number; correctOptionIndex?: number }) => void
  onStop?: () => void
  onExpire?: () => void
  onExtend?: () => void
  onRestart?: () => void
  disabled?: boolean
  disabledTitle?: string
}) {
  const [durationSec, setDurationSec] = useState<number>(() => loadQuestionDurationPreference())
  const secondsLeft = useQuestionCountdown(deadlineMs)
  const latestOnExpire = useRef(onExpire)
  useEffect(() => {
    latestOnExpire.current = onExpire
  }, [onExpire])
  const firedForRef = useRef<string | null>(null)
  // Optimistic pending: Launch/End commit server-side before the snapshot
  // echoes back. Show immediate feedback + prevent double-taps. The pending
  // marker records the state at tap time and is considered live only while
  // the snapshot still shows that state — the idle->open / open->revealed
  // transition clears it during render (no cascading effect). Rejection and
  // a safety timeout clear it on failure paths (callers toast the error).
  const [pending, setPending] = useState<{
    kind: "start" | "stop"
    questionKey: string
    state: "idle" | "open" | "revealed"
  } | null>(null)
  const activePending =
    pending && pending.questionKey === questionKey && pending.state === state
      ? pending.kind
      : null

  useEffect(() => {
    firedForRef.current = null
  }, [questionKey, state])

  useEffect(() => {
    if (!pending) return
    const t = window.setTimeout(() => setPending(null), 8000)
    return () => window.clearTimeout(t)
  }, [pending])

  const track = (kind: "start" | "stop", fn: () => void | Promise<void>) => {
    if (activePending) return
    setPending({ kind, questionKey, state })
    try {
      const r = fn() as unknown
      if (r && typeof (r as Promise<void>).then === "function") {
        ;(r as Promise<void>).then(
          () => {},
          () => setPending(null),
        )
      }
    } catch {
      setPending(null)
    }
  }

  useEffect(() => {
    if (state !== "open") return
    if (secondsLeft == null) return
    if (secondsLeft > 0) return
    if (firedForRef.current === questionKey) return
    firedForRef.current = questionKey
    latestOnExpire.current?.()
  }, [secondsLeft, state, questionKey])

  const commitDuration = (next: number) => {
    const check = validateQuestionDuration(next)
    if (!check.ok) return
    setDurationSec(check.durationSec)
    saveQuestionDurationPreference(check.durationSec)
  }

  if (state === "idle") {
    if (!onStart) return null
    return (
      <span className="ml-1 inline-flex items-center gap-2">
        <label className="hidden items-center gap-1.5 text-xs text-white/60 xl:inline-flex">
          <Timer className="h-3.5 w-3.5" aria-hidden />
          <input
            type="range"
            min={MIN_QUESTION_DURATION_SEC}
            max={MAX_QUESTION_DURATION_SEC}
            step={1}
            value={durationSec}
            disabled={disabled}
            aria-label="Question duration in seconds"
            onChange={(e) => commitDuration(Number(e.target.value))}
            className="h-1 w-24 accent-primary"
          />
          <input
            type="number"
            min={MIN_QUESTION_DURATION_SEC}
            max={MAX_QUESTION_DURATION_SEC}
            step={1}
            value={durationSec}
            disabled={disabled}
            aria-label="Question duration seconds input"
            onChange={(e) => commitDuration(Number(e.target.value))}
            className="w-14 rounded-md border border-white/15 bg-white/10 px-1.5 py-0.5 text-xs text-white tabular-nums"
          />
          <span className="tabular-nums">{durationSec}s</span>
        </label>
        <Button
          type="button"
          variant="default"
          size="sm"
          className="ml-1 bg-white text-[#201a15] hover:bg-white/90 hover:text-[#201a15]"
          disabled={disabled || activePending !== null}
          aria-busy={activePending === "start" || undefined}
          title={disabled ? disabledTitle : undefined}
          onClick={() => track("start", () => onStart({ durationSec, correctOptionIndex }))}
        >
          {activePending === "start" ? (
            <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" />
          ) : (
            <Play className="mr-1.5 h-3.5 w-3.5" />
          )}
          {activePending === "start" ? "Launching…" : `Launch ${durationSec}s`}
        </Button>
      </span>
    )
  }

  if (state === "open") {
    if (!onStop && !onExtend && !onRestart) return null
    return (
      <>
        <span
          role="timer"
          aria-live="polite"
          aria-label={secondsLeft != null ? `${secondsLeft} seconds left` : "Question open"}
          className="ml-1 inline-flex items-center rounded-md border border-amber-400/40 px-2 py-1 text-xs font-semibold text-amber-300 tabular-nums"
        >
          <Timer className="mr-1 h-3.5 w-3.5" aria-hidden />
          {secondsLeft != null ? `${secondsLeft}s` : "Open"}
        </span>
        {onExtend ? (
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="ml-1 border-white/20 bg-transparent text-white hover:bg-white/10 hover:text-white"
            disabled={disabled || activePending !== null}
            title={disabled ? disabledTitle : "Add 10 seconds to this question"}
            onClick={() => void onExtend()}
          >
            <Plus className="mr-1 h-3.5 w-3.5" />
            +10s
          </Button>
        ) : null}
        {onStop ? (
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="ml-1 border-white/20 bg-transparent text-white hover:bg-white/10 hover:text-white"
            disabled={disabled || activePending !== null}
            aria-busy={activePending === "stop" || undefined}
            title={disabled ? disabledTitle : undefined}
            onClick={() => track("stop", () => onStop())}
          >
            {activePending === "stop" ? (
              <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" />
            ) : (
              <Square className="mr-1.5 h-3.5 w-3.5" />
            )}
            {activePending === "stop" ? "Ending…" : "End & Reveal"}
          </Button>
        ) : null}
        {onRestart ? (
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="ml-1 border-white/20 bg-transparent text-white hover:bg-white/10 hover:text-white"
            disabled={disabled || activePending !== null}
            title={disabled ? disabledTitle : "Restart this question (clears current answers)"}
            onClick={() => {
              if (
                window.confirm(
                  "Restart this question? Current answers will be cleared.",
                )
              ) {
                void onRestart()
              }
            }}
          >
            <RotateCcw className="mr-1 h-3.5 w-3.5" />
            Restart
          </Button>
        ) : null}
      </>
    )
  }

  return null
}

function PollHeaderControls({
  onClosePoll,
  disabled,
  disabledTitle,
}: {
  onClosePoll?: () => void
  disabled?: boolean
  disabledTitle?: string
}) {
  const [countdownEnd, setCountdownEnd] = useState<number | null>(null)
  const [timeLeft, setTimeLeft] = useState<number | null>(null)
  const latestOnClose = useRef(onClosePoll)
  useEffect(() => {
    latestOnClose.current = onClosePoll
  }, [onClosePoll])

  // NOTE: countdown state resets via `key={pollKey}` at the call site,
  // so no render-phase setState or reset effect is needed here.

  useEffect(() => {
    if (countdownEnd === null) return
    const interval = setInterval(() => {
      const remaining = Math.ceil((countdownEnd - Date.now()) / 1000)
      if (remaining <= 0) {
        setTimeLeft(0)
        setCountdownEnd(null)
        latestOnClose.current?.()
      } else {
        setTimeLeft(remaining)
      }
    }, 100)
    return () => clearInterval(interval)
  }, [countdownEnd])

  if (!onClosePoll) return null
  return (
    <>
      {countdownEnd ? (
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="ml-1 border-amber-400/40 bg-transparent text-amber-300 hover:bg-white/10 hover:text-amber-200"
          onClick={() => setCountdownEnd(null)}
        >
          {timeLeft}s
        </Button>
      ) : (
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="ml-1 border-white/20 bg-transparent text-white hover:bg-white/10 hover:text-white"
          disabled={disabled}
          title={disabled ? disabledTitle : undefined}
          onClick={() => {
            setCountdownEnd(Date.now() + HEADER_QUESTION_COUNTDOWN_SECONDS * 1000)
            setTimeLeft(HEADER_QUESTION_COUNTDOWN_SECONDS)
          }}
        >
          <Timer className="mr-1.5 h-3.5 w-3.5" />
          Countdown
        </Button>
      )}
      <Button
        type="button"
        variant="outline"
        size="sm"
        className="ml-1 border-white/20 bg-transparent text-white hover:bg-white/10 hover:text-white"
        disabled={disabled}
        title={disabled ? disabledTitle : undefined}
        onClick={() => void onClosePoll()}
      >
        <Square className="mr-1.5 h-3.5 w-3.5" />
        End Poll
      </Button>
    </>
  )
}

export function DeckRevealPresenter({
  deckTitle,
  slides,
  backHref,
  initialSlideIndex = 0,
  live,
  role = "full",
  externalSlideIndex = null,
  onSlideChange,
  notes = null,
  notesOpen = false,
  onToggleNotes,
  onClosePresenter,
  onExit,
  isExiting = false,
  closeSignal = 0,
}: DeckRevealPresenterProps) {
  const router = useRouter()
  const pathname = usePathname()

  const [view, setView] = useState<"slide" | "grid">("slide")
  const [activeIndex, setActiveIndex] = useState(initialSlideIndex)
  const [loadError, setLoadError] = useState<string | null>(null)
  // A2 v1: presenter points-board visibility is local UI state only
  // (no new Firestore fields). Audience has its own collapsible copy.
  const [showPointsBoard, setShowPointsBoard] = useState(false)
  const [lobbyBlockNotice, setLobbyBlockNotice] =
    useState<(LobbyBlockReason & { id: number }) | null>(null)

  const revealRef = useRef<HTMLDivElement>(null)
  const viewportRef = useRef<HTMLDivElement>(null)
  const deckApiRef = useRef<RevealApi | null>(null)
  const resizeObserverRef = useRef<ResizeObserver | null>(null)
  const initialIndexRef = useRef(initialSlideIndex)
  const onSlideChangedHandlerRef = useRef<() => void>(() => { })
  const liveSlideSyncRef = useRef<((index: number) => void) | undefined>(
    undefined,
  )
  const onSlideChangeRef = useRef<((index: number) => void) | undefined>(
    undefined,
  )

  const numSlides = slides.length

  // Phase 3: memoize visible-slide tallies instead of O(votes) per render.
  const liveBundle = live?.isActive ? live.liveSession : null
  const presenterPoll = slides[activeIndex]?.poll ?? null
  const presenterPollCounts = usePollTally(
    liveBundle?.pollVotes,
    presenterPoll?.pollKey ?? "",
    presenterPoll?.options.length ?? 0,
  )
  const presenterQuestion = slides[activeIndex]?.question ?? null
  const presenterQuestionCountsRaw = useQuestionTally(
    liveBundle?.questionSubmissions,
    presenterQuestion?.questionKey ?? "",
    presenterQuestion?.options.length ?? 0,
  )
  const presenterSubmissions = liveBundle?.questionSubmissions
  const presenterQuestionKey = presenterQuestion?.questionKey ?? ""
  const presenterQuestionAnswered = useMemo(
    () =>
      presenterSubmissions && presenterQuestionKey
        ? countQuestionAnswers(presenterSubmissions, presenterQuestionKey)
        : 0,
    [presenterSubmissions, presenterQuestionKey],
  )

  useEffect(() => {
    liveSlideSyncRef.current =
      live?.isActive && live.onSlideIndexSync ? live.onSlideIndexSync : undefined
  }, [live?.isActive, live?.onSlideIndexSync])

  useEffect(() => {
    onSlideChangeRef.current = onSlideChange
  }, [onSlideChange])

  const replaceSlideQuery = useCallback(
    (index: number) => {
      const next =
        typeof window !== "undefined"
          ? new URLSearchParams(window.location.search)
          : new URLSearchParams()
      next.set("slide", String(index + 1))
      router.replace(`${pathname}?${next.toString()}`, { scroll: false })
    },
    [pathname, router],
  )

  const onSlideChanged = useCallback(() => {
    const deck = deckApiRef.current
    const h = deck?.getIndices?.().h
    if (typeof h !== "number" || Number.isNaN(h)) return
    setActiveIndex(h)
    replaceSlideQuery(h)
    liveSlideSyncRef.current?.(h)
    onSlideChangeRef.current?.(h)

    if (live?.isActive && live.liveSession && live.onSetLobbyVisible) {
      const slideTitle = slides[h]?.title?.trim()?.toLowerCase() || ""
      if (slideTitle === "battle royale") {
        live.onSetLobbyVisible(true)
        // Ensure game phase is set to lobby so we can do team formation again if needed, or just let them go to store.
        if (live.liveSession.session?.gamePhase === "playing" || !live.liveSession.session?.gamePhase) {
          // It's probably better to add a formal mutation for this, but for now we rely on the host's Lobby controls.
        }
      }
    }
  }, [replaceSlideQuery, slides, live])

  useEffect(() => {
    onSlideChangedHandlerRef.current = onSlideChanged
  }, [onSlideChanged])

  const requestRevealLayout = useCallback(() => {
    deckApiRef.current?.layout()
  }, [])

  useRevealAutoLayout({
    enabled: numSlides > 0 && view === "slide",
    contentRef: revealRef,
    viewportRef,
    onLayout: requestRevealLayout,
  })

  useImportedSlidePrefetch(slides, activeIndex, view === "slide")

  useEffect(() => {
    if (!revealRef.current || numSlides < 1) return

    // Phase 3: lazy-load Reveal into its own chunk.
    const el = revealRef.current
    const wrapped = () => onSlideChangedHandlerRef.current()

    let cancelled = false
    let deck: RevealApi | null = null
    void (async () => {
      try {
        const { default: Reveal } = await import("reveal.js")
        if (cancelled || !revealRef.current) return
        deck = new Reveal(el, {
          embedded: true,
          hash: false,
          controls: false,
          progress: false,
          slideNumber: false,
          transition: "slide",
          backgroundTransition: "fade",
          width: 960,
          height: 700,
          margin: 0.04,
        })
        await deck.initialize()
        if (cancelled || !deck) return
        const start = Math.min(
          initialIndexRef.current,
          Math.max(0, numSlides - 1),
        )
        deck.slide(start, 0)
        deckApiRef.current = deck
        setActiveIndex(deck.getIndices().h)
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
        el.addEventListener("slidechanged", wrapped)
      } catch {
        if (!cancelled) setLoadError("Could not start presentation.")
      }
    })()

    return () => {
      cancelled = true
      resizeObserverRef.current?.disconnect()
      resizeObserverRef.current = null
      el.removeEventListener("slidechanged", wrapped)
      try {
        deck?.destroy()
      } catch {
        // Best-effort teardown during unmount.
      }
      deckApiRef.current = null
    }
  }, [numSlides])

  useEffect(() => {
    if (view === "slide") {
      deckApiRef.current?.layout()
    }
  }, [view])

  const goPrev = useCallback(() => {
    deckApiRef.current?.prev()
  }, [])

  const goNext = useCallback(() => {
    deckApiRef.current?.next()
  }, [])

  const toggleGrid = useCallback(() => {
    setView((v) => (v === "slide" ? "grid" : "slide"))
  }, [])

  const handleExit = useCallback(() => {
    if (onExit) {
      onExit()
      return
    }
    if (onClosePresenter) {
      onClosePresenter()
      return
    }
    // No cascade handler (e.g. standalone full view): try popup close,
    // fallback to deck page navigation.
    try {
      window.close()
    } catch {
      // Popup may block window.close() — fall through to navigate.
    }
    window.setTimeout(() => {
      try {
        if (!window.closed) router.replace(backHref)
      } catch {
        // Navigation unavailable — nothing else to try.
      }
    }, 150)
  }, [onExit, onClosePresenter, router, backHref])

  // Remote exit cascade: the other window exited, so self-close. window.close()
  // succeeds for the script-opened presenter popup; the audience tab (original
  // tab, not script-opened) is blocked, so fall back to deck-page navigation.
  const seenCloseSignalRef = useRef(0)
  useEffect(() => {
    if (!closeSignal || closeSignal <= 0) return
    if (seenCloseSignalRef.current === closeSignal) return
    seenCloseSignalRef.current = closeSignal
    try {
      window.close()
    } catch {
      // Blocked — fall through to navigate fallback below.
    }
    const t = window.setTimeout(() => {
      try {
        if (!window.closed) router.replace(backHref)
      } catch {
        // Navigation unavailable — nothing else to try.
      }
    }, 150)
    return () => window.clearTimeout(t)
  }, [closeSignal, router, backHref])

  const goToSlide = useCallback(
    (i: number) => {
      const max = Math.max(0, numSlides - 1)
      const clamped = Math.min(Math.max(0, i), max)
      setActiveIndex(clamped)
      deckApiRef.current?.slide(clamped, 0)
      replaceSlideQuery(clamped)
      liveSlideSyncRef.current?.(clamped)
      onSlideChangeRef.current?.(clamped)
    },
    [numSlides, replaceSlideQuery],
  )

  const onGridPickSlide = useCallback(
    (i: number) => {
      goToSlide(i)
      setView("slide")
    },
    [goToSlide],
  )

  useEffect(() => {
    if (role !== "audience") return
    if (externalSlideIndex == null) return
    if (externalSlideIndex === activeIndex) return
    if (!Number.isInteger(externalSlideIndex)) return
    if (externalSlideIndex < 0 || externalSlideIndex >= numSlides) return
    // eslint-disable-next-line react-hooks/set-state-in-effect -- sync external BroadcastChannel slide index into Reveal + state
    goToSlide(externalSlideIndex)
  }, [role, externalSlideIndex, activeIndex, numSlides, goToSlide])

  useEffect(() => {
    if (role === "audience") return
    if (!onToggleNotes) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "n" && e.key !== "N") return
      if (e.metaKey || e.ctrlKey || e.altKey) return
      const target = e.target as HTMLElement | null
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return
      }
      e.preventDefault()
      onToggleNotes()
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [role, onToggleNotes])

  const activeSlideForHeader = view === "slide" ? slides[activeIndex] : undefined
  // Derive from the live active slide so notes stay in sync on navigation
  // (independent of grid view, which nulls activeSlideForHeader).
  // The explicit `notes` prop (presenter branch) acts as an override/fallback.
  const effectiveNotes = slides[activeIndex]?.notes ?? notes ?? null
  const activeQuestionForHeader = activeSlideForHeader?.question
  const activePollForHeader = activeSlideForHeader?.poll
  const headerQuestionState =
    activeQuestionForHeader && live?.isActive && live.liveSession
      ? questionStatus(
          live.liveSession.questionStates,
          activeQuestionForHeader.questionKey,
        )
      : null
  const headerPollClosed =
    activePollForHeader && live?.isActive && live.liveSession
      ? isPollClosed(
          live.liveSession.session?.closedPollKeys,
          activePollForHeader.pollKey,
        )
      : null
  const isLobbyOverlayVisible = Boolean(
    live?.isActive && live.liveSession?.session?.isLobbyVisible,
  )
  const isBattleTargetSelection =
    live?.isActive &&
    live.liveSession?.session?.gamePhase === "battle_royale" &&
    (live.liveSession.session?.battlePhase ?? "target_selection") ===
      "target_selection" &&
    Boolean(activeQuestionForHeader)
  const headerControlsDisabled = isLobbyOverlayVisible
  const headerControlsDisabledTitle = isLobbyOverlayVisible
    ? "Close the lobby to control questions"
    : undefined
  // A1: unified presenter HUD — always derive the open question key,
  // deadline, and answered count from live state so the header shows them
  // even when viewing a different slide than the open question.
  const {
    headerOpenQuestionKey,
    headerOpenDeadlineMs,
    headerOpenState,
    headerOpenAnsweredCount,
  } = usePresenterOpenQuestion({
    questionStates: liveBundle?.questionStates,
    questionSubmissions: liveBundle?.questionSubmissions,
    activeQuestionKey: activeQuestionForHeader?.questionKey ?? null,
    activeQuestionState: headerQuestionState,
  })
  const lobbyPlayers = live?.liveSession?.players ?? []
  const lobbyFormationState =
    live?.liveSession?.session?.teamFormationState ?? "idle"
  const lobbyGamePhase = live?.liveSession?.session?.gamePhase ?? "lobby"
  const lobbyAssignedCount = lobbyPlayers.filter((p) => Boolean(p.teamId)).length
  const lobbyBlockReason = getLobbyBlockReason({
    isLobbyVisible: isLobbyOverlayVisible,
    gamePhase: lobbyGamePhase,
    formationState: lobbyFormationState,
    playerCount: lobbyPlayers.length,
    assignedCount: lobbyAssignedCount,
    joinCode: live?.joinCode ?? null,
  })

  const showLobbyBlockFeedback = useCallback(() => {
    if (!lobbyBlockReason) return
    setLobbyBlockNotice({ ...lobbyBlockReason, id: Date.now() })
  }, [lobbyBlockReason])

  const handleLobbyPrev = useCallback(() => {
    if (isLobbyOverlayVisible && lobbyBlockReason) {
      // Blocked lobby: Back pops out of the Lobby and goes to the previous slide.
      void live?.onSetLobbyVisible?.(false)
      setLobbyBlockNotice(null)
      goPrev()
      return
    }
    goPrev()
  }, [isLobbyOverlayVisible, lobbyBlockReason, live, goPrev])

  const handleLobbyNext = useCallback(() => {
    if (isLobbyOverlayVisible && lobbyBlockReason) {
      // Blocked lobby: stay put and explain why we can't proceed.
      showLobbyBlockFeedback()
      return
    }
    goNext()
  }, [isLobbyOverlayVisible, lobbyBlockReason, showLobbyBlockFeedback, goNext])

  const visibleLobbyBlockNotice =
    lobbyBlockReason &&
    lobbyBlockNotice &&
    lobbyBlockNotice.kind === lobbyBlockReason.kind
      ? lobbyBlockNotice
      : null

  useEffect(() => {
    if (!lobbyBlockNotice) return
    const t = window.setTimeout(() => setLobbyBlockNotice(null), 5000)
    return () => window.clearTimeout(t)
  }, [lobbyBlockNotice])

  useEffect(() => {
    if (!isLobbyOverlayVisible || !lobbyBlockReason) return
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault()
        e.stopPropagation()
        handleLobbyPrev()
      } else if (e.key === "ArrowRight") {
        e.preventDefault()
        e.stopPropagation()
        handleLobbyNext()
      }
    }
    window.addEventListener("keydown", onKeyDown, true)
    return () => window.removeEventListener("keydown", onKeyDown, true)
  }, [isLobbyOverlayVisible, lobbyBlockReason, handleLobbyPrev, handleLobbyNext])

  if (numSlides < 1) {
    return (
      <div className="flex min-h-svh flex-col items-center justify-center gap-4 bg-background p-6 text-center">
        <p className="text-sm text-muted-foreground">
          This deck has no slides yet. Add slides from the deck page.
        </p>
        <Link
          href={backHref}
          className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
        >
          Back
        </Link>
      </div>
    )
  }

  return (
    <div className="flex min-h-svh flex-col bg-background">
      <header className="flex shrink-0 items-center justify-between gap-3 border-b border-white/10 bg-[oklch(0.209_0.016_46.7)] px-4 py-3 text-[oklch(0.978_0.005_90)]">
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium">{deckTitle}</p>
          <p className="text-xs text-white/60 tabular-nums">
            Slide {activeIndex + 1} / {numSlides}
          </p>
        </div>
        <div className="flex items-center gap-1">
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label="Previous slide"
            className="text-white/80 hover:bg-white/10 hover:text-white"
            title={
              isLobbyOverlayVisible && lobbyBlockReason
                ? "Back: exit lobby"
                : undefined
            }
            disabled={
              view === "grid" ||
              (activeIndex <= 0 && !lobbyBlockReason)
            }
            onClick={handleLobbyPrev}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label="Next slide"
            className="text-white/80 hover:bg-white/10 hover:text-white"
            title={
              isLobbyOverlayVisible && lobbyBlockReason
                ? lobbyBlockReason.message
                : undefined
            }
            disabled={
              view === "grid" ||
              (activeIndex >= numSlides - 1 && !lobbyBlockReason)
            }
            onClick={handleLobbyNext}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label={view === "grid" ? "Slide view" : "Grid view"}
            aria-pressed={view === "grid"}
            className="text-white/80 hover:bg-white/10 hover:text-white aria-pressed:bg-white/15 aria-pressed:text-white"
            onClick={toggleGrid}
          >
            <LayoutGrid className="h-4 w-4" />
          </Button>
          {role !== "audience" && onToggleNotes ? (
            <Button
              type="button"
              variant={notesOpen ? "secondary" : "ghost"}
              size="sm"
              className={
                notesOpen
                  ? "ml-1 border-white/10 bg-white/15 text-white hover:bg-white/20 hover:text-white"
                  : "ml-1 text-white/80 hover:bg-white/10 hover:text-white"
              }
              aria-label={notesOpen ? "Hide notes" : "Show notes"}
              aria-pressed={notesOpen}
              title="Toggle speaker notes (N)"
              onClick={onToggleNotes}
            >
              <NotebookPen className="h-4 w-4" />
              <span className="ml-1.5 hidden sm:inline">Notes</span>
            </Button>
          ) : null}
          {live && role !== "audience" ? (
            <>
              {!live.isActive ? (
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  className="ml-1 border border-white/10 bg-white/10 text-white hover:bg-white/15 hover:text-white"
                  disabled={live.isStartingLive}
                  aria-busy={live.isStartingLive || undefined}
                  onClick={() => void live.onGoLive(activeIndex)}
                >
                  {live.isStartingLive ? (
                    <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <Radio className="mr-1.5 h-3.5 w-3.5" />
                  )}
                  {live.isStartingLive ? "Starting…" : "Go Live"}
                </Button>
              ) : (
                <>
                  {live.liveSession?.session?.gamePhase === "lobby" && (
                    <span
                      className="max-w-36 truncate rounded-md border border-white/15 bg-white/10 px-2 py-1 font-mono text-xs text-white/80 tabular-nums sm:max-w-40"
                      title="Share this code with viewers"
                    >
                      {live.joinCode ?? "—"}
                    </span>
                  )}
                  {activeQuestionForHeader && headerQuestionState && !isBattleTargetSelection ? (
                    <QuestionHeaderControls
                      questionKey={activeQuestionForHeader.questionKey}
                      correctOptionIndex={activeQuestionForHeader.correctOptionIndex}
                      state={headerQuestionState}
                      deadlineMs={
                        findQuestionState(
                          live.liveSession?.questionStates,
                          activeQuestionForHeader.questionKey,
                        )?.deadlineMs ?? null
                      }
                      onStart={
                        live.onStartQuestion
                          ? (opts) =>
                              void live.onStartQuestion?.(
                                activeQuestionForHeader.questionKey,
                                {
                                  durationSec: opts?.durationSec,
                                  correctOptionIndex:
                                    activeQuestionForHeader.correctOptionIndex,
                                },
                              )
                          : undefined
                      }
                      onStop={
                        live.onStopQuestion
                          ? () =>
                              void live.onStopQuestion?.(
                                activeQuestionForHeader.questionKey,
                                activeQuestionForHeader.correctOptionIndex,
                              )
                          : undefined
                      }
                      onExpire={
                        live.onExpireQuestion ?? live.onStopQuestion
                          ? () =>
                              void (live.onExpireQuestion ?? live.onStopQuestion)?.(
                                activeQuestionForHeader.questionKey,
                                activeQuestionForHeader.correctOptionIndex,
                              )
                          : undefined
                      }
                      onExtend={
                        live.onExtendQuestion
                          ? () =>
                              void live.onExtendQuestion?.(
                                activeQuestionForHeader.questionKey,
                                10,
                              )
                          : undefined
                      }
                      onRestart={
                        live.onRestartQuestion
                          ? () =>
                              void live.onRestartQuestion?.(
                                activeQuestionForHeader.questionKey,
                              )
                          : undefined
                      }
                      disabled={headerControlsDisabled}
                      disabledTitle={headerControlsDisabledTitle}
                    />
                  ) : null}
                  {activePollForHeader && headerPollClosed === false ? (
                    <PollHeaderControls
                      key={activePollForHeader.pollKey}
                      onClosePoll={
                        live.onClosePoll
                          ? () =>
                              void live.onClosePoll?.(
                                activePollForHeader.pollKey,
                              )
                          : undefined
                      }
                      disabled={headerControlsDisabled}
                      disabledTitle={headerControlsDisabledTitle}
                    />
                  ) : null}
                  {headerOpenQuestionKey ? (
                    <span className="ml-1 hidden items-center gap-1.5 md:inline-flex">
                      <span
                        className="max-w-40 truncate rounded-md border border-white/15 bg-white/10 px-2 py-1 font-mono text-xs text-white/80 tabular-nums"
                        title={`${headerOpenState === "revealed" ? "Revealed" : "Open"} question: ${headerOpenQuestionKey}`}
                      >
                        Q: {headerOpenQuestionKey}
                      </span>
                      {headerOpenAnsweredCount != null ? (
                        <span
                          className="rounded-md border border-white/15 bg-white/10 px-2 py-1 text-xs font-semibold text-white/80 tabular-nums"
                          title="Answers received for the open question"
                        >
                          {headerOpenAnsweredCount} answered
                        </span>
                      ) : null}
                      {headerOpenDeadlineMs != null && headerOpenState === "open" ? (
                        <PresenterHeaderCountdown deadlineMs={headerOpenDeadlineMs} />
                      ) : null}
                      {headerOpenQuestionKey && headerOpenState === "open" ? (
                        <>
                          {live.onExtendQuestion ? (
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              className="ml-1 border-white/20 bg-transparent text-white hover:bg-white/10 hover:text-white"
                              title="Add 10 seconds to the open question"
                              onClick={() =>
                                void live.onExtendQuestion?.(
                                  headerOpenQuestionKey,
                                  10,
                                )
                              }
                            >
                              <Plus className="mr-1 h-3.5 w-3.5" />
                              +10s
                            </Button>
                          ) : null}
                          {live.onRestartQuestion ? (
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              className="ml-1 border-white/20 bg-transparent text-white hover:bg-white/10 hover:text-white"
                              title="Restart the open question (clears current answers)"
                              onClick={() => {
                                if (
                                  window.confirm(
                                    "Restart this question? Current answers will be cleared.",
                                  )
                                ) {
                                  void live.onRestartQuestion?.(
                                    headerOpenQuestionKey,
                                  )
                                }
                              }}
                            >
                              <RotateCcw className="mr-1 h-3.5 w-3.5" />
                              Restart
                            </Button>
                          ) : null}
                        </>
                      ) : null}
                    </span>
                  ) : null}
                  <Button
                    type="button"
                    variant={live.liveSession?.session?.isLobbyVisible ? "default" : "secondary"}
                    size="sm"
                    className={
                      live.liveSession?.session?.isLobbyVisible
                        ? "ml-1 bg-white text-[#201a15] hover:bg-white/90 hover:text-[#201a15]"
                        : "ml-1 border border-white/10 bg-white/10 text-white hover:bg-white/15 hover:text-white"
                    }
                    onClick={() => void live.onSetLobbyVisible?.(!live.liveSession?.session?.isLobbyVisible)}
                  >
                    <Users className="mr-1.5 h-3.5 w-3.5" />
                    Lobby
                  </Button>
                  <Button
                    type="button"
                    variant={showPointsBoard ? "default" : "outline"}
                    size="sm"
                    aria-pressed={showPointsBoard}
                    title="Toggle the team-points leaderboard on this board (local only, v1)"
                    className={
                      showPointsBoard
                        ? "ml-1 bg-white text-[#201a15] hover:bg-white/90 hover:text-[#201a15]"
                        : "ml-1 border-white/20 bg-transparent text-white hover:bg-white/10 hover:text-white"
                    }
                    onClick={() => setShowPointsBoard((v) => !v)}
                  >
                    <Trophy className="mr-1.5 h-3.5 w-3.5" />
                    Points
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="ml-1 border-white/20 bg-transparent text-white hover:bg-white/10 hover:text-white"
                    onClick={() => void live.onEndLive()}
                  >
                    End Live
                  </Button>
                </>
              )}
            </>
          ) : null}
          {role === "presenter" ? (
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="ml-2 border-white/20 bg-transparent text-white hover:bg-white/10 hover:text-white"
              aria-label="Exit presenter view"
              title={
                live?.isActive
                  ? "End the live session and close both windows"
                  : "Close both windows"
              }
              disabled={isExiting}
              onClick={handleExit}
            >
              <Minimize2 className="mr-1.5 h-3.5 w-3.5" />
              {isExiting ? "Exiting…" : "Exit"}
            </Button>
          ) : (
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="ml-2 border-white/20 bg-transparent text-white hover:bg-white/10 hover:text-white"
              aria-label={
                role === "audience"
                  ? "Exit audience display"
                  : "Exit presentation"
              }
              title={
                live?.isActive
                  ? "End the live session and close both windows"
                  : "Close both windows"
              }
              disabled={isExiting}
              onClick={handleExit}
            >
              <Minimize2 className="mr-1.5 h-3.5 w-3.5" />
              {isExiting ? "Exiting…" : "Exit"}
            </Button>
          )}
        </div>
      </header>

      <div className="relative min-h-0 flex-1">
        {loadError ? (
          <p className="p-6 text-center text-sm text-destructive">{loadError}</p>
        ) : (
          <>
            <div
              className={cn(
                "absolute inset-0 z-0 flex flex-col",
                view !== "slide" &&
                "pointer-events-none invisible opacity-0",
              )}
              aria-hidden={view !== "slide"}
            >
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
                            activeIndex={activeIndex}
                          />
                        </section>
                      )
                    })}
                  </div>
                </div>
              </div>
            </div>

            {view === "slide" && slides[activeIndex]?.interactiveError ? (
              <div
                className="absolute inset-0 z-10 flex flex-col bg-background"
                role="presentation"
              >
                <div className="flex min-h-0 flex-1 flex-col overflow-auto px-6 py-8 md:px-10">
                  <div className="mx-auto flex w-full max-w-lg flex-1 flex-col justify-center">
                    <InteractiveErrorCard
                      layout="overlay"
                      title={slides[activeIndex].title}
                      message={slides[activeIndex].interactiveError!.message}
                    />
                  </div>
                </div>
              </div>
            ) : null}

            {view === "slide" && slides[activeIndex]?.poll ? (
              <div
                className="absolute inset-0 z-10 flex flex-col bg-background"
                role="presentation"
              >
                <div className="flex min-h-0 flex-1 flex-col overflow-auto px-6 py-10 md:px-12 md:py-14">
                  <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center">
                    {live?.isActive && live.liveSession ? (
                      <PollSlideCard
                        layout="overlay"
                        block={slides[activeIndex].poll!}
                        variant="presenter"
                        counts={
                          slides[activeIndex].poll?.pollKey ===
                          presenterPoll?.pollKey
                            ? presenterPollCounts
                            : Array.from(
                                {
                                  length:
                                    slides[activeIndex].poll!.options.length,
                                },
                                () => 0,
                              )
                        }
                        myVote={null}
                        name={`present-poll-${activeIndex}`}
                        pollClosed={isPollClosed(
                          live.liveSession.session?.closedPollKeys,
                          slides[activeIndex].poll!.pollKey,
                        )}
                        onClosePoll={
                          live.onClosePoll
                            ? () => {
                              const close = live.onClosePoll
                              if (close) {
                                close(slides[activeIndex].poll!.pollKey)
                              }
                            }
                            : undefined
                        }
                      />
                    ) : (
                      <PollSlideCard
                        layout="overlay"
                        block={slides[activeIndex].poll!}
                        variant="preview"
                        counts={Array.from(
                          {
                            length: slides[activeIndex].poll!.options.length,
                          },
                          () => 0,
                        )}
                        myVote={null}
                        name={`present-poll-${activeIndex}`}
                      />
                    )}
                  </div>
                </div>
              </div>
            ) : null}

            {view === "slide" && slides[activeIndex]?.question ? (
              <div
                className="absolute inset-0 z-10 flex flex-col bg-background"
                role="presentation"
              >
                <div className="flex min-h-0 flex-1 flex-col overflow-auto px-6 py-10 md:px-12 md:py-14">
                  <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center">
                    {live?.isActive && live.liveSession ? (
                      (() => {
                        const question = slides[activeIndex].question!
                        const bundle = live.liveSession
                        const state = questionStatus(
                          bundle.questionStates,
                          question.questionKey,
                        )
                        const resultsVisible = state === "revealed"
                        // Memoized for the visible slide (same key as presenterQuestion here).
                        const counts = resultsVisible
                          ? presenterQuestionCountsRaw
                          : Array.from(
                              { length: question.options.length },
                              () => 0,
                            )

                        const isBattleRoyale =
                          bundle.session?.gamePhase === "battle_royale"
                        let activeBattlePhase:
                          | "target_selection"
                          | "question_active"
                          | "results"
                          | "battle_log"
                          | "podium"
                          | undefined
                        if (isBattleRoyale) {
                          const battlePhase =
                            bundle.session?.battlePhase ?? "target_selection"
                          activeBattlePhase = battlePhase
                          if (battlePhase === "target_selection") {
                            return (
                              <BattleRoyaleArena
                                teams={bundle.teams}
                                teamPrep={bundle.teamPrep}
                                powerupSelections={bundle.powerupSelections}
                                battleReady={!bundle.loading}
                                onStartQuestion={
                                  live.onStartQuestion
                                    ? () =>
                                        void live.onStartQuestion?.(
                                          question.questionKey,
                                          {
                                            durationSec: loadQuestionDurationPreference(),
                                            correctOptionIndex: question.correctOptionIndex,
                                          },
                                        )
                                    : () => {}
                                }
                                onAssignRandomTargets={
                                  live.onAssignRandomBattleTargets
                                    ? () => void live.onAssignRandomBattleTargets?.()
                                    : undefined
                                }
                              />
                            )
                          }

                          if (battlePhase === "battle_log") {
                            // battlePhase is global and can lag a plain slide
                            // advance — only pin the slide that produced the log.
                            if (
                              bundle.session?.battleQuestionKey &&
                              bundle.session.battleQuestionKey ===
                                question.questionKey
                            ) {
                              const roundEntries = latestRoundEntries(
                                bundle.roundSummaries,
                                bundle.session?.battleQuestionKey,
                              )
                              const teamNameById = Object.fromEntries(
                                bundle.teams.map((t) => [t.teamId, t.name]),
                              )
                              const effectLines = buildBattleEffectLines({
                                entries: roundEntries,
                                selections: bundle.powerupSelections,
                                teamNameById,
                              })
                              const handleBattleLogNext = () => {
                                const lastBattle =
                                  findLastBattleQuestionSlideIndex(slides)
                                if (
                                  live.onShowPodium &&
                                  lastBattle !== null &&
                                  activeIndex === lastBattle
                                ) {
                                  void live.onShowPodium()
                                } else {
                                  void live.onResetBattleRound?.()
                                  // eslint-disable-next-line react-hooks/refs -- presenter navigation runs on click, not render
                                  goNext()
                                }
                              }
                              return (
                                <div className="relative h-full min-h-0">
                                  {/* Floating above the absolute BattleLog overlay (z-50). */}
                                  <div className="pointer-events-none absolute top-0 right-0 left-0 z-[60] flex justify-center px-4 pt-2">
                                    <div className="pointer-events-auto rounded-full border border-border bg-background/95 shadow-lg">
                                      <BattleAutoAdvanceHost
                                        phaseKey={`battle_log:${question.questionKey}`}
                                        label="Advancing from battle log"
                                        onAdvance={handleBattleLogNext}
                                        onBack={
                                          live.onGoBackBattlePhase
                                            ? () => void live.onGoBackBattlePhase?.()
                                            : undefined
                                        }
                                      />
                                    </div>
                                  </div>
                                  <BattleLog
                                    teams={bundle.teams}
                                    entries={roundEntries}
                                    variant="presenter"
                                    effectLines={effectLines}
                                    onNextQuestion={
                                      live.onResetBattleRound
                                        ? handleBattleLogNext
                                        : undefined
                                    }
                                  />
                                </div>
                              )
                            }
                          }

                          if (battlePhase === "podium") {
                            const podiumEntries = latestRoundEntries(
                              bundle.roundSummaries,
                              bundle.session?.battleQuestionKey,
                            )
                            const hpDeltaMap = computeHpDeltas(podiumEntries)
                            const hpDeltas = Object.fromEntries(
                              Object.entries(hpDeltaMap).map(([k, v]) => [k, v.delta]),
                            )
                            const mvp = computeBattleMvp(podiumEntries)
                            return (
                              <BattlePodium
                                teams={bundle.teams}
                                variant="presenter"
                                hpDeltas={hpDeltas}
                                mvp={mvp}
                                onContinue={
                                  live.onLeaveBattleRoyaleAfterPodium
                                    ? () => {
                                        void live.onLeaveBattleRoyaleAfterPodium?.()
                                        goNext()
                                      }
                                    : undefined
                                }
                                onBack={
                                  live.onGoBackBattlePhase
                                    ? () => void live.onGoBackBattlePhase?.()
                                    : undefined
                                }
                              />
                            )
                          }
                        }

                        const showBattleLogAdvance =
                          isBattleRoyale &&
                          resultsVisible &&
                          activeBattlePhase === "results" &&
                          live.onShowBattleLog
                        return (
                          <div className="flex w-full flex-col">
                            {showBattleLogAdvance ? (
                              <BattleAutoAdvanceHost
                                phaseKey={`results:${question.questionKey}`}
                                label="Showing battle log"
                                onAdvance={() => void live.onShowBattleLog?.()}
                              />
                            ) : null}
                            <QuestionSlideCard
                              layout="overlay"
                              block={question}
                              variant="presenter"
                              state={state}
                              resultsVisible={resultsVisible}
                              counts={counts}
                              answeredCount={presenterQuestionAnswered}
                              myAnswer={null}
                            onStart={
                              live.onStartQuestion
                                ? () =>
                                    void live.onStartQuestion?.(
                                      question.questionKey,
                                      {
                                        durationSec: loadQuestionDurationPreference(),
                                        correctOptionIndex: question.correctOptionIndex,
                                      },
                                    )
                                : undefined
                            }
                            onStop={
                              live.onStopQuestion
                                ? () =>
                                    void live.onStopQuestion?.(
                                      question.questionKey,
                                      question.correctOptionIndex,
                                    )
                                : undefined
                            }
                            onPresenterNextQuestion={
                              isBattleRoyale &&
                              resultsVisible &&
                              activeBattlePhase === "results" &&
                              live.onShowBattleLog
                                ? () => void live.onShowBattleLog?.()
                                : undefined
                            }
                            presenterNextQuestionLabel={
                              isBattleRoyale ? "Show Battle Log" : "Next question"
                            }
                            />
                            {!resultsVisible && state === "open" ? (
                              <QuestionParticipationPanel
                                teams={bundle.teams}
                                players={bundle.players}
                                submissions={bundle.questionSubmissions}
                                questionKey={question.questionKey}
                                className="mt-4"
                              />
                            ) : null}
                          </div>
                        )
                      })()
                    ) : (
                      <QuestionSlideCard
                        layout="overlay"
                        block={slides[activeIndex].question!}
                        variant="preview"
                        state="idle"
                        counts={Array.from(
                          {
                            length: slides[activeIndex].question!.options.length,
                          },
                          () => 0,
                        )}
                        answeredCount={0}
                        myAnswer={null}
                      />
                    )}
                  </div>
                </div>
              </div>
            ) : null}

            {live?.isActive && live.liveSession?.session?.isLobbyVisible ? (
              <div className="absolute inset-0 z-50 flex flex-col bg-background">
                <div className="flex min-h-0 flex-1 flex-col items-center justify-start overflow-auto p-6 pt-12 md:p-12 md:pt-20">
                  {visibleLobbyBlockNotice ? (
                    <div
                      key={visibleLobbyBlockNotice.id}
                      role="alert"
                      aria-live="polite"
                      className="lobby-block-shake mb-6 w-full max-w-4xl rounded-xl border border-destructive/40 bg-destructive/10 px-4 py-3 text-center shadow-sm"
                    >
                      <p className="text-sm font-semibold text-destructive">
                        {visibleLobbyBlockNotice.message}
                      </p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        Press Back (←) to exit the lobby, or fix the above to
                        continue.
                      </p>
                    </div>
                  ) : null}
                  {(() => {
                    const gamePhase = live.liveSession?.session?.gamePhase ?? "lobby"
                    const formationState = live.liveSession?.session?.teamFormationState ?? "idle"
                    
                    if (gamePhase !== "lobby" || formationState !== "idle") return null

                    return (
                      <div className="mb-8 text-center shrink-0">
                        <p className="mb-2 text-2xl font-medium tracking-tight text-muted-foreground sm:text-3xl">Go to <span className="text-foreground">play.joshing.us</span> and enter code</p>
                        <h1 className="text-8xl font-black tracking-tighter text-primary sm:text-[10rem] leading-none">{live.joinCode || "—"}</h1>
                      </div>
                    )
                  })()}

                  {(() => {
                    const players = live.liveSession?.players ?? []

                    const formationState = live.liveSession?.session?.teamFormationState ?? "idle"
                    const gamePhase = live.liveSession?.session?.gamePhase ?? "lobby"
                    
                    if (gamePhase === "store") {
                    const teams = [...(live.liveSession?.teams ?? [])].sort((a, b) =>
                      a.teamId.localeCompare(b.teamId),
                    )
                    const unassignedPlayers = players.filter((p) => !p.teamId)
                    const assignedCount = players.length - unassignedPlayers.length

                        return (
                           <div className="w-full max-w-6xl animate-in fade-in zoom-in-95 duration-500">
                              <div className="mb-8 flex flex-col items-center gap-4 text-center">
                                 <h2 className="text-4xl font-black uppercase tracking-widest text-transparent bg-clip-text bg-linear-to-r from-amber-400 to-orange-600">Powerup Store</h2>
                                 <p className="text-xl font-medium text-muted-foreground">Team Leaders are purchasing supplies for their teams...</p>
                                 <p className="text-sm font-medium text-muted-foreground">
                                   Spend banked points, HP reset to {DEFAULT_TEAM_HP}.
                                 </p>
                              </div>
                              <div className="mx-auto mb-6 w-full max-w-md">
                                <TeamLeaderboard
                                  teams={live.liveSession?.teams ?? []}
                                  players={players}
                                  variant="presenter"
                                />
                              </div>

                              <div className="mb-6 rounded-xl border border-amber-500/30 bg-amber-500/5 p-5 shadow-inner">
                                <div className="mb-4 flex items-center justify-between">
                                  <div className="flex items-center gap-3">
                                    <h3 className="text-lg font-semibold text-amber-500">Roster</h3>
                                    <span className="font-mono text-base font-bold text-amber-500 tabular-nums">
                                      {assignedCount}/{players.length} assigned
                                      {unassignedPlayers.length > 0 ? ` · ${unassignedPlayers.length} unassigned` : ""}
                                    </span>
                                  </div>
                                  {unassignedPlayers.length > 0 && (
                                    <Button
                                      variant="outline"
                                      size="sm"
                                      onClick={() => void live.onAutoAssignTeams?.()}
                                      className="border-amber-500/50 text-amber-500 hover:bg-amber-500/10 hover:text-amber-400"
                                    >
                                      Balance Teams
                                    </Button>
                                  )}
                                </div>
                                {unassignedPlayers.length === 0 ? (
                                  <p className="w-full rounded-lg border border-dashed border-emerald-500/30 bg-emerald-500/10 py-3 text-center text-sm font-medium text-emerald-500">
                                    All players are assigned to a team.
                                  </p>
                                ) : (
                                  <div className="flex flex-wrap gap-2">
                                    {unassignedPlayers.map((p) => (
                                      <span
                                        key={p.uid}
                                        className="group relative flex items-center gap-2 rounded-md border border-amber-500/20 bg-background/80 px-3 py-1.5 pr-8 text-sm font-medium text-foreground shadow-sm"
                                      >
                                        <Users className="h-4 w-4 text-muted-foreground" />
                                        {p.name}
                                        <button
                                          onClick={() => void live.onKickPlayer?.(p.uid)}
                                          className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded-full bg-muted p-1 text-muted-foreground opacity-0 transition-opacity hover:bg-destructive hover:text-white group-hover:opacity-100"
                                          title={`Kick ${p.name}`}
                                          aria-label={`Kick ${p.name}`}
                                        >
                                          <X className="h-3 w-3" />
                                        </button>
                                      </span>
                                    ))}
                                  </div>
                                )}
                              </div>

                               <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                                  {teams.map(t => {
                                     // TODO: wiring per-team powerup subscription is a follow-up; bundle has no per-team powerups yet.
                                     const teamPowerups: PowerupDoc[] = []
                                     const teamPlayers = players.filter((p) => p.teamId === t.teamId)
                                     return (
                                        <div key={t.teamId} className={cn("rounded-2xl border-2 p-6 flex flex-col gap-5 shadow-lg bg-card/50 backdrop-blur-sm transition-all hover:scale-[1.02]", t.color)}>
                                           <div className="flex items-center justify-between">
                                              <h3 className="text-2xl font-bold">{t.name}</h3>
                                              <div className="flex items-center gap-2">
                                                 <div className="flex items-center gap-1.5 rounded-full bg-red-500/20 px-3 py-1 text-sm font-bold text-red-500">
                                                     <Heart className="h-4 w-4 fill-red-500 text-red-500" aria-hidden />
                                                     {t.hp ?? DEFAULT_TEAM_HP}
                                                 </div>
                                                  <div className="flex items-center gap-1.5 rounded-full bg-amber-500/20 px-3 py-1 text-sm font-bold text-amber-500">
                                                    <Star className="h-4 w-4 fill-amber-500" />
                                                    {t.bankedPlayPoints ?? 0}
                                                 </div>
                                              </div>
                                           </div>
                                           <p className="font-mono text-sm font-bold opacity-70 tabular-nums">
                                             {teamPlayers.length} member{teamPlayers.length === 1 ? "" : "s"}
                                           </p>

                                           <div className="flex flex-wrap gap-2">
                                              {teamPlayers.length === 0 ? (
                                                <span className="text-sm italic opacity-50">Empty</span>
                                              ) : (
                                                teamPlayers.map((p) => (
                                                  <span
                                                    key={p.uid}
                                                    className="group relative flex items-center gap-2 rounded-md border border-border/40 bg-background/80 px-2.5 py-1.5 pr-8 text-xs font-medium shadow-sm"
                                                  >
                                                    <span className="max-w-28 truncate">{p.name}</span>
                                                    <button
                                                      onClick={() => void live.onKickPlayer?.(p.uid)}
                                                      className="absolute right-1 top-1/2 -translate-y-1/2 rounded-full bg-muted p-0.5 text-muted-foreground opacity-0 transition-opacity hover:bg-destructive hover:text-white group-hover:opacity-100"
                                                      title={`Kick ${p.name}`}
                                                      aria-label={`Kick ${p.name} from ${t.name}`}
                                                    >
                                                      <X className="h-3 w-3" />
                                                    </button>
                                                  </span>
                                                ))
                                              )}
                                           </div>

                                           <div className="flex-1 bg-background/60 rounded-xl p-4 min-h-30">
                                              <p className="text-xs font-semibold mb-3 opacity-70 uppercase tracking-wider text-(--tw-prose-body)">Acquired Items</p>
                                              {teamPowerups.length === 0 ? (
                                                 <p className="text-sm italic opacity-50 text-(--tw-prose-body) flex items-center justify-center h-full">Waiting for leader...</p>
                                              ) : (
                                                  <div className="flex flex-wrap gap-2">
                                                     {teamPowerups.map((pu, i) => {
                                                        const puName = pu.type.replace("_", " ")
                                                        const member = players.find(p => p.uid === pu.ownerUid)
                                                       return (
                                                          <div key={i} className="flex items-center gap-1.5 rounded-md border border-border/40 bg-background px-2.5 py-1.5 text-xs font-medium shadow-sm">
                                                             <span className="capitalize">{puName}</span>
                                                             <span className="opacity-50 mx-1">→</span>
                                                             <Users className="h-3 w-3 opacity-70" />
                                                             <span className="max-w-20 truncate">{member ? member.name : "Member"}</span>
                                                          </div>
                                                       )
                                                    })}
                                                 </div>
                                              )}
                                           </div>
                                       </div>
                                    )
                                 })}
                              </div>
                             
                             <div className="mt-16 flex justify-center">
                                <Button 
                                  size="lg" 
                                  className="h-16 rounded-full px-12 text-2xl font-black uppercase tracking-wider shadow-[0_0_30px_-5px_hsl(var(--primary))] transition-all duration-300 hover:scale-105 hover:shadow-[0_0_50px_-5px_hsl(var(--primary))] bg-primary text-primary-foreground"
                                  onClick={() => {
                                     void live.onSetLobbyVisible?.(false)
                                     void live.onStartGameplay?.()
                                     const target = findFirstBattleQuestionSlideIndex(slides)
                                     if (target !== null) goToSlide(target)
                                  }}
                                >
                                  Begin Battle
                                </Button>
                             </div>
                          </div>
                       )
                    }

                    if (formationState === "idle") {
                      return (
                        <div className="w-full max-w-4xl">
                          <div className="mb-6 flex items-center justify-between">
                            <h2 className="text-xl font-semibold opacity-90">Players Joined</h2>
                            <span className="rounded-full bg-primary/20 px-3 py-1 font-mono text-sm font-bold text-primary">
                              {players.length}
                            </span>
                          </div>
  
                          {players.length === 0 ? (
                            <div className="flex h-32 items-center justify-center rounded-xl border-2 border-dashed border-muted bg-muted/10">
                              <p className="animate-pulse text-muted-foreground">Waiting for players to join...</p>
                            </div>
                          ) : (
                            <div className="flex flex-wrap gap-3">
                              {players.map((p, i: number) => {
                                return (
                                  <div
                                    key={i}
                                    className="group relative flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium transition-all hover:pr-10"
                                  >
                                    <span>{p.name}</span>
                                    <button
                                      onClick={() => void live.onKickPlayer?.(p.uid)}
                                      className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-muted p-1 text-muted-foreground opacity-0 transition-opacity hover:bg-destructive hover:text-white group-hover:opacity-100"
                                      title="Kick Player"
                                    >
                                      <X className="h-3 w-3" />
                                    </button>
                                  </div>
                                )
                              })}
                            </div>
                          )}

                          {players.length > 0 && (
                             <div className="mt-12 flex justify-center">
                               <Button size="lg" onClick={() => void live.onStartTeamFormation?.(2)}>
                                 Divide into Teams
                               </Button>
                             </div>
                          )}
                        </div>
                      )
                    }

                    const teams = [...(live.liveSession?.teams ?? [])].sort((a, b) =>
                      a.teamId.localeCompare(b.teamId),
                    )
                    
                    const unassignedPlayers = players.filter((p) => !p.teamId)
                    const assignedCount = players.length - unassignedPlayers.length

                    return (
                        <div className="w-full max-w-5xl">
                           <div className="mb-8 flex flex-col gap-6">
                             <div className="flex items-center justify-between">
                               <div className="flex items-center gap-4">
                                 <h2 className="text-2xl font-bold">Team Builder</h2>
                                 {formationState === "setup" && (
                                    <div className="flex gap-2">
                                       {[2, 4, 6].map(num => (
                                          <Button 
                                             key={num} 
                                             variant={teams.length === num ? "default" : "outline"}
                                             size="sm"
                                             onClick={() => void live.onStartTeamFormation?.(num)}
                                           >
                                             {num} Teams
                                           </Button>
                                       ))}
                                    </div>
                                 )}
                               </div>
                               <div className="flex items-center gap-3">
                                 {formationState === "setup" && (
                                    <Button size="lg" variant="secondary" onClick={() => void live.onOpenTeamJoining?.()}>
                                      Lock & Open for Joining
                                    </Button>
                                 )}
                                 <div className="group relative inline-flex">
                                   {assignedCount === 0 && (
                                     <div className="absolute inset-0 z-10" />
                                   )}
                                   <Button 
                                     size="lg" 
                                     disabled={assignedCount === 0}
                                     onClick={() => void live.onStartGameStore?.()}
                                   >
                                     Start Game
                                   </Button>
                                   {assignedCount === 0 && (
                                     <div className="pointer-events-none absolute -top-12 left-1/2 z-0 -translate-x-1/2 whitespace-nowrap rounded-lg bg-popover px-4 py-2 text-sm font-medium text-popover-foreground opacity-0 shadow-lg ring-1 ring-border transition-all duration-200 group-hover:-top-14 group-hover:opacity-100">
                                       Waiting for players to join teams...
                                       <div className="absolute -bottom-2 left-1/2 h-4 w-4 -translate-x-1/2 rotate-45 rounded-sm bg-popover ring-1 ring-border" style={{ clipPath: 'polygon(100% 100%, 0 100%, 100% 0)' }} />
                                     </div>
                                   )}
                                 </div>
                               </div>
                             </div>

                             {formationState === "open" && (
                                <div className="rounded-xl border border-amber-500/30 bg-amber-500/5 p-5 shadow-inner">
                                   <div className="mb-4 flex items-center justify-between">
                                      <div className="flex items-center gap-3">
                                         <h3 className="text-lg font-semibold text-amber-500">Unassigned Pool</h3>
                                         <span className="relative flex h-3 w-3">
                                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                                            <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-500"></span>
                                         </span>
                                      </div>
                                      <div className="flex items-center gap-3">
                                         <span className="font-mono text-base font-bold text-amber-500">
                                            {assignedCount}/{players.length} Assigned
                                         </span>
                                         {unassignedPlayers.length > 0 && (
                                            <Button 
                                              variant="outline" 
                                              size="sm" 
                                              onClick={() => void live.onAutoAssignTeams?.()}
                                              className="border-amber-500/50 text-amber-500 hover:bg-amber-500/10 hover:text-amber-400"
                                            >
                                              Balance Teams
                                            </Button>
                                         )}
                                      </div>
                                   </div>
                                   
                                   <div className="flex flex-wrap gap-2">
                                      {unassignedPlayers.length === 0 ? (
                                         <div className="w-full rounded-lg border border-dashed border-emerald-500/30 bg-emerald-500/10 py-4 text-center text-emerald-500">
                                            <p className="font-medium flex items-center justify-center gap-2">
                                               All players have chosen a team!
                                            </p>
                                         </div>
                                      ) : (
                                          unassignedPlayers.map(p => (
                                             <span key={p.uid} className="flex items-center gap-2 rounded-md border border-amber-500/20 bg-background/80 px-3 py-1.5 text-sm font-medium text-foreground shadow-sm">
                                               <Users className="h-4 w-4 text-muted-foreground" />
                                               {p.name}
                                            </span>
                                         ))
                                      )}
                                   </div>
                                </div>
                             )}
                           </div>
                           
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                               {teams.map(t => {
                                  const teamPlayers = players.filter((p) => p.teamId === t.teamId)
                                  const leader = teamPlayers.find(p => p.uid === t.leaderUid)
                                  return (
                                      <div key={t.teamId} className={cn("rounded-xl border-2 p-5 flex flex-col gap-4 shadow-sm", t.color)}>
                                        <div className="flex items-center justify-between">
                                           <h3 className="text-xl font-bold">{t.name}</h3>
                                           <span className="font-mono font-bold bg-background/50 px-2.5 py-1 rounded-full text-sm">
                                             {teamPlayers.length} members
                                           </span>
                                        </div>
                                        
                                        {formationState === "setup" ? (
                                           <div className="bg-background/80 p-3 rounded-lg border border-border/50">
                                              <p className="text-xs font-semibold mb-2 opacity-70 uppercase tracking-wider text-(--tw-prose-body)">Assign Leader</p>
                                               <select 
                                                  className="w-full bg-background border border-border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring text-foreground"
                                                  value={t.leaderUid || ""}
                                                  onChange={(e) => void live.onAssignTeamLeader?.(t.teamId, e.target.value || undefined)}
                                               >
                                                 <option value="">-- Choose a leader --</option>
                                                 {players.map(player => {
                                                    const p = player
                                                    return (
                                                       <option key={p.uid} value={p.uid}>{p.name}</option>
                                                    )
                                                 })}
                                              </select>
                                           </div>
                                        ) : (
                                           <div className="bg-background/80 p-3 rounded-lg border border-border/50">
                                              <p className="text-xs font-semibold mb-2 opacity-70 uppercase tracking-wider text-(--tw-prose-body)">Leader</p>
                                              <div className="font-medium text-sm flex items-center gap-2">
                                                <Star className="h-4 w-4 fill-amber-500 text-amber-500" /> 
                                                <span className="text-foreground">{leader ? leader.name : "None assigned"}</span>
                                              </div>
                                           </div>
                                        )}
                                        
                                        <div className="flex-1 mt-2">
                                           <p className="text-xs font-semibold mb-2 opacity-70 uppercase tracking-wider text-(--tw-prose-body)">Roster</p>
                                            <div className="flex flex-wrap gap-2">
                                               {teamPlayers.filter(p => !leader || (p.uid !== leader.uid)).map(p => {
                                                  return <span key={p.uid} className="text-sm bg-background/80 text-foreground px-2 py-1 rounded-md border border-border/40">{p.name}</span>
                                               })}
                                              {teamPlayers.length === 0 && <span className="text-sm italic opacity-50 text-(--tw-prose-body)">Empty</span>}
                                              {teamPlayers.length === 1 && leader && <span className="text-sm italic opacity-50 text-(--tw-prose-body)">No regular members yet</span>}
                                           </div>
                                        </div>
                                     </div>
                                 )
                              })}
                           </div>

                        </div>
                    )
                  })()}

                </div>
              </div>
            ) : null}

            {view === "slide" && slides[activeIndex]?.code ? (
              <div
                className="absolute inset-0 z-10 flex flex-col bg-background"
                role="presentation"
              >
                <div className="flex min-h-0 flex-1 flex-col overflow-auto px-6 py-8 md:px-10">
                  <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col justify-center">
                    <CodeSlideCard
                      block={slides[activeIndex].code!}
                      layout="overlay"
                    />
                  </div>
                </div>
              </div>
            ) : null}

            {showPointsBoard && live?.isActive && live.liveSession ? (
              <div className="absolute top-4 right-4 z-40 hidden w-72 max-w-[calc(100%-2rem)] flex-col gap-3 md:flex">
                <TeamLeaderboard
                  teams={live.liveSession.teams}
                  players={live.liveSession.players}
                  variant="presenter"
                />
                {headerOpenQuestionKey && headerOpenState === "open" ? (
                  <QuestionParticipationPanel
                    teams={live.liveSession.teams}
                    players={live.liveSession.players}
                    submissions={live.liveSession.questionSubmissions}
                    questionKey={headerOpenQuestionKey}
                  />
                ) : null}
              </div>
            ) : null}

            {view === "grid" ? (
              <div className="relative z-10 flex min-h-[50vh] flex-1 flex-col overflow-auto p-4">
                <div className="mx-auto grid w-full max-w-5xl grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
                  {slides.map((slide, i) => (
                    <button
                      key={i}
                      type="button"
                      aria-label={`Go to slide ${i + 1}`}
                      onClick={() => onGridPickSlide(i)}
                      className={cn(
                        "flex flex-col gap-2 rounded-md border bg-card p-2 text-left text-sm transition-colors",
                        "hover:border-ring/60 hover:bg-muted/40",
                        i === activeIndex && "border-ring ring-1 ring-ring/30",
                      )}
                    >
                      <div className="flex items-start justify-between gap-2 px-0.5">
                        <span className="tabular-nums text-xs text-muted-foreground">
                          {i + 1}
                        </span>
                        <span className="line-clamp-1 min-w-0 text-xs font-medium">
                          {slide.title.trim() || `Slide ${i + 1}`}
                        </span>
                      </div>
                      <GridSlideThumbnail slide={slide} index={i} live={live} />
                    </button>
                  ))}
                </div>
              </div>
            ) : null}
          </>
        )}
        {role !== "audience" && notesOpen && onToggleNotes ? (
          <PresenterNotesOverlay
            notes={effectiveNotes}
            slideLabel={`Slide ${activeIndex + 1} / ${numSlides}`}
            onClose={onToggleNotes}
          />
        ) : null}
      </div>
    </div>
  )
}
