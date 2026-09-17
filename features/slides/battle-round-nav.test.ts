import { describe, expect, it } from "vitest"

import {
  deckSlidesToRevealModels,
  parseMarkdownDocumentToSlides,
} from "@/features/decks/slide-markdown-document"
import {
  isLastBattleRoyaleQuestion,
  resolveBattleAdvanceAction,
  resolveBattleOverlay,
} from "@/features/slides/battle-round-nav"

const QUESTION_BODY = `? Prompt?\n\n1. A {correct}\n2. B\n`

function modelsFromMarkdown(md: string) {
  return deckSlidesToRevealModels(parseMarkdownDocumentToSlides(md))
}

describe("resolveBattleOverlay", () => {
  it("returns null outside battle royale", () => {
    expect(
      resolveBattleOverlay({
        gamePhase: "lobby",
        battlePhase: "battle_log",
        battleQuestionKey: "q1",
        questionKey: "q2",
        questionStatus: "idle",
      }),
    ).toBeNull()
  })

  it("shows target_selection for an idle question even when battlePhase is leftover battle_log", () => {
    expect(
      resolveBattleOverlay({
        gamePhase: "battle_royale",
        battlePhase: "battle_log",
        battleQuestionKey: "q1",
        questionKey: "q2",
        questionStatus: "idle",
      }),
    ).toBe("target_selection")
  })

  it("shows target_selection for an idle question with leftover results phase", () => {
    expect(
      resolveBattleOverlay({
        gamePhase: "battle_royale",
        battlePhase: "results",
        battleQuestionKey: "q1",
        questionKey: "q2",
        questionStatus: "idle",
      }),
    ).toBe("target_selection")
  })

  it("keeps battle_log when the question key still matches", () => {
    expect(
      resolveBattleOverlay({
        gamePhase: "battle_royale",
        battlePhase: "battle_log",
        battleQuestionKey: "q1",
        questionKey: "q1",
        questionStatus: "revealed",
      }),
    ).toBe("battle_log")
  })

  it("keeps results / question_active / podium / target_selection when phase matches", () => {
    expect(
      resolveBattleOverlay({
        gamePhase: "battle_royale",
        battlePhase: "results",
        battleQuestionKey: "q1",
        questionKey: "q1",
        questionStatus: "revealed",
      }),
    ).toBe("results")
    expect(
      resolveBattleOverlay({
        gamePhase: "battle_royale",
        battlePhase: "question_active",
        battleQuestionKey: "q1",
        questionKey: "q1",
        questionStatus: "open",
      }),
    ).toBe("question_active")
    expect(
      resolveBattleOverlay({
        gamePhase: "battle_royale",
        battlePhase: "podium",
        battleQuestionKey: "q1",
        questionKey: "q1",
        questionStatus: "revealed",
      }),
    ).toBe("podium")
    expect(
      resolveBattleOverlay({
        gamePhase: "battle_royale",
        battlePhase: "target_selection",
        battleQuestionKey: null,
        questionKey: "q1",
        questionStatus: "idle",
      }),
    ).toBe("target_selection")
  })
})

describe("isLastBattleRoyaleQuestion", () => {
  it("uses section bounds (stops at Intermission), not every later question", () => {
    const slides = modelsFromMarkdown(
      `# Battle Royale\n\n---\n\n# Question\n\n${QUESTION_BODY}---\n\n# Question\n\n${QUESTION_BODY}---\n\n# Intermission\n\nhello\n---\n\n# Question\n\n${QUESTION_BODY}`,
    )
    // BR questions are indices 1 and 2; 4 is after Intermission.
    expect(isLastBattleRoyaleQuestion(slides, 1)).toBe(false)
    expect(isLastBattleRoyaleQuestion(slides, 2)).toBe(true)
    expect(isLastBattleRoyaleQuestion(slides, 4)).toBe(false)
  })
})

describe("resolveBattleAdvanceAction", () => {
  const slides = modelsFromMarkdown(
    `# Battle Royale\n\n---\n\n# Question\n\n${QUESTION_BODY}---\n\n# Question\n\n${QUESTION_BODY}`,
  )

  it("header-next during results is show_battle_log (no slide change)", () => {
    expect(
      resolveBattleAdvanceAction({
        battlePhase: "results",
        activeSlideIndex: 1,
        slides,
      }),
    ).toEqual({ kind: "show_battle_log" })
  })

  it("battle_log on a non-final section question is reset_then_next", () => {
    expect(
      resolveBattleAdvanceAction({
        battlePhase: "battle_log",
        activeSlideIndex: 1,
        slides,
      }),
    ).toEqual({ kind: "reset_then_next" })
  })

  it("battle_log on the last section question is show_podium", () => {
    expect(
      resolveBattleAdvanceAction({
        battlePhase: "battle_log",
        activeSlideIndex: 2,
        slides,
      }),
    ).toEqual({ kind: "show_podium" })
  })

  it("stays during target_selection and question_active", () => {
    expect(
      resolveBattleAdvanceAction({
        battlePhase: "target_selection",
        activeSlideIndex: 1,
        slides,
      }),
    ).toEqual({ kind: "stay" })
    expect(
      resolveBattleAdvanceAction({
        battlePhase: "question_active",
        activeSlideIndex: 1,
        slides,
      }),
    ).toEqual({ kind: "stay" })
  })
})
