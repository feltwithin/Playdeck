"use client"

import { useCallback, useMemo, useState } from "react"
import Link from "next/link"
import { useMutation } from "convex/react"
import { MotionConfig } from "framer-motion"
import { ArrowLeft, Users } from "lucide-react"

import { api } from "@/convex/_generated/api"
import type { Id } from "@/convex/_generated/dataModel"
import { Button, buttonVariants, cn, toast } from "@/design-system"
import { deckSlidesToViews } from "@/features/decks/deck-map"
import {
  presenterRevealSlidesFromSources,
  slidesToMarkdownDocument,
} from "@/features/decks/slide-markdown-document"
import {
  buildGameLeaderboard,
  previousGameLeaderboard,
  type GameLeaderboardRow,
} from "@/features/game/game-leaderboard"
import {
  useCueOnChange,
  useGameSound,
  useTimerCues,
} from "@/features/game/game-sound"
import {
  findGameQuestion,
  gameQuestionsFromSlides,
  nextUnplayedQuestion,
  playedQuestionKeys,
  type GameQuestion,
} from "@/features/game/game-questions"
import { useServerSecondsLeft } from "@/features/game/use-server-clock"
import { useAuthUser } from "@/features/live/auth-provider"
import { getConvexDb } from "@/features/live/convex-provider"
import { resultForQuestion } from "@/features/live/live-bundle"
import {
  endLiveSession,
  goLive,
  kickPlayer,
  toErrorMessage,
} from "@/features/live/live-session-mutations"
import {
  countQuestionAnswers,
  findQuestionState,
} from "@/features/live/live-session-state"
import type {
  GamePhase,
  LiveSessionDoc,
  PlayerDoc,
  QuestionResultDoc,
} from "@/features/live/types"
import { useDeck } from "@/features/live/use-decks"
import {
  useLiveSession,
  useLiveSessionCollections,
  useLiveSessionForDeck,
} from "@/features/live/use-live-session"
import {
  loadQuestionDurationPreference,
  saveQuestionDurationPreference,
} from "@/features/slides/use-question-countdown"

import {
  GameCountdownScreen,
  GameLeaderboardScreen,
  GameLobbyScreen,
  GamePodiumScreen,
  GameQuestionScreen,
  GameRevealScreen,
  PhaseTransition,
} from "./game-screens"
import { SoundToggle } from "./sound-toggle"

const DURATION_CHOICES = [10, 20, 30, 45, 60, 90, 120] as const

/** Host screen for a game session: the projected stage plus host controls. */
export function GameHostClient({ deckId }: { deckId: string }) {
  const { user, loading: authLoading } = useAuthUser()
  const deckState = useDeck(user?.uid, deckId)
  const deck = deckState.data
  const views = useMemo(() => (deck ? deckSlidesToViews(deck) : []), [deck])

  const deckLive = useLiveSessionForDeck(user?.uid ?? null, deckId)
  const liveSessionId = deckLive.data?.id ?? null
  const sessionState = useLiveSession(liveSessionId)
  const session = sessionState.data
  const isGame = session?.mode === "game" && session.status === "live"
  const cols = useLiveSessionCollections(isGame ? liveSessionId : null, {
    activeQuestionKey: session?.gameQuestionKey ?? null,
  })

  // While live, the frozen session markdown is the source of truth so
  // question keys match the stored rounds.
  const slides = useMemo(
    () =>
      presenterRevealSlidesFromSources({
        liveMarkdown: isGame ? session?.markdown : undefined,
        deckViews: views,
      }),
    [isGame, session?.markdown, views]
  )
  const questions = useMemo(() => gameQuestionsFromSlides(slides), [slides])

  const [durationSec, setDurationSec] = useState(loadQuestionDurationPreference)
  const [busy, setBusy] = useState(false)
  const [confirmEnd, setConfirmEnd] = useState(false)

  const startQuestionMutation = useMutation(api.game.startQuestion)
  const advanceMutation = useMutation(api.game.advance)
  const finishMutation = useMutation(api.game.finish)
  const playAgainMutation = useMutation(api.game.playAgain)

  /** Serialize host actions and surface failures as toasts. */
  const run = useCallback(
    async (label: string, action: () => Promise<unknown>) => {
      setBusy(true)
      try {
        await action()
      } catch (e) {
        toast.error(label, { description: toErrorMessage(e) ?? undefined })
      } finally {
        setBusy(false)
      }
    },
    []
  )

  const openLobby = useCallback(async () => {
    if (!deck) return
    const markdown =
      deck.markdown.trim() !== ""
        ? deck.markdown
        : slidesToMarkdownDocument(views)
    await run("Could not open the game", async () => {
      const result = await goLive(
        getConvexDb(),
        user?.uid ?? "",
        deckId,
        deck.title,
        markdown,
        views.length,
        0,
        "game"
      )
      if (!result.ok) throw new Error(result.error)
    })
  }, [deck, deckId, run, user?.uid, views])

  const sessionId = liveSessionId as Id<"liveSessions"> | null

  const startQuestion = useCallback(
    (next: GameQuestion) => {
      if (!sessionId) return
      void run("Could not start the question", () =>
        startQuestionMutation({
          sessionId,
          questionKey: next.question.questionKey,
          slideIndex: next.slideIndex,
          slideCount: slides.length,
          correctOptionIndex: next.question.correctOptionIndex,
          optionCount: next.question.options.length,
          durationSec,
        })
      )
    },
    [durationSec, run, sessionId, slides.length, startQuestionMutation]
  )

  const leaderboard = useMemo(
    () => buildGameLeaderboard(cols.players.data),
    [cols.players.data]
  )

  if (authLoading || deckState.loading || deckLive.loading) {
    return <Centered>Loading…</Centered>
  }
  if (!deck) {
    return (
      <Centered>
        <p>Deck not found.</p>
        <Link
          href="/presenter/decks"
          className={buttonVariants({ variant: "outline" })}
        >
          Back to decks
        </Link>
      </Centered>
    )
  }

  const backHref = `/presenter/decks/${deckId}`

  if (!isGame || !session || !sessionId) {
    const slidesSessionLive =
      session?.status === "live" && session.mode !== "game"
    return (
      <Centered>
        <p className="rounded-full bg-brand-soft px-3 py-1 text-sm font-bold text-brand-edge">
          Game mode
        </p>
        <h1 className="max-w-2xl text-4xl font-extrabold tracking-[-0.03em] text-balance sm:text-5xl">
          {deck.title}
        </h1>
        {questions.length === 0 ? (
          <p className="max-w-md text-muted-foreground">
            This deck has no question slides yet. Add a few questions to play it
            as a game.
          </p>
        ) : (
          <>
            <p className="text-muted-foreground">
              {questions.length}{" "}
              {questions.length === 1 ? "question" : "questions"} · content
              slides are skipped
            </p>
            <DurationPicker value={durationSec} onChange={setDurationSec} />
            {slidesSessionLive ? (
              <p className="max-w-md text-sm text-muted-foreground">
                This deck is live in slides mode. Opening the game switches that
                session to game mode and resets its scores (same join code).
              </p>
            ) : null}
            <Button
              variant="brand"
              size="lg"
              disabled={busy}
              onClick={() => void openLobby()}
            >
              {busy ? "Opening…" : "Open game lobby"}
            </Button>
          </>
        )}
        <Link href={backHref} className={buttonVariants({ variant: "ghost" })}>
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back to deck
        </Link>
      </Centered>
    )
  }

  const phase = session.gamePhase ?? "lobby"
  const played = playedQuestionKeys(cols.questionStates.data)
  const current = findGameQuestion(questions, session.gameQuestionKey)
  const next = nextUnplayedQuestion(questions, played, session.gameQuestionKey)
  const questionKey = current?.question.questionKey ?? ""
  const state = questionKey
    ? findQuestionState(cols.questionStates.data, questionKey)
    : null
  const players = cols.players.data
  const total = questions.length

  return (
    <HostStage
      deckTitle={deck.title}
      joinCode={session.joinCode}
      playerCount={players.length}
      backHref={backHref}
      phase={phase}
      session={session}
      current={current}
      total={total}
      stateDeadlineMs={state?.deadlineMs ?? null}
      stateDurationSec={state?.durationSec ?? null}
      answeredCount={
        questionKey
          ? countQuestionAnswers(cols.questionSubmissions.data, questionKey)
          : 0
      }
      result={
        questionKey
          ? resultForQuestion(cols.questionResults.data, questionKey)
          : null
      }
      players={players}
      leaderboard={leaderboard}
      onKick={(uid) =>
        void run("Could not remove player", () =>
          kickPlayer(getConvexDb(), sessionId, user?.uid ?? "", uid)
        )
      }
      controls={
        <>
          {phase === "lobby" ||
          phase === "reveal" ||
          phase === "leaderboard" ? (
            <DurationPicker
              value={durationSec}
              onChange={setDurationSec}
              compact
            />
          ) : null}
          <div className="flex-1" />
          {phase !== "podium" && phase !== "lobby" ? (
            <Button
              variant="ghost"
              disabled={busy}
              onClick={() =>
                void run("Could not finish the game", () =>
                  finishMutation({ sessionId })
                )
              }
            >
              Finish game
            </Button>
          ) : null}
          {phase === "lobby" ? (
            <Button
              variant="brand"
              size="lg"
              disabled={busy || !next || players.length === 0}
              title={
                players.length === 0 ? "Waiting for players to join" : undefined
              }
              onClick={() => next && startQuestion(next)}
            >
              Start game
            </Button>
          ) : phase === "countdown" ? (
            <Button
              size="lg"
              variant="outline"
              disabled={busy}
              onClick={() =>
                void run("Could not skip", () => advanceMutation({ sessionId }))
              }
            >
              Skip countdown
            </Button>
          ) : phase === "question" ? (
            <Button
              size="lg"
              variant="outline"
              disabled={busy}
              onClick={() =>
                void run("Could not end the question", () =>
                  advanceMutation({ sessionId })
                )
              }
            >
              End question now
            </Button>
          ) : phase === "reveal" ? (
            <Button
              variant="brand"
              size="lg"
              disabled={busy}
              onClick={() =>
                void run("Could not show the leaderboard", () =>
                  advanceMutation({ sessionId })
                )
              }
            >
              Leaderboard
            </Button>
          ) : phase === "leaderboard" ? (
            next ? (
              <Button
                variant="brand"
                size="lg"
                disabled={busy}
                onClick={() => startQuestion(next)}
              >
                Next question ({next.number}/{total})
              </Button>
            ) : (
              <Button
                variant="brand"
                size="lg"
                disabled={busy}
                onClick={() =>
                  void run("Could not finish the game", () =>
                    finishMutation({ sessionId })
                  )
                }
              >
                Final results
              </Button>
            )
          ) : (
            <>
              <Button
                size="lg"
                variant="outline"
                disabled={busy}
                onClick={() =>
                  void run("Could not restart", () =>
                    playAgainMutation({ sessionId })
                  )
                }
              >
                Play again
              </Button>
              {confirmEnd ? (
                <Button
                  size="lg"
                  variant="destructive"
                  disabled={busy}
                  onClick={() =>
                    void run("Could not end the session", () =>
                      endLiveSession(getConvexDb(), sessionId)
                    )
                  }
                >
                  Confirm end session
                </Button>
              ) : (
                <Button
                  variant="brand"
                  size="lg"
                  disabled={busy}
                  onClick={() => setConfirmEnd(true)}
                >
                  End session
                </Button>
              )}
            </>
          )}
        </>
      }
    />
  )
}

function HostStage({
  deckTitle,
  joinCode,
  playerCount,
  backHref,
  phase,
  current,
  total,
  session,
  stateDeadlineMs,
  stateDurationSec,
  answeredCount,
  result,
  players,
  leaderboard,
  onKick,
  controls,
}: {
  deckTitle: string
  joinCode: string | null
  playerCount: number
  backHref: string
  phase: GamePhase
  current: GameQuestion | null
  total: number
  session: LiveSessionDoc
  stateDeadlineMs: number | null
  stateDurationSec: number | null
  answeredCount: number
  result: QuestionResultDoc | null
  players: PlayerDoc[]
  leaderboard: GameLeaderboardRow[]
  onKick: (uid: string) => void
  controls: React.ReactNode
}) {
  const countdownLeft = useServerSecondsLeft(
    phase === "countdown" ? session.phaseEndsAtMs : null
  )
  const questionLeft = useServerSecondsLeft(
    phase === "question" ? stateDeadlineMs : null
  )

  const sound = useGameSound("host")
  useTimerCues(sound.play, phase, countdownLeft, questionLeft)
  useCueOnChange(phase, sound.play, (next) =>
    next === "reveal" ? "reveal" : null
  )
  useCueOnChange(playerCount, sound.play, (next, prev) =>
    phase === "lobby" && next > prev ? "join" : null
  )

  let screen: React.ReactNode
  if (phase === "podium") {
    screen = (
      <GamePodiumScreen
        rows={leaderboard}
        onStep={(step) => {
          if (step === 1 || step === 2) sound.play("reveal")
          if (step === 3) sound.play("fanfare")
        }}
      />
    )
  } else if (phase === "leaderboard") {
    screen = (
      <GameLeaderboardScreen
        rows={leaderboard}
        previousRows={previousGameLeaderboard(players)}
      />
    )
  } else if (phase === "lobby" || !current) {
    screen = (
      <GameLobbyScreen joinCode={joinCode} players={players} onKick={onKick} />
    )
  } else if (phase === "countdown") {
    screen = (
      <GameCountdownScreen
        question={current.question}
        number={current.number}
        total={total}
        secondsLeft={countdownLeft}
      />
    )
  } else if (phase === "question") {
    screen = (
      <GameQuestionScreen
        question={current.question}
        number={current.number}
        total={total}
        secondsLeft={questionLeft}
        durationSec={stateDurationSec}
        answeredCount={answeredCount}
        playerCount={playerCount}
      />
    )
  } else {
    screen = (
      <GameRevealScreen
        question={current.question}
        number={current.number}
        total={total}
        counts={result?.counts ?? []}
        answeredCount={result?.answeredCount ?? 0}
      />
    )
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="pattern-dots flex min-h-svh flex-col overflow-x-hidden">
        <header className="flex items-center gap-3 px-4 py-3 text-sm">
          <Link
            href={backHref}
            className={cn(
              buttonVariants({ variant: "ghost", size: "sm" }),
              "-ml-2"
            )}
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            <span className="sr-only sm:not-sr-only">Deck</span>
          </Link>
          <span className="min-w-0 flex-1 truncate font-bold">{deckTitle}</span>
          {joinCode && phase !== "lobby" ? (
            <span className="rounded-full border-2 border-border bg-card px-3 py-1 font-bold text-muted-foreground tabular-nums">
              PIN <span className="font-mono text-foreground">{joinCode}</span>
            </span>
          ) : null}
          <span className="flex items-center gap-1 rounded-full border-2 border-border bg-card px-3 py-1 font-bold text-muted-foreground">
            <Users className="size-4" aria-hidden="true" />
            <span className="tabular-nums">{playerCount}</span>
          </span>
          <SoundToggle
            enabled={sound.enabled}
            onToggle={sound.toggle}
            className="-mr-2"
          />
        </header>
        <main className="flex flex-1 flex-col">
          <PhaseTransition
            phaseKey={`${phase}:${current?.question.questionKey ?? ""}`}
          >
            {screen}
          </PhaseTransition>
        </main>
        <footer className="flex flex-wrap items-center gap-2 border-t-2 border-border bg-card px-4 py-3">
          {controls}
        </footer>
      </div>
    </MotionConfig>
  )
}

function DurationPicker({
  value,
  onChange,
  compact,
}: {
  value: number
  onChange: (next: number) => void
  compact?: boolean
}) {
  const choices = (DURATION_CHOICES as readonly number[]).includes(value)
    ? DURATION_CHOICES
    : [...DURATION_CHOICES, value].sort((a, b) => a - b)
  return (
    <label
      className={cn("flex items-center gap-2 text-sm", !compact && "text-base")}
    >
      <span className="font-semibold text-muted-foreground">
        Time per question
      </span>
      <select
        className="h-10 cursor-pointer rounded-full border-2 border-border bg-card px-3 font-bold transition-colors outline-none hover:border-brand/40 focus-visible:border-brand focus-visible:ring-4 focus-visible:ring-ring/25"
        value={value}
        onChange={(event) => {
          const next = Number.parseInt(event.target.value, 10)
          onChange(next)
          saveQuestionDurationPreference(next)
        }}
      >
        {choices.map((sec) => (
          <option key={sec} value={sec}>
            {sec}s
          </option>
        ))}
      </select>
    </label>
  )
}

function Centered({ children }: { children: React.ReactNode }) {
  return (
    <div className="pattern-dots flex min-h-svh flex-col items-center justify-center gap-5 p-6 text-center">
      {children}
    </div>
  )
}
