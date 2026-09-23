import { describe, expect, it } from "vitest"

import type { QuestionBlock } from "@/features/decks/parse-slide-question"

import {
  findGameQuestion,
  gameQuestionsFromSlides,
  nextUnplayedQuestion,
  playedQuestionKeys,
} from "./game-questions"

function q(key: string): QuestionBlock {
  return {
    type: "question",
    questionKey: key,
    prompt: key,
    options: [
      { text: "a", isCorrect: true },
      { text: "b", isCorrect: false },
    ],
    correctOptionIndex: 0,
  }
}

// Content slide, q1, content, q2, q3
const slides = [
  { question: null },
  { question: q("q1") },
  { question: null },
  { question: q("q2") },
  { question: q("q3") },
]

describe("gameQuestionsFromSlides", () => {
  it("keeps only question slides, numbered in deck order", () => {
    const questions = gameQuestionsFromSlides(slides)
    expect(
      questions.map((x) => [x.slideIndex, x.number, x.question.questionKey])
    ).toEqual([
      [1, 1, "q1"],
      [3, 2, "q2"],
      [4, 3, "q3"],
    ])
    expect(findGameQuestion(questions, "q2")?.slideIndex).toBe(3)
    expect(findGameQuestion(questions, "nope")).toBeNull()
  })
})

describe("nextUnplayedQuestion", () => {
  const questions = gameQuestionsFromSlides(slides)

  it("starts with the first question", () => {
    expect(
      nextUnplayedQuestion(questions, new Set(), null)?.question.questionKey
    ).toBe("q1")
  })

  it("moves forward from the current question", () => {
    expect(
      nextUnplayedQuestion(questions, new Set(["q1"]), "q1")?.question
        .questionKey
    ).toBe("q2")
  })

  it("wraps back to skipped questions, then reports done", () => {
    expect(
      nextUnplayedQuestion(questions, new Set(["q2", "q3"]), "q3")?.question
        .questionKey
    ).toBe("q1")
    expect(
      nextUnplayedQuestion(questions, new Set(["q1", "q2", "q3"]), "q3")
    ).toBeNull()
  })
})

describe("playedQuestionKeys", () => {
  it("counts open and revealed questions, not idle ones", () => {
    const keys = playedQuestionKeys([
      { questionKey: "q1", status: "revealed" },
      { questionKey: "q2", status: "open" },
      { questionKey: "q3", status: "idle" },
    ])
    expect([...keys].sort()).toEqual(["q1", "q2"])
  })
})
