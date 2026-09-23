"use client"

import { useMemo, useState } from "react"
import Link from "next/link"

import { buttonVariants, toast } from "@/design-system"
import type { RevealSlideModel } from "@/features/decks/slide-timeline"
import { buildGameLeaderboard } from "@/features/game/game-leaderboard"
import {
  findGameQuestion,
  gameQuestionsFromSlides,
} from "@/features/game/game-questions"
import { useServerSecondsLeft } from "@/features/game/use-server-clock"
import { usePlayerPresence } from "@/features/game/use-player-presence"
import { getConvexDb } from "@/features/live/convex-provider"
import type { LiveBundle } from "@/features/live/live-bundle"
import { resultForQuestion } from "@/features/live/live-bundle"
import { submitQuestionAnswer } from "@/features/live/live-session-mutations"
import {
  findQuestionState,
  myQuestionAnswer,
} from "@/features/live/live-session-state"

import {
  GameCountdownScreen,
  GameLeaderboardScreen,
  GameLobbyScreen,
  GamePodiumScreen,
  GameQuestionScreen,
  GameRevealScreen,
} from "./game-screens"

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

  const handleAnswer = async (optionIndex: number) => {
    if (!current || selectedIndex != null) return
    const key = current.question.questionKey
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

  const leaderboard = useMemo(
    () => buildGameLeaderboard(bundle.players),
    [bundle.players]
  )
  const me = leaderboard.find((row) => row.uid === uid)

  if (isKicked) {
    return (
      <Shell>
        <div className="flex flex-1 flex-col items-center justify-center gap-4 p-6 text-center">
          <h2 className="font-display text-3xl">You were removed from this game</h2>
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
        <GameLobbyScreen joinCode={session?.joinCode ?? null} players={bundle.players} meUid={uid} />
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
    screen = <GameLeaderboardScreen rows={leaderboard} meUid={uid} />
  } else {
    screen = <GamePodiumScreen rows={leaderboard} meUid={uid} />
  }

  return (
    <Shell
      footer={
        me ? (
          <>
            <span className="truncate font-medium">{me.name}</span>
            <span className="font-mono tabular-nums">{me.playPoints} pts</span>
          </>
        ) : (
          <span className="truncate font-medium">{displayName}</span>
        )
      }
    >
      {screen}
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
    <div className="flex min-h-svh flex-col bg-background">
      <main className="flex flex-1 flex-col">{children}</main>
      {footer ? (
        <footer className="flex items-center justify-between gap-4 border-t px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] text-sm">
          {footer}
        </footer>
      ) : null}
    </div>
  )
}
