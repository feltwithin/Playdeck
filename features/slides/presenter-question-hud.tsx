"use client"

import { useMemo } from "react"

import { Timer } from "lucide-react"

import {
  countQuestionAnswers,
  findQuestionState,
  questionStatus,
} from "@/features/firestore/live-session-state"
import type {
  QuestionStateDoc,
  QuestionSubmissionDoc,
} from "@/features/firestore/types"
import { useQuestionCountdown } from "@/features/slides/use-question-countdown"

export function PresenterHeaderCountdown({
  deadlineMs,
}: {
  deadlineMs: number
}) {
  const secondsLeft = useQuestionCountdown(deadlineMs)
  return (
    <span
      role="timer"
      aria-live="polite"
      aria-label={
        secondsLeft != null ? `${secondsLeft} seconds left` : "Question open"
      }
      className="inline-flex items-center rounded-md border border-amber-400/40 px-2 py-1 text-xs font-semibold text-amber-300 tabular-nums"
    >
      <Timer className="mr-1 h-3.5 w-3.5" aria-hidden />
      {secondsLeft != null ? `${secondsLeft}s` : "Open"}
    </span>
  )
}

export type PresenterOpenQuestion = {
  headerOpenQuestionKey: string | null
  headerOpenDeadlineMs: number | null
  headerOpenState: "idle" | "open" | "revealed" | null
  headerOpenAnsweredCount: number | null
}

/**
 * Unified presenter HUD derivation: always surface the open question key,
 * deadline, and answered count from live state so the header shows them
 * even when viewing a different slide than the open question.
 */
export function usePresenterOpenQuestion(args: {
  questionStates:
    | Pick<
        QuestionStateDoc,
        "questionKey" | "status" | "deadlineMs" | "durationSec"
      >[]
    | undefined
    | null
  questionSubmissions:
    | Pick<QuestionSubmissionDoc, "uid" | "questionKey">[]
    | undefined
    | null
  activeQuestionKey: string | null | undefined
  activeQuestionState: "idle" | "open" | "revealed" | null
}): PresenterOpenQuestion {
  const {
    questionStates,
    questionSubmissions,
    activeQuestionKey,
    activeQuestionState,
  } = args

  const headerOpenQuestionKey = useMemo(() => {
    if (!questionStates) return null
    if (activeQuestionKey) {
      const s = findQuestionState(questionStates, activeQuestionKey)
      if (s?.status === "open") return s.questionKey
    }
    for (const s of questionStates) {
      if (s.status === "open") return s.questionKey
    }
    if (activeQuestionKey && activeQuestionState === "revealed") {
      return activeQuestionKey
    }
    return null
  }, [questionStates, activeQuestionKey, activeQuestionState])

  const headerOpenDeadlineMs = headerOpenQuestionKey
    ? (findQuestionState(questionStates, headerOpenQuestionKey)?.deadlineMs ??
      null)
    : null
  const headerOpenState = headerOpenQuestionKey
    ? questionStatus(questionStates, headerOpenQuestionKey)
    : null
  const headerOpenAnsweredCount = useMemo(() => {
    if (!headerOpenQuestionKey) return null
    // Presenter sees full submissions; revealed aggregates match this count.
    return countQuestionAnswers(questionSubmissions, headerOpenQuestionKey)
  }, [questionSubmissions, headerOpenQuestionKey])

  return {
    headerOpenQuestionKey,
    headerOpenDeadlineMs,
    headerOpenState,
    headerOpenAnsweredCount,
  }
}
