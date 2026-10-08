"use client"

import {
  memo,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react"
import { usePathname, useRouter } from "next/navigation"

import type { RevealSlideModel } from "@/features/decks/slide-timeline"
import { INPUT_CORRECT_INDEX } from "@/features/decks/parse-slide-question"
import { importedSlideRevealBackgroundUrl } from "@/features/decks/parse-slide-import"
import type { LiveBundle } from "@/features/live/live-bundle"
import {
  countQuestionAnswers,
  findQuestionState,
  isPollClosed,
  questionStatus,
  useIndividualLeaderboard,
  usePollTally,
  useQuestionTally,
  validateQuestionDuration,
} from "@/features/live/live-session-state"
import {
  loadQuestionDurationPreference,
  saveQuestionDurationPreference,
  useQuestionCountdown,
} from "@/features/slides/use-question-countdown"
import { QuestionTimerPopover } from "@/features/slides/question-timer-popover"
import { InteractiveErrorCard } from "@/features/slides/interactive-error-card"
import {
  ImportedSlideFrame,
  useImportedSlidePrefetch,
} from "@/features/slides/imported-slide-frame"
import { PollSlideCard } from "@/features/slides/poll-slide-card"
import { QuestionSlideCard } from "@/features/slides/question-slide-card"
import { IndividualLeaderboard } from "@/features/slides/individual-leaderboard"
import { CodeSlideCard } from "@/features/slides/code-slide-card"
import { GridSlideThumbnail } from "@/features/slides/grid-slide-thumbnail"
import { SLIDE_PAPER } from "@/features/slides/slide-visual"
import { useRevealAutoLayout } from "@/features/slides/use-reveal-auto-layout"
import { usePresenterOpenQuestion } from "@/features/slides/presenter-question-hud"
import {
  getLobbyBlockReason,
  type LobbyBlockReason,
} from "@/features/slides/lobby-navigation-guard"
import {
  Button,
  buttonVariants,
  cn,
  Menu,
  MenuCheckboxItem,
  MenuContent,
  MenuItem,
  MenuSeparator,
  MenuTrigger,
  Tooltip,
  TooltipProvider,
} from "@/design-system"
import { useMutation } from "convex/react"

import { api } from "@/convex/_generated/api"
import type { Id } from "@/convex/_generated/dataModel"
import { PresenterAnswersPanel } from "@/features/slides/presenter-answers-panel"
import { StudentPickerPanel } from "@/features/slides/student-picker-panel"
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  Dices,
  ListChecks,
  Loader2,
  Minimize2,
  NotebookPen,
  Play,
  Plus,
  Radio,
  RotateCcw,
  Square,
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

export type DeckLiveControls = {
  isActive: boolean
  joinCode: string | null
  /** True while handleGoLive's Jazz writes are in flight. */
  isStartingLive?: boolean
  onGoLive: (currentSlideIndex: number) => void | Promise<void>
  onEndLive: () => void | Promise<void>
  onChangeCode?: (newCode: string) => unknown
  onSlideIndexSync?: (index: number) => void
  /** When live, poll slides show tallies from this Jazz bundle. */
  liveSession?: LiveBundle | null
  onSetLobbyVisible?: (visible: boolean) => void | Promise<void>
  onKickPlayer?: (accountId: string) => void | Promise<void>
  onClosePoll?: (pollKey: string) => void | Promise<void>
  onStartQuestion?: (
    questionKey: string,
    opts?: { durationSec?: number; correctOptionIndex?: number }
  ) => void | Promise<void>
  onStopQuestion?: (
    questionKey: string,
    correctOptionIndex?: number
  ) => void | Promise<void>
  onExpireQuestion?: (
    questionKey: string,
    correctOptionIndex?: number
  ) => void | Promise<void>
  /** Task D: bump the open question's deadline by extraSec (default 10s). */
  onExtendQuestion?: (
    questionKey: string,
    extraSec?: number
  ) => void | Promise<void>
  /** Start a countdown on an open untimed question. */
  onSetQuestionDeadline?: (
    questionKey: string,
    durationSec: number
  ) => void | Promise<void>
  /** Task D: reopen the question with a fresh window; clears its answers. */
  onRestartQuestion?: (questionKey: string) => void | Promise<void>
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

  if (slide.poll || slide.question || slide.interactiveError || slide.code) {
    return <div className="h-0 w-0 overflow-hidden opacity-0" aria-hidden />
  }

  if (!show) {
    if (
      slide.importedImage &&
      importedSlideRevealBackgroundUrl(slide.importedImage.src)
    ) {
      return <div className="h-0 w-0 overflow-hidden opacity-0" aria-hidden />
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
        <div className="flex h-full min-h-0 w-full flex-col">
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

  const inner = slide.html.trim() === "" ? "<p>Empty slide</p>" : slide.html

  return <div className="w-full" dangerouslySetInnerHTML={{ __html: inner }} />
}

// Memoized: presenter re-renders on every Jazz snapshot (each vote).
// Slide objects are referentially stable via the reveal-model LRU cache, so
// memo skips all off-screen bodies when staying on the same slide — the
// dominant case during live voting. Navigation still updates `activeIndex`
// and re-renders the lazy window, which is intended.
export const MemoRevealSlideBody = memo(RevealSlideBody)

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
  onSetDeadline,
  onRestart,
  disabled,
  disabledTitle,
}: {
  questionKey: string
  correctOptionIndex?: number
  state: "idle" | "open" | "revealed"
  deadlineMs?: number | null
  onStart?: (opts?: {
    durationSec?: number
    correctOptionIndex?: number
  }) => void
  onStop?: () => void
  onExpire?: () => void
  onExtend?: () => void
  onSetDeadline?: (durationSec: number) => void
  onRestart?: () => void
  disabled?: boolean
  disabledTitle?: string
}) {
  const [durationSec, setDurationSec] = useState<number>(() =>
    loadQuestionDurationPreference()
  )
  const [timerOpen, setTimerOpen] = useState(false)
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
          () => setPending(null)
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
      <Button
        type="button"
        variant="default"
        size="sm"
        className={HEADER_PRIMARY}
        disabled={disabled || activePending !== null}
        aria-busy={activePending === "start" || undefined}
        title={disabled ? disabledTitle : undefined}
        onClick={() => track("start", () => onStart({ correctOptionIndex }))}
      >
        {activePending === "start" ? (
          <Loader2 className="h-3.5 w-3.5 animate-spin" />
        ) : (
          <Play className="h-3.5 w-3.5" />
        )}
        {activePending === "start" ? "Launching…" : "Launch"}
      </Button>
    )
  }

  if (state === "open") {
    if (!onStop && !onExtend && !onRestart && !onSetDeadline) return null
    const timed = deadlineMs != null
    return (
      <>
        {timed ? (
          <>
            <span
              role="timer"
              aria-live="polite"
              aria-label={
                secondsLeft != null
                  ? `${secondsLeft} seconds left`
                  : "Question open"
              }
              className="inline-flex items-center rounded-md border border-amber-400/40 px-2 py-1 text-xs font-semibold text-amber-300 tabular-nums"
            >
              <Timer className="mr-1 h-3.5 w-3.5" aria-hidden />
              {secondsLeft != null ? `${secondsLeft}s` : "Open"}
            </span>
            {onExtend ? (
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="border-white/20 bg-transparent text-white hover:bg-white/10 hover:text-white"
                disabled={disabled || activePending !== null}
                title={
                  disabled ? disabledTitle : "Add 10 seconds to this question"
                }
                onClick={() => void onExtend()}
              >
                <Plus className="mr-1 h-3.5 w-3.5" />
                +10s
              </Button>
            ) : null}
          </>
        ) : onSetDeadline ? (
          <QuestionTimerPopover
            open={timerOpen}
            onOpenChange={setTimerOpen}
            durationSec={durationSec}
            onSelectDuration={commitDuration}
            onStart={() => {
              setTimerOpen(false)
              onSetDeadline(durationSec)
            }}
            disabled={disabled || activePending !== null}
          />
        ) : null}
        {onStop ? (
          <Button
            type="button"
            variant="default"
            size="sm"
            className={HEADER_PRIMARY}
            disabled={disabled || activePending !== null}
            aria-busy={activePending === "stop" || undefined}
            title={disabled ? disabledTitle : undefined}
            onClick={() => track("stop", () => onStop())}
          >
            {activePending === "stop" ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Square className="h-3.5 w-3.5" />
            )}
            {activePending === "stop" ? "Ending…" : "End & Reveal"}
          </Button>
        ) : null}
        {onRestart ? (
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label="Restart question"
            className={HEADER_GHOST}
            disabled={disabled || activePending !== null}
            title={
              disabled
                ? disabledTitle
                : "Restart this question (clears current answers)"
            }
            onClick={() => {
              if (
                window.confirm(
                  "Restart this question? Current answers will be cleared."
                )
              ) {
                void onRestart()
              }
            }}
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </Button>
        ) : null}
      </>
    )
  }

  return null
}

const HEADER_GHOST = "text-white/70 hover:bg-white/10 hover:text-white"
const HEADER_PRIMARY =
  "bg-white text-[#201a15] hover:bg-white/90 hover:text-[#201a15]"
const HEADER_OUTLINE =
  "border-white/20 bg-transparent text-white hover:bg-white/10 hover:text-white"

function HeaderToggle({
  label,
  active,
  onClick,
  children,
}: {
  label: string
  active: boolean
  onClick: () => void
  children: ReactNode
}) {
  return (
    <Tooltip label={label}>
      <Button
        type="button"
        variant="ghost"
        size="icon-sm"
        aria-label={label}
        aria-pressed={active}
        className={cn(HEADER_GHOST, active && "bg-white/15 text-white")}
        onClick={onClick}
      >
        {children}
      </Button>
    </Tooltip>
  )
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
    // 500ms tick (was 100ms): display is integer seconds, so 10fps only
    // woke the main thread without visible benefit during presenting.
    // Guarded setState below skips re-renders when the second hasn't changed.
    const interval = setInterval(() => {
      const remaining = Math.ceil((countdownEnd - Date.now()) / 1000)
      if (remaining <= 0) {
        setTimeLeft(0)
        setCountdownEnd(null)
        latestOnClose.current?.()
      } else {
        setTimeLeft((prev) => (prev === remaining ? prev : remaining))
      }
    }, 500)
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
          className="border-amber-400/40 bg-transparent text-amber-300 hover:bg-white/10 hover:text-amber-200"
          onClick={() => setCountdownEnd(null)}
        >
          {timeLeft}s
        </Button>
      ) : (
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="border-white/20 bg-transparent text-white hover:bg-white/10 hover:text-white"
          disabled={disabled}
          title={disabled ? disabledTitle : undefined}
          onClick={() => {
            setCountdownEnd(
              Date.now() + HEADER_QUESTION_COUNTDOWN_SECONDS * 1000
            )
            setTimeLeft(HEADER_QUESTION_COUNTDOWN_SECONDS)
          }}
        >
          <Timer className="h-3.5 w-3.5" />
          Countdown
        </Button>
      )}
      <Button
        type="button"
        variant="default"
        size="sm"
        className={HEADER_PRIMARY}
        disabled={disabled}
        title={disabled ? disabledTitle : undefined}
        onClick={() => void onClosePoll()}
      >
        <Square className="h-3.5 w-3.5" />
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
  // (no new Jazz fields). Audience has its own collapsible copy.
  const [showPointsBoard, setShowPointsBoard] = useState(false)
  const [showPicker, setShowPicker] = useState(false)
  const [showAnswers, setShowAnswers] = useState(false)
  const setRequireFullNames = useMutation(api.liveSessions.setRequireFullNames)
  const setInstantFeedback = useMutation(api.liveSessions.setInstantFeedback)
  const [lobbyBlockNotice, setLobbyBlockNotice] = useState<
    (LobbyBlockReason & { id: number }) | null
  >(null)

  const revealRef = useRef<HTMLDivElement>(null)
  const viewportRef = useRef<HTMLDivElement>(null)
  const deckApiRef = useRef<RevealApi | null>(null)
  const initialIndexRef = useRef(initialSlideIndex)
  const onSlideChangedHandlerRef = useRef<() => void>(() => {})
  const liveSlideSyncRef = useRef<((index: number) => void) | undefined>(
    undefined
  )
  const onSlideChangeRef = useRef<((index: number) => void) | undefined>(
    undefined
  )

  const numSlides = slides.length

  // Phase 3: memoize visible-slide tallies instead of O(votes) per render.
  const liveBundle = live?.isActive ? live.liveSession : null
  const presenterPoll = slides[activeIndex]?.poll ?? null
  const presenterPollCounts = usePollTally(
    liveBundle?.pollVotes,
    presenterPoll?.pollKey ?? "",
    presenterPoll?.options.length ?? 0
  )
  const presenterQuestion = slides[activeIndex]?.question ?? null
  const presenterQuestionCountsRaw = useQuestionTally(
    liveBundle?.questionSubmissions,
    presenterQuestion?.questionKey ?? "",
    presenterQuestion?.options.length ?? 0
  )
  const presenterSubmissions = liveBundle?.questionSubmissions
  const presenterQuestionKey = presenterQuestion?.questionKey ?? ""
  const presenterTypedAnswers = useMemo(() => {
    if (!presenterQuestion?.input || !presenterSubmissions) return undefined
    return presenterSubmissions
      .filter(
        (row) => row.questionKey === presenterQuestionKey && row.answerLatex
      )
      .map((row) => ({
        latex: row.answerLatex!,
        correct: row.optionIndex === INPUT_CORRECT_INDEX,
      }))
  }, [presenterQuestion, presenterSubmissions, presenterQuestionKey])
  const presenterQuestionAnswered = useMemo(
    () =>
      presenterSubmissions && presenterQuestionKey
        ? countQuestionAnswers(presenterSubmissions, presenterQuestionKey)
        : 0,
    [presenterSubmissions, presenterQuestionKey]
  )
  // Individual points board (local UI state only; see showPointsBoard).
  // Rows come from useIndividualLeaderboard (playPoints desc, name tiebreak).
  const individualRows = useIndividualLeaderboard(liveBundle?.players)

  // Memoized slide sections: without this, every live tally update, timer
  // tick, or local UI toggle (points board, lobby notice) recreates N
  // <section> elements and reconciles them. Bodies themselves are memoized
  // (stable slide identity via reveal-model cache), so vote updates while
  // staying on one slide skip almost all work.
  const slideSections = useMemo(
    () =>
      slides.map((slide, i) => {
        const importedBgUrl =
          slide.importedImage &&
          importedSlideRevealBackgroundUrl(slide.importedImage.src)
        return (
          <section
            key={i}
            className={cn(
              "flex items-center justify-center",
              slide.importedImage ? "p-0!" : "p-4!"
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
              activeIndex={activeIndex}
            />
          </section>
        )
      }),
    [slides, activeIndex]
  )

  useEffect(() => {
    liveSlideSyncRef.current =
      live?.isActive && live.onSlideIndexSync
        ? live.onSlideIndexSync
        : undefined
  }, [live?.isActive, live?.onSlideIndexSync])

  useEffect(() => {
    onSlideChangeRef.current = onSlideChange
  }, [onSlideChange])

  // Debounced URL sync: holding-arrow / rapid nav fires slidechanged per
  // slide, and each router.replace is Next-router + URL work on the critical
  // path. The slide index state + channel/Jazz sync stay immediate;
  // only the shareable ?slide=N query lags ~350ms behind (trailing).
  const replaceTimeoutRef = useRef<number | null>(null)
  const replaceSlideQuery = useCallback(
    (index: number) => {
      if (typeof window === "undefined") return
      if (replaceTimeoutRef.current !== null) {
        window.clearTimeout(replaceTimeoutRef.current)
      }
      const target = index
      replaceTimeoutRef.current = window.setTimeout(() => {
        replaceTimeoutRef.current = null
        const next = new URLSearchParams(window.location.search)
        next.set("slide", String(target + 1))
        router.replace(`${pathname}?${next.toString()}`, { scroll: false })
      }, 350)
    },
    [pathname, router]
  )

  useEffect(() => {
    return () => {
      if (replaceTimeoutRef.current !== null) {
        window.clearTimeout(replaceTimeoutRef.current)
        replaceTimeoutRef.current = null
      }
    }
  }, [])

  const onSlideChanged = useCallback(() => {
    const deck = deckApiRef.current
    const h = deck?.getIndices?.().h
    if (typeof h !== "number" || Number.isNaN(h)) return
    setActiveIndex(h)
    replaceSlideQuery(h)
    liveSlideSyncRef.current?.(h)
    onSlideChangeRef.current?.(h)
  }, [replaceSlideQuery])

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
          // Reveal switches to its stacked scroll view whenever the deck is
          // ≤435px wide (every phone), which shows the next slides below the
          // current one. Keep the paged, scaled deck at every width.
          scrollActivationWidth: 0,
        })
        await deck.initialize()
        if (cancelled || !deck) return
        const start = Math.min(
          initialIndexRef.current,
          Math.max(0, numSlides - 1)
        )
        deck.slide(start, 0)
        deckApiRef.current = deck
        setActiveIndex(deck.getIndices().h)
        deck.layout()
        requestAnimationFrame(() => {
          if (cancelled) return
          deck?.layout()
        })
        // Viewport resizes are handled centrally by useRevealAutoLayout
        // (debounced double-rAF). A second ResizeObserver here would fire
        // layout() synchronously per resize event during projector/window
        // changes — removed to avoid duplicate layout thrash.
        el.addEventListener("slidechanged", wrapped)
      } catch {
        if (!cancelled) setLoadError("Could not start presentation.")
      }
    })()

    return () => {
      cancelled = true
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
    [numSlides, replaceSlideQuery]
  )

  const onGridPickSlide = useCallback(
    (i: number) => {
      goToSlide(i)
      setView("slide")
    },
    [goToSlide]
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

  const activeSlideForHeader =
    view === "slide" ? slides[activeIndex] : undefined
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
          activeQuestionForHeader.questionKey
        )
      : null
  const headerPollClosed =
    activePollForHeader && live?.isActive && live.liveSession
      ? isPollClosed(
          live.liveSession.session?.closedPollKeys,
          activePollForHeader.pollKey
        )
      : null
  const isLobbyOverlayVisible = Boolean(
    live?.isActive && live.liveSession?.session?.isLobbyVisible
  )
  const headerControlsDisabled = isLobbyOverlayVisible
  const headerControlsDisabledTitle = isLobbyOverlayVisible
    ? "Close the lobby to control questions"
    : undefined
  // Follow the live open question across slides so Launch cannot sit next to
  // End & Reveal. Idle Launch only when nothing is open.
  const { headerOpenQuestionKey, headerOpenDeadlineMs, headerOpenState } =
    usePresenterOpenQuestion({
      questionStates: liveBundle?.questionStates,
      activeQuestionKey: activeQuestionForHeader?.questionKey ?? null,
      activeQuestionState: headerQuestionState,
    })
  const openLiveKey = headerOpenState === "open" ? headerOpenQuestionKey : null
  const controllingQuestionKey =
    openLiveKey ??
    (headerQuestionState === "idle"
      ? (activeQuestionForHeader?.questionKey ?? null)
      : null)
  const controllingQuestionBlock = controllingQuestionKey
    ? (slides.find((s) => s.question?.questionKey === controllingQuestionKey)
        ?.question ?? null)
    : null
  const controllingCorrectOptionIndex =
    controllingQuestionBlock?.correctOptionIndex
  const controllingState: "idle" | "open" | null = openLiveKey
    ? "open"
    : controllingQuestionKey
      ? "idle"
      : null
  // Answers panel follows the open question, else the current slide's.
  const answersQuestionKey =
    headerOpenQuestionKey ?? slides[activeIndex]?.question?.questionKey ?? null
  const answersQuestionBlock = answersQuestionKey
    ? (slides.find((s) => s.question?.questionKey === answersQuestionKey)
        ?.question ?? null)
    : null
  const answersQuestionState = answersQuestionKey
    ? findQuestionState(liveBundle?.questionStates, answersQuestionKey)
    : undefined
  const lobbyPlayers = live?.liveSession?.players ?? []
  const lobbyBlockReason = getLobbyBlockReason({
    isLobbyVisible: isLobbyOverlayVisible,
    playerCount: lobbyPlayers.length,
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
  }, [
    isLobbyOverlayVisible,
    lobbyBlockReason,
    handleLobbyPrev,
    handleLobbyNext,
  ])

  const isAudience = role === "audience"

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
      <header className="flex shrink-0 items-center justify-between gap-2 border-b border-white/10 bg-[oklch(0.209_0.016_46.7)] px-3 py-3 text-[oklch(0.978_0.005_90)] sm:gap-3 sm:px-4">
        <div className="min-w-14 flex-1">
          <p className="truncate text-sm font-medium">{deckTitle}</p>
          <p className="text-xs whitespace-nowrap text-white/60 tabular-nums">
            <span className="max-sm:hidden">Slide </span>
            {activeIndex + 1} / {numSlides}
          </p>
        </div>
        <TooltipProvider>
          {/* Scrolls sideways on narrow screens instead of widening the page. */}
          <div className="-my-1 flex min-w-0 items-center gap-2 overflow-x-auto py-1 [scrollbar-width:none] sm:gap-3 [&>*]:shrink-0">
            <div className="flex items-center gap-0.5">
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                aria-label="Previous slide"
                className={HEADER_GHOST}
                title={
                  isLobbyOverlayVisible && lobbyBlockReason
                    ? "Back: exit lobby"
                    : undefined
                }
                disabled={
                  view === "grid" || (activeIndex <= 0 && !lobbyBlockReason)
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
                className={HEADER_GHOST}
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
              <HeaderToggle
                label={view === "grid" ? "Slide view" : "Grid view"}
                active={view === "grid"}
                onClick={toggleGrid}
              >
                <LayoutGrid className="h-4 w-4" />
              </HeaderToggle>
            </div>

            {(!isAudience && onToggleNotes) ||
            (live?.isActive && !isAudience) ? (
              <>
                <span className="h-5 w-px bg-white/10" aria-hidden />
                <div className="flex items-center gap-0.5">
                  {!isAudience && onToggleNotes ? (
                    <HeaderToggle
                      label="Speaker notes (N)"
                      active={notesOpen}
                      onClick={onToggleNotes}
                    >
                      <NotebookPen className="h-4 w-4" />
                    </HeaderToggle>
                  ) : null}
                  {live?.isActive && !isAudience ? (
                    <>
                      <HeaderToggle
                        label="Lobby"
                        active={Boolean(
                          live.liveSession?.session?.isLobbyVisible
                        )}
                        onClick={() =>
                          void live.onSetLobbyVisible?.(
                            !live.liveSession?.session?.isLobbyVisible
                          )
                        }
                      >
                        <Users className="h-4 w-4" />
                      </HeaderToggle>
                      <HeaderToggle
                        label="Pick a student"
                        active={showPicker}
                        onClick={() => {
                          setShowAnswers(false)
                          setShowPicker((v) => !v)
                        }}
                      >
                        <Dices className="h-4 w-4" />
                      </HeaderToggle>
                      <HeaderToggle
                        label="Student answers"
                        active={showAnswers}
                        onClick={() => {
                          setShowPicker(false)
                          setShowAnswers((v) => !v)
                        }}
                      >
                        <ListChecks className="h-4 w-4" />
                      </HeaderToggle>
                      <HeaderToggle
                        label="Leaderboard"
                        active={showPointsBoard}
                        onClick={() => setShowPointsBoard((v) => !v)}
                      >
                        <Trophy className="h-4 w-4" />
                      </HeaderToggle>
                    </>
                  ) : null}
                </div>
              </>
            ) : null}

            {live && !isAudience ? (
              <>
                <span className="h-5 w-px bg-white/10" aria-hidden />
                <div className="flex items-center gap-1.5">
                  {!live.isActive ? (
                    <Button
                      type="button"
                      size="sm"
                      className={HEADER_PRIMARY}
                      disabled={live.isStartingLive}
                      aria-busy={live.isStartingLive || undefined}
                      onClick={() => void live.onGoLive(activeIndex)}
                    >
                      {live.isStartingLive ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      ) : (
                        <Radio className="h-3.5 w-3.5" />
                      )}
                      {live.isStartingLive ? "Starting…" : "Go Live"}
                    </Button>
                  ) : (
                    <>
                      {controllingQuestionKey && controllingState ? (
                        <QuestionHeaderControls
                          questionKey={controllingQuestionKey}
                          correctOptionIndex={controllingCorrectOptionIndex}
                          state={controllingState}
                          deadlineMs={openLiveKey ? headerOpenDeadlineMs : null}
                          onStart={
                            !openLiveKey && live.onStartQuestion
                              ? (opts) =>
                                  void live.onStartQuestion?.(
                                    controllingQuestionKey,
                                    {
                                      correctOptionIndex:
                                        opts?.correctOptionIndex ??
                                        controllingCorrectOptionIndex,
                                    }
                                  )
                              : undefined
                          }
                          onStop={
                            live.onStopQuestion
                              ? () =>
                                  void live.onStopQuestion?.(
                                    controllingQuestionKey,
                                    controllingCorrectOptionIndex
                                  )
                              : undefined
                          }
                          onExpire={
                            (live.onExpireQuestion ?? live.onStopQuestion)
                              ? () =>
                                  void (
                                    live.onExpireQuestion ?? live.onStopQuestion
                                  )?.(
                                    controllingQuestionKey,
                                    controllingCorrectOptionIndex
                                  )
                              : undefined
                          }
                          onExtend={
                            live.onExtendQuestion
                              ? () =>
                                  void live.onExtendQuestion?.(
                                    controllingQuestionKey,
                                    10
                                  )
                              : undefined
                          }
                          onSetDeadline={
                            live.onSetQuestionDeadline
                              ? (durationSec) =>
                                  void live.onSetQuestionDeadline?.(
                                    controllingQuestionKey,
                                    durationSec
                                  )
                              : undefined
                          }
                          onRestart={
                            live.onRestartQuestion
                              ? () =>
                                  void live.onRestartQuestion?.(
                                    controllingQuestionKey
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
                                    activePollForHeader.pollKey
                                  )
                              : undefined
                          }
                          disabled={headerControlsDisabled}
                          disabledTitle={headerControlsDisabledTitle}
                        />
                      ) : null}
                      <Menu>
                        <MenuTrigger
                          render={
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              className={HEADER_OUTLINE}
                              aria-label="Live session menu"
                            />
                          }
                        >
                          <span className="mr-1.5 h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                          Live
                          {live.joinCode ? (
                            <span className="ml-1.5 font-mono text-white/60 tabular-nums">
                              {live.joinCode}
                            </span>
                          ) : null}
                          <ChevronDown className="ml-1 h-3.5 w-3.5 text-white/60" />
                        </MenuTrigger>
                        <MenuContent>
                          <MenuCheckboxItem
                            checked={
                              live.liveSession?.session?.requireFullNames ??
                              false
                            }
                            onCheckedChange={(checked) => {
                              const sid = live.liveSession?.session?.id
                              if (sid) {
                                void setRequireFullNames({
                                  sessionId: sid as Id<"liveSessions">,
                                  required: checked,
                                })
                              }
                            }}
                          >
                            Require full names
                          </MenuCheckboxItem>
                          <MenuCheckboxItem
                            checked={
                              live.liveSession?.session?.instantFeedback ??
                              false
                            }
                            onCheckedChange={(checked) => {
                              const sid = live.liveSession?.session?.id
                              if (sid) {
                                void setInstantFeedback({
                                  sessionId: sid as Id<"liveSessions">,
                                  enabled: checked,
                                })
                              }
                            }}
                          >
                            Show answers immediately
                          </MenuCheckboxItem>
                          <MenuSeparator />
                          <MenuItem
                            variant="destructive"
                            onClick={() => void live.onEndLive()}
                          >
                            End live session
                          </MenuItem>
                        </MenuContent>
                      </Menu>
                    </>
                  )}
                </div>
              </>
            ) : null}

            <Tooltip
              label={
                live?.isActive
                  ? "Exit: end live session and close both windows"
                  : "Exit: close both windows"
              }
            >
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                className={HEADER_GHOST}
                aria-label={
                  role === "presenter"
                    ? "Exit presenter view"
                    : role === "audience"
                      ? "Exit audience display"
                      : "Exit presentation"
                }
                disabled={isExiting}
                onClick={handleExit}
              >
                {isExiting ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Minimize2 className="h-4 w-4" />
                )}
              </Button>
            </Tooltip>
          </div>
        </TooltipProvider>
      </header>

      <div className="relative min-h-0 flex-1">
        {showPicker && live?.isActive && live.liveSession?.session ? (
          <StudentPickerPanel
            sessionId={live.liveSession.session.id}
            currentPickUid={live.liveSession.session.pick?.uid ?? null}
            onClose={() => setShowPicker(false)}
          />
        ) : null}
        {showAnswers && live?.isActive && live.liveSession?.session ? (
          <PresenterAnswersPanel
            sessionId={live.liveSession.session.id}
            block={answersQuestionBlock}
            status={
              answersQuestionState?.status ??
              (answersQuestionBlock ? "idle" : null)
            }
            submissions={liveBundle?.questionSubmissions}
            openedAtMs={answersQuestionState?.openedAtMs}
            onClose={() => setShowAnswers(false)}
          />
        ) : null}
        {loadError ? (
          <p className="p-6 text-center text-sm text-destructive">
            {loadError}
          </p>
        ) : (
          <>
            <div
              className={cn(
                "absolute inset-0 z-0 flex flex-col",
                view !== "slide" && "pointer-events-none invisible opacity-0"
              )}
              aria-hidden={view !== "slide"}
            >
              <div
                ref={viewportRef}
                className="reveal-viewport h-full min-h-0 w-full flex-1"
              >
                <div ref={revealRef} className="reveal h-full min-h-[50vh]">
                  <div className="slides">{slideSections}</div>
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
                                () => 0
                              )
                        }
                        myVote={null}
                        name={`present-poll-${activeIndex}`}
                        pollClosed={isPollClosed(
                          live.liveSession.session?.closedPollKeys,
                          slides[activeIndex].poll!.pollKey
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
                          () => 0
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
                          question.questionKey
                        )
                        const resultsVisible = state === "revealed"
                        // Memoized for the visible slide (same key as presenterQuestion here).
                        const counts = resultsVisible
                          ? presenterQuestionCountsRaw
                          : Array.from(
                              { length: question.options.length },
                              () => 0
                            )

                        return (
                          <div className="flex w-full flex-col">
                            <QuestionSlideCard
                              layout="overlay"
                              block={question}
                              variant="presenter"
                              state={state}
                              resultsVisible={resultsVisible}
                              counts={counts}
                              answeredCount={presenterQuestionAnswered}
                              myAnswer={null}
                              submittedAnswers={presenterTypedAnswers}
                              onStart={
                                live.onStartQuestion
                                  ? () =>
                                      void live.onStartQuestion?.(
                                        question.questionKey,
                                        {
                                          durationSec:
                                            loadQuestionDurationPreference(),
                                          correctOptionIndex:
                                            question.correctOptionIndex,
                                        }
                                      )
                                  : undefined
                              }
                              onStop={
                                live.onStopQuestion
                                  ? () =>
                                      void live.onStopQuestion?.(
                                        question.questionKey,
                                        question.correctOptionIndex
                                      )
                                  : undefined
                              }
                            />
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
                            length:
                              slides[activeIndex].question!.options.length,
                          },
                          () => 0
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
                  <div className="mb-8 shrink-0 text-center">
                    <p className="mb-2 text-2xl font-medium tracking-tight text-muted-foreground sm:text-3xl">
                      Go to{" "}
                      <span className="text-foreground">play.joshing.us</span>{" "}
                      and enter code
                    </p>
                    <h1 className="text-8xl leading-none font-black tracking-tighter text-primary sm:text-[10rem]">
                      {live.joinCode || "—"}
                    </h1>
                  </div>

                  <div className="w-full max-w-4xl">
                    <div className="mb-6 flex items-center gap-3">
                      <h2 className="text-xl font-semibold opacity-90">
                        Players Joined
                      </h2>
                      <span className="rounded-full bg-primary/20 px-3 py-1 font-mono text-sm font-bold text-primary">
                        {lobbyPlayers.length}
                      </span>
                    </div>

                    {lobbyPlayers.length === 0 ? (
                      <div className="flex h-32 items-center justify-center rounded-xl border-2 border-dashed border-muted bg-muted/10">
                        <p className="animate-pulse text-muted-foreground">
                          Waiting for players to join...
                        </p>
                      </div>
                    ) : (
                      <div className="flex flex-wrap gap-3">
                        {lobbyPlayers.map((p, i: number) => {
                          return (
                            <div
                              key={i}
                              className="flex max-w-full items-center gap-1.5 rounded-full border border-border bg-card py-1.5 pr-1.5 pl-4 text-sm font-medium"
                            >
                              <span className="min-w-0 truncate">{p.name}</span>
                              <button
                                type="button"
                                onClick={() => void live.onKickPlayer?.(p.uid)}
                                className="shrink-0 rounded-full p-1.5 text-muted-foreground transition-colors outline-none hover:bg-destructive hover:text-white focus-visible:ring-2 focus-visible:ring-ring/40"
                                aria-label={`Remove ${p.name}`}
                                title="Remove player"
                              >
                                <X className="h-3 w-3" aria-hidden />
                              </button>
                            </div>
                          )
                        })}
                      </div>
                    )}
                  </div>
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
                <div className="rounded-xl border border-border bg-card p-4 shadow-lg">
                  <h3 className="mb-2 text-sm font-semibold">Leaderboard</h3>
                  <IndividualLeaderboard rows={individualRows} />
                </div>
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
                        i === activeIndex && "border-ring ring-1 ring-ring/30"
                      )}
                    >
                      <div className="flex items-start justify-between gap-2 px-0.5">
                        <span className="text-xs text-muted-foreground tabular-nums">
                          {i + 1}
                        </span>
                        <span className="line-clamp-1 min-w-0 text-xs font-medium">
                          {slide.label.trim() !== ""
                            ? slide.label
                            : `Slide ${i + 1}`}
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
