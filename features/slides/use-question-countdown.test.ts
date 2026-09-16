import { describe, expect, test, vi } from "vitest"

import {
  loadQuestionDurationPreference,
  QUESTION_DURATION_STORAGE_KEY,
  saveQuestionDurationPreference,
} from "@/features/slides/use-question-countdown"
import { DEFAULT_QUESTION_DURATION_SEC } from "@/features/firestore/live-session-state"

describe("question duration preference", () => {
  test("loads default when empty and round-trips valid values", () => {
    const store = new Map<string, string>()
    vi.stubGlobal("window", {
      localStorage: {
        getItem: (k: string) => store.get(k) ?? null,
        setItem: (k: string, v: string) => {
          store.set(k, v)
        },
      },
    })
    try {
      expect(loadQuestionDurationPreference()).toBe(DEFAULT_QUESTION_DURATION_SEC)
      saveQuestionDurationPreference(60)
      expect(store.get(QUESTION_DURATION_STORAGE_KEY)).toBe("60")
      expect(loadQuestionDurationPreference()).toBe(60)
      saveQuestionDurationPreference(999)
      expect(loadQuestionDurationPreference()).toBe(60)
    } finally {
      vi.unstubAllGlobals()
    }
  })
})
