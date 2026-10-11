"use client"

import { useMutation } from "convex/react"
import { useCallback, useEffect, useState } from "react"

import type { PlacementServe } from "@/convex/dojo/student/placement"
import { api } from "@/convex/_generated/api"
import type { Id } from "@/convex/_generated/dataModel"
import { Alert, AlertDescription, Button } from "@/design-system"
import { useSound } from "@/features/feedback/sound"
import { useAuthUser } from "@/features/live/auth-provider"
import { QuestionSlideCard } from "@/features/slides/question-slide-card"

import {
  type DojoGrade,
  type DojoResponse,
  gradeServedItem,
  responseLatex,
  servedItemToQuestionBlock,
  typedResultIndex,
} from "./grade"
import { SketchLoader } from "./sketch-loader"

type PlacementItem = Extract<PlacementServe, { kind: "item" }>

function errorMessage(e: unknown): string {
  const data = (e as { data?: unknown } | null)?.data
  if (typeof data === "string") return data
  return "Something went wrong. Try again."
}

/**
 * The "I know this" test-out questions, then the result.
 * Answers are graded in the browser like practice; only correctness is sent.
 * No solutions are shown: a test-out measures, it doesn't teach.
 */
export function PlacementFlow({
  courseId,
  onFinished,
}: {
  courseId: Id<"dojoCourses">
  onFinished: () => void
}) {
  const { user } = useAuthUser()
  const sound = useSound("player")
  const servePlacement = useMutation(api.dojo.student.placement.servePlacement)
  const submitPlacement = useMutation(api.dojo.student.placement.submitPlacement)
  const declinePlacement = useMutation(api.dojo.student.placement.declinePlacement)

  const [served, setServed] = useState<PlacementServe | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [round, setRound] = useState<{
    response?: DojoResponse
    grade?: DojoGrade
    saving: boolean
  } | null>(null)

  const load = useCallback(async () => {
    try {
      setServed(await servePlacement({ courseId }))
      setRound(null)
    } catch (e) {
      setError(errorMessage(e))
    }
  }, [courseId, servePlacement])

  // First item (or the result, when resuming a finished placement).
  useEffect(() => {
    let cancelled = false
    servePlacement({ courseId })
      .then((result) => {
        if (!cancelled) setServed(result)
      })
      .catch((e) => {
        if (!cancelled) setError(errorMessage(e))
      })
    return () => {
      cancelled = true
    }
  }, [courseId, servePlacement])

  async function record(item: PlacementItem["item"], correct: boolean) {
    try {
      await submitPlacement({ courseId, itemId: item.itemId, correct })
      setRound((r) => (r ? { ...r, saving: false } : r))
    } catch (e) {
      setError(errorMessage(e))
    }
  }

  async function answer(item: PlacementItem["item"], response: DojoResponse) {
    if (round) return
    let grade: DojoGrade
    try {
      grade = await gradeServedItem(item, response)
    } catch {
      setError("Could not check that answer. Reload and try again.")
      return
    }
    sound.play(grade.correct ? "correct" : "wrong")
    setRound({ response, grade, saving: true })
    void record(item, grade.correct)
  }

  function dontKnow(item: PlacementItem["item"]) {
    if (round) return
    setRound({ saving: true })
    void record(item, false)
  }

  async function stop() {
    try {
      await declinePlacement({ courseId })
      onFinished()
    } catch (e) {
      setError(errorMessage(e))
    }
  }

  if (error) {
    return (
      <Alert variant="error">
        <AlertDescription>{error}</AlertDescription>
      </Alert>
    )
  }

  if (!served) {
    return (
      <SketchLoader label="Loading questions" className="absolute inset-0" tone="blue" />
    )
  }

  if (served.kind === "done") {
    const n = served.placedCount
    return (
      <div className="space-y-4 text-left">
        <h2 className="font-display text-2xl font-medium text-[#1c2740]">
          {n > 0 ? "Nice, you tested out" : "Not quite yet"}
        </h2>
        <p className="text-[#1c2740]/70">
          {n > 0
            ? "Dojo marked this skill and what it builds on as known. It will check them in a review later."
            : "Let's keep practising this one. It won't take long."}
        </p>
        <Button type="button" size="lg" onClick={onFinished}>
          Continue
        </Button>
      </div>
    )
  }

  const { item, progress } = served
  const block = servedItemToQuestionBlock(item)
  const typed = item.format === "input"
  let myAnswer: number | null = null
  let myAnswerLatex: string | null = null
  if (round) {
    if (round.response && round.grade) {
      myAnswer = typed
        ? typedResultIndex(round.grade.correct)
        : round.response.kind === "option"
          ? round.response.index
          : null
      myAnswerLatex = responseLatex(item, round.response)
    } else {
      myAnswer = typed ? typedResultIndex(false) : -1
    }
  }

  return (
    <>
      <p className="text-sm font-semibold text-[#1c2740]/60">
        I know this · question {progress.answered + 1} of {progress.max}
      </p>
      <QuestionSlideCard
        key={`${item.itemId}:${item.servedAtMs}`}
        layout="overlay"
        variant="audience"
        block={block}
        state="open"
        instantFeedback
        showExplanation={false}
        selfResultFootnote={null}
        counts={block.options.map(() => 0)}
        answeredCount={0}
        myAnswer={myAnswer}
        myAnswerLatex={myAnswerLatex}
        audienceAccountId={user?.uid}
        accountReady
        onSubmit={(index) => void answer(item, { kind: "option", index })}
        onSubmitInput={(value) => void answer(item, { kind: "math", value })}
      />
      <div className="flex flex-wrap items-center gap-3">
        {round ? (
          <Button
            type="button"
            size="lg"
            className="w-full"
            onClick={() => void load()}
            disabled={round.saving}
            pending={round.saving}
          >
            Next
          </Button>
        ) : (
          <>
            <Button type="button" variant="outline" onClick={() => dontKnow(item)}>
              I don&apos;t know
            </Button>
            <button
              type="button"
              className="ml-auto text-sm font-semibold text-[#1c2740]/60 underline-offset-2 outline-none hover:text-[#1c2740] hover:underline focus-visible:ring-4 focus-visible:ring-white/50"
              onClick={() => void stop()}
            >
              Stop here
            </button>
          </>
        )}
      </div>
    </>
  )
}
