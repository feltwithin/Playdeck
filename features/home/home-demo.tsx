"use client"

import { useState } from "react"
import { Check, RotateCcw, X } from "lucide-react"

import { Button, cn, ProgressBar } from "@/design-system"
import { Confetti } from "@/features/game/components/confetti"
import { playCueNow, unlockAudio } from "@/features/game/game-sound"

const OPTIONS = ["12", "15", "16", "20"] as const
const CORRECT = "15"

/**
 * A one-question sample of a PlayDeck question on the homepage. Picking an
 * answer shows the same green / yellow feedback students get in class.
 */
export function HomeDemo({ className }: { className?: string }) {
  const [picked, setPicked] = useState<string | null>(null)
  const [burst, setBurst] = useState(0)
  const solved = picked === CORRECT
  const feedback = picked == null ? null : solved ? "correct" : "incorrect"

  function pick(option: string) {
    if (solved) return
    unlockAudio()
    setPicked(option)
    if (option === CORRECT) {
      playCueNow("correct")
      setBurst((n) => n + 1)
    } else {
      playCueNow("wrong")
    }
  }

  return (
    <section
      aria-labelledby="home-demo-title"
      data-feedback={feedback ?? undefined}
      className={cn("feedback-frame flex flex-col gap-4 p-5 sm:p-7", className)}
    >
      {burst > 0 ? <Confetti key={burst} /> : null}
      <div className="flex items-center gap-3">
        <ProgressBar
          value={solved ? 3 : 2}
          max={3}
          label={solved ? "Question 3 of 3" : "Question 2 of 3"}
        />
        <span className="shrink-0 text-xs font-bold text-muted-foreground">
          Try it
        </span>
      </div>

      <h2
        id="home-demo-title"
        className="text-xl font-extrabold tracking-[-0.02em] sm:text-2xl"
      >
        What is ¾ of 20?
      </h2>

      <div role="group" aria-label="Answers" className="grid grid-cols-2 gap-3">
        {OPTIONS.map((option) => {
          const isPicked = picked === option
          const tone =
            isPicked && option === CORRECT
              ? "correct"
              : isPicked
                ? "incorrect"
                : solved
                  ? "muted"
                  : undefined
          return (
            <button
              key={option}
              type="button"
              data-tone={tone}
              disabled={solved}
              onClick={() => pick(option)}
              className={cn(
                "answer-tile px-4 py-3 text-center text-2xl font-extrabold tabular-nums sm:py-4",
                tone === "incorrect" && "animate-nudge"
              )}
            >
              {option}
            </button>
          )
        })}
      </div>

      <p
        role="status"
        className={cn(
          "flex min-h-14 items-center gap-2.5 rounded-2xl px-3 py-2 text-sm font-bold",
          feedback === "correct" && "animate-pop bg-success-soft",
          feedback === "incorrect" && "bg-warning-soft"
        )}
      >
        {feedback === "correct" ? (
          <>
            <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-success text-success-foreground">
              <Check className="size-4" strokeWidth={3} aria-hidden />
            </span>
            <span className="min-w-0 flex-1">
              Correct! A quarter of 20 is 5, so three quarters is 15.
            </span>
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              aria-label="Try again"
              title="Try again"
              onClick={() => setPicked(null)}
            >
              <RotateCcw />
            </Button>
          </>
        ) : feedback === "incorrect" ? (
          <>
            <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-warning text-warning-foreground">
              <X className="size-4" strokeWidth={3} aria-hidden />
            </span>
            Not quite. Find a quarter of 20 first.
          </>
        ) : (
          <span className="text-muted-foreground">
            Pick an answer to see what students see.
          </span>
        )}
      </p>
    </section>
  )
}
