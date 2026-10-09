"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import { MotionConfig } from "framer-motion"

import { buttonVariants, toast } from "@/design-system"
import { INPUT_INCORRECT_INDEX } from "@/features/decks/parse-slide-question"
import type { RevealSlideModel } from "@/features/decks/slide-timeline"
import type { MathAnswer } from "@/features/math-input/answer"
import {
  buildGameLeaderboard,
  previousGameLeaderboard,
} from "@/features/game/game-leaderboard"
import {
  useCueOnChange,
  useGameSound,
  useTimerCues,
} from "@/features/game/game-sound"
import {
  findGameQuestion,
  gameQuestionsFromSlides,
} from "@/features/game/game-questions"
import { useServerSecondsLeft } from "@/features/game/use-server-clock"
import { usePlayerPresence } from "@/features/game/use-player-presence"
import { getConvexDb } from "@/features/live/convex-provider"
import type { LiveBundle } from "@/features/live/live-bundle"
import { resultForQuestion } from "@/features/live/live-bundle"
import {
  submitQuestionAnswer,
  submitTypedQuestionAnswer,
} from "@/features/live/live-session-mutations"
import {
  findQuestionState,
  myQuestionAnswer,
} from "@/features/live/live-session-state"

import { AnimatedNumber } from "./animated-number"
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

export type GamePlayerProps = {
  sessionId: string
  uid: string
  displayName: string
  slides: RevealSlideModel[]
  bundle: LiveBundle
}

/** Player's game screen: renders whatever phase the server says. */
export function GamePlayer({
  sessionId,
  uid,
  displayName,
  slides,
  bundle,
}: GamePlayerProps) {
  const session = bundle.session
  const { isKicked } = usePlayerPresence({
    sessionId,
    uid,
    displayName,
    players: bundle.players,
    loading: bundle.loading,
  })

  const questions = useMemo(() => gameQuestionsFromSlides(slides), [slides])
  const phase = session?.gamePhase ?? "lobby"
  const current = findGameQuestion(questions, session?.gameQuestionKey)
  const questionKey = current?.question.questionKey ?? ""
  const state = questionKey
    ? findQuestionState(bundle.questionStates, questionKey)
    : null

  const countdownLeft = useServerSecondsLeft(
    phase === "countdown" ? session?.phaseEndsAtMs : null
  )
  const questionLeft = useServerSecondsLeft(
    phase === "question" ? state?.deadlineMs : null
  )

  const lockedAnswer = questionKey
    ? myQuestionAnswer(bundle.questionSubmissions, uid, questionKey)
    : null
  // Optimistic pick so the tile locks instantly; the server row confirms it.
  const [pending, setPending] = useState<{ key: string; index: number } | null>(
    null
  )
  const pendingIndex = pending?.key === questionKey ? pending.index : null
  const selectedIndex = lockedAnswer ?? pendingIndex

  const sound = useGameSound("player")
  useTimerCues(sound.play, phase, countdownLeft, questionLeft)
  useCueOnChange(phase, sound.play, (next) => {
    if (next !== "reveal" || !current) return null
    return lockedAnswer === current.question.correctOptionIndex
      ? "correct"
      : "wrong"
  })

  const handleAnswer = async (optionIndex: number) => {
    if (!current || selectedIndex != null) return
    const key = current.question.questionKey
    sound.play("lock")
    setPending({ key, index: optionIndex })
    const result = await submitQuestionAnswer(getConvexDb(), sessionId, uid, {
      questionKey: key,
      optionIndex,
      optionCount: current.question.options.length,
    })
    if (!result.ok) {
      setPending(null)
      toast.error(result.error)
    }
  }

  const handleInputAnswer = async (responses: MathAnswer[]) => {
    if (!current || selectedIndex != null) return
    const question = current.question
    sound.play("lock")
    // Lock the screen at once; the real outcome (0/1) comes back on the row.
    setPending({ key: question.questionKey, index: INPUT_INCORRECT_INDEX })
    const result = await submitTypedQuestionAnswer(
      getConvexDb(),
      sessionId,
      uid,
      question,
      responses
    )
    if (!result.ok) {
      setPending(null)
      toast.error(result.error)
    }
  }

  const leaderboard = useMemo(
    () => buildGameLeaderboard(bundle.players),
    [bundle.players]
  )
  const me = leaderboard.find((row) => row.uid === uid)

  if (isKicked) {
    return (
      <Shell>
        <div className="flex flex-1 flex-col items-center justify-center gap-4 p-6 text-center">
          <h2 className="text-3xl font-extrabold tracking-[-0.02em]">
            You were removed from this game
          </h2>
          <Link href="/join" className={buttonVariants({ variant: "outline" })}>
            Join another game
          </Link>
        </div>
      </Shell>
    )
  }

  const total = questions.length
  let screen: React.ReactNode
  if (phase === "lobby" || !current) {
    screen =
      phase === "podium" ? (
        <GamePodiumScreen rows={leaderboard} meUid={uid} />
      ) : phase === "leaderboard" ? (
        <GameLeaderboardScreen rows={leaderboard} meUid={uid} />
      ) : (
        <GameLobbyScreen
          joinCode={session?.joinCode ?? null}
          players={bundle.players}
          meUid={uid}
        />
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
        key={questionKey}
        question={current.question}
        number={current.number}
        total={total}
        secondsLeft={questionLeft}
        durationSec={state?.durationSec ?? null}
        selectedIndex={selectedIndex}
        onAnswer={(index) => void handleAnswer(index)}
        onInputAnswer={(responses) => void handleInputAnswer(responses)}
      />
    )
  } else if (phase === "reveal") {
    const result = resultForQuestion(bundle.questionResults, questionKey)
    screen = (
      <GameRevealScreen
        question={current.question}
        number={current.number}
        total={total}
        counts={result?.counts ?? []}
        answeredCount={result?.answeredCount ?? 0}
        me={{
          selectedIndex: lockedAnswer,
          points: me?.lastQuestionPoints ?? null,
          streak: me?.streak ?? 0,
        }}
      />
    )
  } else if (phase === "leaderboard") {
    screen = (
      <GameLeaderboardScreen
        rows={leaderboard}
        previousRows={previousGameLeaderboard(bundle.players)}
        meUid={uid}
      />
    )
  } else {
    screen = <GamePodiumScreen rows={leaderboard} meUid={uid} />
  }

  return (
    <Shell
      footer={
        <>
          <span className="min-w-0 flex-1 truncate font-bold">
            {me?.name ?? displayName}
          </span>
          {me ? (
            <span className="rounded-full bg-brand-soft px-3 py-1 font-extrabold text-brand-edge tabular-nums">
              <AnimatedNumber value={me.playPoints} /> pts
            </span>
          ) : null}
          <SoundToggle
            enabled={sound.enabled}
            onToggle={sound.toggle}
            className="-mr-2"
          />
        </>
      }
    >
      <PhaseTransition phaseKey={`${phase}:${questionKey}`}>
        {screen}
      </PhaseTransition>
    </Shell>
  )
}

function Shell({
  children,
  footer,
}: {
  children: React.ReactNode
  footer?: React.ReactNode
}) {
  return (
    <MotionConfig reducedMotion="user">
      <div className="pattern-dots flex min-h-svh flex-col overflow-x-hidden">
        <main className="flex flex-1 flex-col">{children}</main>
        {footer ? (
          <footer className="flex items-center gap-4 border-t-2 border-border bg-card px-4 py-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] text-sm">
            {footer}
          </footer>
        ) : null}
      </div>
    </MotionConfig>
  )
}
