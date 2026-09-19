"use client"

import { useMemo } from "react"

import {
  findQuestionState,
  questionStatus,
} from "@/features/live/live-session-state"
import type { QuestionStateDoc } from "@/features/live/types"

export type PresenterOpenQuestion = {
  headerOpenQuestionKey: string | null
  headerOpenDeadlineMs: number | null
  headerOpenState: "idle" | "open" | "revealed" | null
}

/**
 * Which question is open (or revealed on the current slide) so the topbar
 * and sticky open-question header can follow it across slides.
 */
export function usePresenterOpenQuestion(args: {
  questionStates:
    | Pick<
        QuestionStateDoc,
        "questionKey" | "status" | "deadlineMs" | "durationSec"
      >[]
    | undefined
    | null
  activeQuestionKey: string | null | undefined
  activeQuestionState: "idle" | "open" | "revealed" | null
}): PresenterOpenQuestion {
  const { questionStates, activeQuestionKey, activeQuestionState } = args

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

  return {
    headerOpenQuestionKey,
    headerOpenDeadlineMs,
    headerOpenState,
  }
}
