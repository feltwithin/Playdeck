"use client"

import { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import {
  ArrowDown,
  ArrowUp,
  Check,
  Flame,
  Trophy,
  Users,
  X,
} from "lucide-react"

import { Button, cn } from "@/design-system"
import type { QuestionBlock } from "@/features/decks/parse-slide-question"
import {
  expectedAnswerLatex,
  isSingleInput,
  type MathAnswer,
} from "@/features/math-input/answer"
import { LatexMath } from "@/features/math-input/components/latex-math"
import { MathAnswerFields } from "@/features/math-input/components/math-answer-fields"
import {
  type GameLeaderboardRow,
  ordinal,
  pointsBehindNext,
} from "@/features/game/game-leaderboard"

import { AnimatedNumber } from "./animated-number"
import { AnswerShape, answerStyle } from "./answer-shape"
import { Confetti } from "./confetti"
import { GameMarkdown } from "./markdown"

/**
 * Presentational game screens shared by the host stage and the player view.
 * No data fetching here: the host/player roots derive props from the live
 * bundle, so every screen is a pure function of server state.
 *
 * Motion: roots wrap these in <MotionConfig reducedMotion="user">, which
 * turns transform/layout animation off for reduced-motion users; staged
 * sequences (leaderboard reorder, podium) also skip ahead explicitly.
 */

type RosterPlayer = { uid: string; name: string }

/** Crossfade between phases; key by phase (+ question) so each swap animates. */
export function PhaseTransition({
  phaseKey,
  children,
}: {
  phaseKey: string
  children: React.ReactNode
}) {
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={phaseKey}
        className="flex flex-1 flex-col"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -16 }}
        transition={{ duration: 0.22, ease: "easeOut" }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  )
}

export function GameLobbyScreen({
  joinCode,
  players,
  meUid,
  onKick,
}: {
  joinCode: string | null
  players: readonly RosterPlayer[]
  /** Player view: highlights "you". Omit on the host stage. */
  meUid?: string
  /** Host only: remove a player from the lobby. */
  onKick?: (uid: string) => void
}) {
  const me = meUid ? players.find((p) => p.uid === meUid) : null
  return (
    <div className="flex w-full flex-1 flex-col items-center gap-8 px-6 py-10 text-center">
      {meUid ? (
        <div className="space-y-3">
          <p className="text-lg font-bold text-success-edge">You&apos;re in!</p>
          <p className="text-4xl font-extrabold tracking-[-0.03em] sm:text-5xl">
            {me?.name ?? "…"}
          </p>
          <p className="text-muted-foreground">
            See your name on the big screen? Waiting for the host to start.
          </p>
        </div>
      ) : (
        <div className="flex flex-col items-center gap-4 rounded-[2rem] border-2 border-border bg-card px-8 pt-6 pb-8 shadow-chunky sm:px-14">
          <p className="text-lg text-muted-foreground">
            Join at <span className="font-bold text-foreground">/join</span>{" "}
            with game PIN
          </p>
          <p className="font-mono text-6xl font-bold tracking-[0.2em] tabular-nums sm:text-8xl">
            {joinCode ?? "······"}
          </p>
        </div>
      )}

      <div className="w-full max-w-4xl">
        <p className="mb-4 flex items-center justify-center gap-2 text-sm font-bold text-muted-foreground">
          <Users className="size-4" aria-hidden="true" />
          <span aria-live="polite">
            {players.length} {players.length === 1 ? "player" : "players"}
          </span>
        </p>
        {players.length === 0 ? (
          <p className="text-muted-foreground">Waiting for players…</p>
        ) : (
          <ul className="flex flex-wrap justify-center gap-2">
            <AnimatePresence initial={false}>
              {players.map((player) => (
                <motion.li
                  key={player.uid}
                  layout
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.5, opacity: 0 }}
                  transition={{ type: "spring", stiffness: 500, damping: 28 }}
                  className={cn(
                    "flex items-center gap-1 rounded-full border-2 border-border bg-card px-4 py-2 text-base font-bold shadow-chunky-sm",
                    player.uid === meUid &&
                      "border-brand-edge bg-brand text-brand-foreground"
                  )}
                >
                  {player.name}
                  {onKick ? (
                    <button
                      type="button"
                      onClick={() => onKick(player.uid)}
                      className="-mr-2 ml-1 rounded-full p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-4 focus-visible:ring-ring/35 focus-visible:outline-none"
                      aria-label={`Remove ${player.name}`}
                    >
                      <X className="size-3.5" aria-hidden="true" />
                    </button>
                  ) : null}
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        )}
      </div>
    </div>
  )
}

function QuestionHeader({
  number,
  total,
  right,
}: {
  number: number
  total: number
  right?: React.ReactNode
}) {
  return (
    <div className="flex w-full items-center justify-between gap-4 text-sm font-bold text-muted-foreground">
      <span className="rounded-full border-2 border-border bg-card px-3 py-1 tabular-nums">
        Question {number} of {total}
      </span>
      {right}
    </div>
  )
}

export function GameCountdownScreen({
  question,
  number,
  total,
  secondsLeft,
}: {
  question: QuestionBlock
  number: number
  total: number
  secondsLeft: number | null
}) {
  return (
    <div className="flex w-full flex-1 flex-col items-center gap-10 px-6 py-8">
      <QuestionHeader number={number} total={total} />
      <GameMarkdown
        markdown={question.prompt}
        className="max-w-4xl text-center text-3xl leading-tight font-extrabold tracking-[-0.02em] text-balance sm:text-5xl"
      />
      <div
        className="flex size-32 items-center justify-center rounded-full bg-brand text-6xl font-extrabold text-brand-foreground tabular-nums shadow-[0_6px_0_var(--brand-edge)]"
        role="timer"
        aria-live="assertive"
      >
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={secondsLeft ?? "go"}
            initial={{ scale: 1.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.4, opacity: 0 }}
            transition={{ type: "spring", stiffness: 420, damping: 22 }}
          >
            {secondsLeft != null && secondsLeft > 0 ? secondsLeft : "Go!"}
          </motion.span>
        </AnimatePresence>
      </div>
    </div>
  )
}

export function TimerBadge({
  secondsLeft,
  durationSec,
}: {
  secondsLeft: number | null
  durationSec: number | null
}) {
  if (secondsLeft == null) return null
  const urgent = secondsLeft <= 5
  const fraction =
    durationSec && durationSec > 0 ? Math.min(1, secondsLeft / durationSec) : 1
  return (
    <div className="flex items-center gap-3">
      <div className="hidden h-3 w-36 overflow-hidden rounded-full border-2 border-border bg-card sm:block">
        <div
          className={cn(
            "h-full rounded-full bg-brand transition-[width,background-color] duration-1000 ease-linear motion-reduce:transition-none",
            urgent && "bg-warning"
          )}
          style={{ width: `${fraction * 100}%` }}
        />
      </div>
      <motion.span
        key={urgent ? secondsLeft : "calm"}
        role="timer"
        aria-label={`${secondsLeft} seconds left`}
        initial={urgent ? { scale: 1.25 } : false}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 500, damping: 18 }}
        className={cn(
          "flex size-12 items-center justify-center rounded-full bg-brand text-xl font-extrabold text-brand-foreground tabular-nums shadow-[0_3px_0_var(--brand-edge)]",
          urgent &&
            "bg-warning text-warning-foreground shadow-[0_3px_0_var(--warning-edge)]"
        )}
      >
        {secondsLeft}
      </motion.span>
    </div>
  )
}

export function GameQuestionScreen({
  question,
  number,
  total,
  secondsLeft,
  durationSec,
  selectedIndex,
  onAnswer,
  answeredCount,
  playerCount,
  onInputAnswer,
}: {
  question: QuestionBlock
  number: number
  total: number
  secondsLeft: number | null
  durationSec: number | null
  /** Player's locked answer (or optimistic pick). */
  selectedIndex?: number | null
  /** Player only; omit to render read-only tiles (host stage). */
  onAnswer?: (optionIndex: number) => void
  /** Player only, typed-answer questions. */
  onInputAnswer?: (responses: MathAnswer[]) => void
  answeredCount?: number
  playerCount?: number
}) {
  const typed = question.input != null
  const canAnswer =
    onAnswer != null && selectedIndex == null && secondsLeft !== 0
  // Typed questions have no tiles, so number keys must not answer them.
  const optionCount = typed ? 0 : question.options.length

  // Number keys 1–n answer instantly, like tapping a tile.
  useEffect(() => {
    if (!canAnswer) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return
      const target = event.target
      if (
        target instanceof Element &&
        target.closest("input, textarea, select, [contenteditable=true]")
      ) {
        return
      }
      const n = Number.parseInt(event.key, 10)
      if (Number.isInteger(n) && n >= 1 && n <= optionCount) {
        event.preventDefault()
        onAnswer(n - 1)
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [canAnswer, onAnswer, optionCount])

  const answered = selectedIndex != null
  return (
    <div className="flex w-full flex-1 flex-col gap-6 px-4 py-6 sm:px-8">
      <QuestionHeader
        number={number}
        total={total}
        right={
          <div className="flex items-center gap-4">
            {answeredCount != null && playerCount != null ? (
              <span aria-live="polite" className="tabular-nums">
                {answeredCount}/{playerCount} answered
              </span>
            ) : null}
            <TimerBadge secondsLeft={secondsLeft} durationSec={durationSec} />
          </div>
        }
      />
      <GameMarkdown
        markdown={question.prompt}
        className="mx-auto max-w-4xl text-center text-2xl leading-tight font-extrabold tracking-[-0.02em] text-balance sm:text-4xl"
      />
      {typed ? (
        <TypedGameAnswer
          question={question}
          locked={selectedIndex != null || secondsLeft === 0}
          onSubmit={onInputAnswer}
        />
      ) : (
        <div
          role={onAnswer ? "group" : undefined}
          aria-label={onAnswer ? "Answers" : undefined}
          className="mx-auto grid w-full max-w-5xl flex-1 auto-rows-fr grid-cols-1 gap-3 sm:grid-cols-2"
        >
          {question.options.map((option, index) => {
            const style = answerStyle(index)
            const isPicked = selectedIndex === index
            const content = (
              <>
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-white/20">
                  <AnswerShape index={index} className="size-7" />
                </span>
                <GameMarkdown
                  as="span"
                  markdown={option.text}
                  className="flex-1 text-left text-lg font-bold sm:text-2xl"
                />
                {onAnswer ? (
                  <kbd className="hidden rounded-lg bg-black/15 px-2 py-0.5 font-mono text-sm font-bold sm:inline">
                    {index + 1}
                  </kbd>
                ) : null}
              </>
            )
            const tileClass = cn(
              "flex min-h-20 items-center gap-4 rounded-2xl px-4 py-4 shadow-[0_5px_0_var(--tile-edge)] sm:px-5",
              style.tile,
              isPicked &&
                "ring-4 ring-foreground ring-offset-4 ring-offset-background"
            )
            // Tiles deal in one after another, then dim/pop on lock-in.
            const tileMotion = {
              initial: { opacity: 0, y: 18, scale: 0.96 },
              animate: {
                opacity: answered && !isPicked ? 0.3 : 1,
                y: 0,
                scale: isPicked ? 1.02 : 1,
              },
              transition: {
                type: "spring" as const,
                stiffness: 420,
                damping: 30,
                delay: answered ? 0 : index * 0.06,
              },
            }
            if (!onAnswer) {
              return (
                <motion.div key={index} className={tileClass} {...tileMotion}>
                  <span className="sr-only">{style.label}:</span>
                  {content}
                </motion.div>
              )
            }
            return (
              <motion.button
                key={index}
                type="button"
                disabled={!canAnswer}
                onClick={() => onAnswer(index)}
                aria-pressed={isPicked}
                whileHover={canAnswer ? { scale: 1.015 } : undefined}
                whileTap={canAnswer ? { scale: 0.97 } : undefined}
                {...tileMotion}
                className={cn(
                  tileClass,
                  "touch-manipulation transition-[filter,box-shadow] duration-150 focus-visible:ring-4 focus-visible:ring-foreground/50 focus-visible:outline-none enabled:hover:brightness-110 enabled:active:shadow-[0_1px_0_var(--tile-edge)] disabled:cursor-default"
                )}
              >
                <span className="sr-only">{style.label}:</span>
                {content}
              </motion.button>
            )
          })}
        </div>
      )}
      {onAnswer || onInputAnswer ? (
        <p
          className="text-center text-sm font-semibold text-muted-foreground"
          aria-live="polite"
        >
          {answered
            ? "Answer locked in — waiting for everyone else…"
            : secondsLeft === 0
              ? "Time's up!"
              : typed
                ? "Type your answer, then submit."
                : "Tap an answer or press its number key."}
        </p>
      ) : null}
    </div>
  )
}

/** Typed-answer question body: a math input (player) or a note (host). */
function TypedGameAnswer({
  question,
  locked,
  onSubmit,
}: {
  question: QuestionBlock
  locked: boolean
  onSubmit?: (responses: MathAnswer[]) => void
}) {
  const [response, setResponse] = useState<MathAnswer[] | null>(null)
  const input = question.input
  const kind = input?.fields[0]?.answers[0]?.kind ?? "expression"
  if (!onSubmit) {
    return (
      <p className="mx-auto flex w-full max-w-3xl flex-1 items-center justify-center rounded-3xl border-2 border-dashed border-border-strong bg-card/60 px-6 py-10 text-center text-xl font-bold text-muted-foreground sm:text-2xl">
        {input && !isSingleInput(input)
          ? "Type your answers on your device"
          : kind === "matrix"
            ? "Type the matrix on your device"
            : "Type your answer on your device"}
      </p>
    )
  }
  return (
    <form
      className="mx-auto flex w-full max-w-xl flex-1 flex-col items-center gap-4"
      onSubmit={(event) => {
        event.preventDefault()
        if (response && !locked) onSubmit(response)
      }}
    >
      {input ? (
        <MathAnswerFields
          spec={input}
          onChange={setResponse}
          disabled={locked}
          className="w-full text-xl"
        />
      ) : null}
      <Button
        type="submit"
        variant="brand"
        size="lg"
        disabled={locked || response == null}
      >
        Submit answer
      </Button>
    </form>
  )
}

export type PlayerRoundResult = {
  selectedIndex: number | null
  points: number | null
  streak: number
}

export function GameRevealScreen({
  question,
  number,
  total,
  counts,
  answeredCount,
  me,
}: {
  question: QuestionBlock
  number: number
  total: number
  counts: readonly number[]
  answeredCount: number
  /** Player view: their own outcome banner. */
  me?: PlayerRoundResult
}) {
  const correctIndex = question.correctOptionIndex
  const max = Math.max(1, ...counts)
  return (
    <div className="flex w-full flex-1 flex-col gap-6 px-4 py-6 sm:px-8">
      <QuestionHeader
        number={number}
        total={total}
        right={
          <span className="tabular-nums">
            {answeredCount} {answeredCount === 1 ? "answer" : "answers"}
          </span>
        }
      />
      {me ? <RoundResultBanner me={me} correctIndex={correctIndex} /> : null}
      <GameMarkdown
        markdown={question.prompt}
        className="mx-auto max-w-4xl text-center text-xl leading-tight font-extrabold tracking-[-0.02em] text-balance sm:text-3xl"
      />
      {question.input ? (
        <div className="mx-auto w-full max-w-3xl rounded-2xl border-2 border-success bg-success-soft px-5 py-3 text-center shadow-[0_4px_0_var(--success-edge)]">
          <span className="text-sm font-bold text-success-edge">Answer</span>
          <LatexMath
            latex={expectedAnswerLatex(question.input)}
            display
            className="text-xl sm:text-2xl"
          />
        </div>
      ) : null}
      <ul
        className="mx-auto grid w-full max-w-5xl gap-2"
        aria-label="Answer breakdown"
      >
        {question.options.map((option, index) => {
          const style = answerStyle(index)
          const count = counts[index] ?? 0
          const isCorrect = index === correctIndex
          return (
            <li
              key={index}
              className={cn(
                "flex items-center gap-3 rounded-2xl border-2 bg-card p-2.5",
                isCorrect
                  ? "border-success bg-success-soft shadow-[0_4px_0_var(--success-edge)]"
                  : "border-border opacity-70"
              )}
            >
              {question.input ? null : (
                <span
                  className={cn(
                    "flex size-11 shrink-0 items-center justify-center rounded-xl shadow-[0_3px_0_var(--tile-edge)]",
                    style.tile
                  )}
                >
                  <AnswerShape index={index} />
                </span>
              )}
              <div className="min-w-0 flex-1">
                <GameMarkdown
                  as="span"
                  markdown={option.text}
                  className="block truncate text-base font-bold sm:text-lg"
                />
                <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-muted">
                  <motion.div
                    className={cn("h-full rounded-full", style.bar)}
                    initial={{ width: 0 }}
                    animate={{ width: `${(count / max) * 100}%` }}
                    transition={{
                      duration: 0.7,
                      ease: "easeOut",
                      delay: 0.15 + index * 0.05,
                    }}
                  />
                </div>
              </div>
              <span className="w-10 text-right text-lg font-extrabold tabular-nums">
                {count}
              </span>
              {isCorrect ? (
                <span
                  className="flex size-7 items-center justify-center rounded-full bg-success text-success-foreground"
                  aria-label="Correct answer"
                  role="img"
                >
                  <Check className="size-4" strokeWidth={3} aria-hidden />
                </span>
              ) : (
                <span className="size-7" aria-hidden="true" />
              )}
            </li>
          )
        })}
      </ul>
      {question.explanation ? (
        <GameMarkdown
          markdown={question.explanation}
          className="mx-auto max-w-3xl rounded-2xl border-2 border-brand/20 bg-brand-soft px-5 py-4 text-base [&_p+p]:mt-2"
        />
      ) : null}
    </div>
  )
}

function RoundResultBanner({
  me,
  correctIndex,
}: {
  me: PlayerRoundResult
  correctIndex: number
}) {
  const answered = me.selectedIndex != null
  const correct = answered && me.selectedIndex === correctIndex
  return (
    <motion.div
      role="status"
      initial={{ scale: 0.6, opacity: 0, rotate: correct ? -3 : 0 }}
      animate={
        correct
          ? { scale: 1, opacity: 1, rotate: 0 }
          : { scale: 1, opacity: 1, x: [0, -10, 10, -6, 6, 0] }
      }
      transition={{
        default: { type: "spring", stiffness: 380, damping: 18 },
        // Springs take two keyframes; the "nope" shake is a plain tween.
        x: { duration: 0.45, ease: "easeInOut", delay: 0.1 },
      }}
      className={cn(
        "mx-auto flex w-full max-w-md flex-col items-center gap-1 rounded-3xl px-6 py-5 text-center",
        correct
          ? "bg-success text-success-foreground shadow-[0_6px_0_var(--success-edge)]"
          : "bg-warning text-warning-foreground shadow-[0_6px_0_var(--warning-edge)]"
      )}
    >
      <p className="flex items-center gap-2 text-3xl font-extrabold tracking-[-0.02em]">
        {correct ? (
          <Check className="size-8" aria-hidden="true" />
        ) : (
          <X className="size-8" aria-hidden="true" />
        )}
        {correct ? "Correct!" : answered ? "Not quite" : "Time's up"}
      </p>
      {correct && me.points != null ? (
        <p className="text-2xl font-extrabold tabular-nums">+{me.points}</p>
      ) : null}
      {correct && me.streak >= 2 ? (
        <p className="flex items-center gap-1 text-sm font-bold">
          <Flame className="size-4" aria-hidden="true" />
          Answer streak {me.streak}
        </p>
      ) : null}
      {!correct ? (
        <p className="text-sm font-semibold opacity-90">
          {me.streak === 0 && answered ? "Streak lost. " : ""}
          You&apos;ll get the next one.
        </p>
      ) : null}
    </motion.div>
  )
}

function RankDelta({
  delta,
  onBrand,
}: {
  delta: number | null
  /** Row is on the brand fill (the player's own row). */
  onBrand?: boolean
}) {
  if (delta == null || delta === 0)
    return <span className="w-10" aria-hidden="true" />
  const up = delta > 0
  return (
    <span
      className={cn(
        "flex w-10 items-center justify-end gap-0.5 text-sm font-semibold tabular-nums",
        onBrand
          ? "text-brand-foreground/90"
          : up
            ? "text-success-edge"
            : "text-muted-foreground"
      )}
      aria-label={up ? `Up ${delta}` : `Down ${-delta}`}
    >
      {up ? (
        <ArrowUp className="size-3.5" aria-hidden="true" />
      ) : (
        <ArrowDown className="size-3.5" aria-hidden="true" />
      )}
      {Math.abs(delta)}
    </span>
  )
}

/** How long the old standings hold before rows slide into the new order. */
const LEADERBOARD_REORDER_DELAY_MS = 900

export function GameLeaderboardScreen({
  rows,
  previousRows,
  meUid,
  limit = 5,
}: {
  rows: readonly GameLeaderboardRow[]
  /** Standings before the last question; enables the reorder animation. */
  previousRows?: readonly GameLeaderboardRow[]
  meUid?: string
  limit?: number
}) {
  const reduceMotion = useReducedMotion()
  const [reordered, setReordered] = useState(previousRows == null)
  useEffect(() => {
    if (reordered) return
    const id = window.setTimeout(
      () => setReordered(true),
      LEADERBOARD_REORDER_DELAY_MS
    )
    return () => window.clearTimeout(id)
  }, [reordered])
  const showCurrent = reordered || reduceMotion === true || previousRows == null
  const shown = showCurrent ? rows : previousRows

  const top = shown.slice(0, limit)
  const me = meUid ? shown.find((row) => row.uid === meUid) : undefined
  const meOutsideTop = me != null && !top.some((row) => row.uid === me.uid)
  const finalMe = meUid ? rows.find((row) => row.uid === meUid) : undefined
  const behind = meUid ? pointsBehindNext(rows, meUid) : null
  return (
    <div className="flex w-full flex-1 flex-col items-center gap-6 px-4 py-8 sm:px-8">
      <h2 className="text-4xl font-extrabold tracking-[-0.03em]">
        Leaderboard
      </h2>
      <ol className="w-full max-w-2xl space-y-2">
        <AnimatePresence initial={false}>
          {top.map((row) => (
            <LeaderboardRow
              key={row.uid}
              row={row}
              isMe={row.uid === meUid}
              showDelta={showCurrent}
            />
          ))}
          {meOutsideTop ? (
            <motion.li
              key="gap"
              layout
              aria-hidden="true"
              className="text-center text-muted-foreground"
            >
              ⋯
            </motion.li>
          ) : null}
          {meOutsideTop ? (
            <LeaderboardRow
              key={me.uid}
              row={me}
              isMe
              showDelta={showCurrent}
            />
          ) : null}
        </AnimatePresence>
      </ol>
      {showCurrent && finalMe ? (
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center text-muted-foreground"
          role="status"
        >
          You&apos;re {ordinal(finalMe.rank)}
          {behind ? (
            <>
              {" "}
              — {behind.points} points behind {behind.name}
            </>
          ) : finalMe.rank === 1 ? (
            " — keep it up!"
          ) : null}
        </motion.p>
      ) : null}
    </div>
  )
}

function LeaderboardRow({
  row,
  isMe,
  showDelta,
}: {
  row: GameLeaderboardRow
  isMe: boolean
  showDelta: boolean
}) {
  return (
    <motion.li
      layout
      initial={{ opacity: 0, x: -24 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 24 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      aria-current={isMe ? "true" : undefined}
      className={cn(
        "flex items-center gap-4 rounded-2xl border-2 border-border bg-card px-4 py-3 text-lg shadow-chunky-sm sm:px-5",
        isMe && "border-brand-edge bg-brand text-brand-foreground"
      )}
    >
      <span
        className={cn(
          "flex size-9 shrink-0 items-center justify-center rounded-full bg-muted text-base font-extrabold tabular-nums",
          isMe && "bg-white/20"
        )}
      >
        {row.rank}
      </span>
      <span className="min-w-0 flex-1 truncate font-bold">{row.name}</span>
      {row.streak >= 2 ? (
        <span
          className={cn(
            "flex items-center gap-0.5 text-sm font-bold text-orange-500",
            isMe && "text-brand-foreground"
          )}
          aria-label={`Streak ${row.streak}`}
        >
          <Flame className="size-4" aria-hidden="true" />
          {row.streak}
        </span>
      ) : null}
      <AnimatedNumber
        value={row.playPoints}
        className="font-extrabold tabular-nums"
      />
      <RankDelta delta={showDelta ? row.rankDelta : null} onBrand={isMe} />
    </motion.li>
  )
}

const PODIUM_ORDER = [1, 0, 2] as const // 2nd, 1st, 3rd left→right
const PODIUM_HEIGHT = ["h-48", "h-36", "h-28"] as const

/** Podium reveal steps: 1 → 3rd, 2 → 2nd, 3 → 1st (+ confetti), 4 → summary. */
export const PODIUM_FINAL_STEP = 4
const PODIUM_STEP_DELAYS_MS = [700, 1300, 1600, 900] as const

export function GamePodiumScreen({
  rows,
  meUid,
  onStep,
}: {
  rows: readonly GameLeaderboardRow[]
  meUid?: string
  /** Fired as each place is revealed (host plays sound on these). */
  onStep?: (step: number) => void
}) {
  const reduceMotion = useReducedMotion()
  const [step, setStep] = useState(0)
  const onStepRef = useRef(onStep)
  useEffect(() => {
    onStepRef.current = onStep
  })
  useEffect(() => {
    if (step > 0) onStepRef.current?.(step)
    if (step >= PODIUM_FINAL_STEP) return
    const id = window.setTimeout(
      () => setStep((s) => s + 1),
      reduceMotion ? 0 : PODIUM_STEP_DELAYS_MS[step]
    )
    return () => window.clearTimeout(id)
  }, [step, reduceMotion])
  const isRevealed = (place: number) => step >= 3 - place
  const me = meUid ? rows.find((row) => row.uid === meUid) : undefined
  return (
    <div className="flex w-full flex-1 flex-col items-center gap-8 px-4 py-8">
      <h2 className="flex items-center gap-3 text-4xl font-extrabold tracking-[-0.03em]">
        <Trophy className="size-8 text-amber-500" aria-hidden="true" />
        Final results
      </h2>
      {rows.length === 0 ? (
        <p className="text-muted-foreground">Nobody played this time.</p>
      ) : (
        <ol className="flex w-full max-w-3xl items-end justify-center gap-3">
          {PODIUM_ORDER.map((place) => {
            const row = rows[place]
            if (!row)
              return <li key={place} className="flex-1" aria-hidden="true" />
            const revealed = isRevealed(place)
            return (
              <li
                key={row.uid}
                className="flex flex-1 flex-col items-center justify-end gap-2 text-center"
                aria-hidden={revealed ? undefined : true}
              >
                <motion.div
                  className="flex max-w-full flex-col items-center"
                  initial={false}
                  animate={
                    revealed
                      ? { opacity: 1, y: 0, scale: 1 }
                      : { opacity: 0, y: 12, scale: 0.8 }
                  }
                  transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 18,
                    delay: revealed ? 0.35 : 0,
                  }}
                >
                  <span className="max-w-full truncate text-lg font-extrabold">
                    {row.name}
                  </span>
                  <span className="text-sm font-semibold text-muted-foreground tabular-nums">
                    {row.playPoints} pts
                  </span>
                </motion.div>
                <motion.div
                  className={cn(
                    "flex w-full origin-bottom items-start justify-center rounded-t-3xl border-2 border-b-0 pt-4 text-4xl font-extrabold",
                    PODIUM_HEIGHT[place],
                    place === 0
                      ? "border-amber-500 bg-amber-400 text-amber-950"
                      : place === 1
                        ? "border-slate-400 bg-slate-300 text-slate-800"
                        : "border-orange-600 bg-orange-400 text-orange-950"
                  )}
                  initial={false}
                  animate={{ scaleY: revealed ? 1 : 0.08 }}
                  transition={{ type: "spring", stiffness: 200, damping: 20 }}
                  aria-label={`${ordinal(row.rank)} place`}
                >
                  {revealed ? row.rank : null}
                </motion.div>
              </li>
            )
          })}
        </ol>
      )}
      {step >= 3 && rows.length > 0 ? <Confetti /> : null}
      {me && step >= PODIUM_FINAL_STEP ? (
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-lg"
          role="status"
        >
          You finished{" "}
          <span className="font-extrabold">{ordinal(me.rank)}</span> with{" "}
          <span className="font-extrabold tabular-nums">{me.playPoints}</span>{" "}
          points.
        </motion.p>
      ) : null}
    </div>
  )
}
