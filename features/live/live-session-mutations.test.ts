import { describe, expect, test } from "vitest"

import {
  gradeTypedQuestionResponse,
  mapLiveSessionDoc,
} from "@/features/live/live-session-mutations"
import {
  INPUT_CORRECT_INDEX,
  INPUT_INCORRECT_INDEX,
} from "@/features/decks/parse-slide-question"

describe("mapLiveSessionDoc", () => {
  test("treats empty joinCode as unset (null)", () => {
    const doc = mapLiveSessionDoc("sess-1", {
      deckId: "deck-1",
      deckTitle: "EA1",
      markdown: "# Hi",
      activeSlideIndex: 0,
      status: "live",
      isLobbyVisible: true,
      presenterId: "acct-1",
      closedPollKeys: [],
      joinCode: "",
      openQuestionKey: "",
      createdAt: "2026-01-01T00:00:00.000Z",
      updatedAt: "2026-01-01T00:00:00.000Z",
    })
    expect(doc.joinCode).toBeNull()
    expect(doc.deckId).toBe("deck-1")
  })

  test("keeps non-empty joinCode", () => {
    const doc = mapLiveSessionDoc("sess-1", {
      deckId: "deck-1",
      deckTitle: "EA1",
      markdown: "# Hi",
      activeSlideIndex: 0,
      status: "live",
      isLobbyVisible: true,
      presenterId: "acct-1",
      closedPollKeys: [],
      joinCode: "482917",
      createdAt: "2026-01-01T00:00:00.000Z",
      updatedAt: "2026-01-01T00:00:00.000Z",
    })
    expect(doc.joinCode).toBe("482917")
  })
})

describe("gradeTypedQuestionResponse", () => {
  const input = { fields: [{ answers: [{ kind: "expression" as const, latex: "2x" }] }] }

  test("equivalent expression maps to the Correct option", async () => {
    const graded = await gradeTypedQuestionResponse(input, [
      { kind: "expression", latex: "x+x" },
    ])
    expect(graded.optionIndex).toBe(INPUT_CORRECT_INDEX)
    expect(graded.answerLatex).toContain("x+x")
  })

  test("wrong expression maps to the Incorrect option", async () => {
    const graded = await gradeTypedQuestionResponse(input, [
      { kind: "expression", latex: "3x" },
    ])
    expect(graded.optionIndex).toBe(INPUT_INCORRECT_INDEX)
  })
})
