import { describe, expect, it } from "vitest"

import type { QuestionBlock } from "@/features/decks/parse-slide-question"
import type { QuestionSubmissionDoc } from "@/features/live/types"
import {
  buildAnswerRows,
  pickRandomAnswerRow,
  sortAnswerRows,
  summarizeAnswerRows,
} from "@/features/slides/presenter-answers"

const mcq: QuestionBlock = {
  type: "question",
  questionKey: "q1",
  prompt: "2 + 2?",
  options: [
    { text: "3", isCorrect: false },
    { text: "4", isCorrect: true },
    { text: "5", isCorrect: false },
  ],
  correctOptionIndex: 1,
}

const roster = [
  { uid: "a", username: "ann", fullName: "Ann Lee" },
  { uid: "b", username: "bob", fullName: null },
  { uid: "c", username: "cat", fullName: "Cat Ng" },
  { uid: "d", username: "dan", fullName: "Dan Vo" },
]

function sub(
  uid: string,
  optionIndex: number,
  extra: Partial<QuestionSubmissionDoc> = {}
): QuestionSubmissionDoc {
  return { id: uid, uid, questionKey: "q1", optionIndex, ...extra }
}

describe("buildAnswerRows", () => {
  it("marks right, wrong and waiting, wrong first then by name", () => {
    const rows = buildAnswerRows({
      block: mcq,
      roster,
      openedAtMs: 1000,
      submissions: [
        sub("d", 1, { submittedAtMs: 3500 }),
        sub("a", 0, { submittedAtMs: 2000 }),
        sub("c", 1),
        { ...sub("b", 2), questionKey: "other" },
      ],
    })
    expect(rows.map((r) => [r.name, r.status])).toEqual([
      ["Ann Lee", "incorrect"],
      ["Cat Ng", "correct"],
      ["Dan Vo", "correct"],
      ["bob", "waiting"],
    ])
    expect(rows[0]).toMatchObject({
      username: "@ann",
      optionNumber: 1,
      optionText: "3",
      seconds: 1,
    })
    expect(rows[1]!.seconds).toBeNull()
    expect(rows[2]!.seconds).toBe(2.5)
    expect(rows[3]!.username).toBeNull()
  })

  it("keeps answers from students who left", () => {
    const rows = buildAnswerRows({
      block: mcq,
      roster: [],
      openedAtMs: null,
      submissions: [sub("x", 1)],
    })
    expect(rows).toHaveLength(1)
    expect(rows[0]).toMatchObject({
      name: "(left the session)",
      status: "correct",
    })
  })

  it("uses typed LaTeX instead of an option for typed questions", () => {
    const typed: QuestionBlock = {
      ...mcq,
      options: [
        { text: "Correct", isCorrect: true },
        { text: "Incorrect", isCorrect: false },
      ],
      correctOptionIndex: 0,
      input: {} as QuestionBlock["input"],
    }
    const rows = buildAnswerRows({
      block: typed,
      roster: roster.slice(0, 2),
      openedAtMs: null,
      submissions: [
        sub("a", 0, { answerLatex: "\\frac{1}{2}" }),
        sub("b", 1, { answerLatex: "2" }),
      ],
    })
    expect(rows.map((r) => [r.name, r.status, r.answerLatex])).toEqual([
      ["bob", "incorrect", "2"],
      ["Ann Lee", "correct", "\\frac{1}{2}"],
    ])
    expect(rows[0]!.optionNumber).toBeNull()
    expect(rows[0]!.optionText).toBeNull()
  })
})

describe("sortAnswerRows / summarizeAnswerRows", () => {
  const rows = buildAnswerRows({
    block: mcq,
    roster,
    openedAtMs: 0,
    submissions: [
      sub("a", 1, { submittedAtMs: 5000 }),
      sub("c", 0, { submittedAtMs: 2000 }),
    ],
  })

  it("sorts by name and by time (unanswered last)", () => {
    expect(sortAnswerRows(rows, "name").map((r) => r.uid)).toEqual([
      "a",
      "b",
      "c",
      "d",
    ])
    expect(sortAnswerRows(rows, "time").map((r) => r.uid)).toEqual([
      "c",
      "a",
      "b",
      "d",
    ])
  })

  it("counts each status", () => {
    expect(summarizeAnswerRows(rows)).toEqual({
      total: 4,
      correct: 1,
      incorrect: 1,
      waiting: 2,
    })
  })
})

describe("pickRandomAnswerRow", () => {
  const rows = buildAnswerRows({
    block: mcq,
    roster,
    openedAtMs: null,
    submissions: [sub("a", 0), sub("b", 1), sub("c", 1), sub("gone", 1)],
  })

  it("only draws students in the room with the requested result", () => {
    for (const r of [0, 0.5, 0.99]) {
      const pick = pickRandomAnswerRow(rows, "correct", null, () => r)
      expect(["b", "c"]).toContain(pick?.uid)
    }
    expect(pickRandomAnswerRow(rows, "incorrect", null)?.uid).toBe("a")
  })

  it("returns null when nobody qualifies", () => {
    const none = buildAnswerRows({
      block: mcq,
      roster,
      openedAtMs: null,
      submissions: [sub("gone", 0)],
    })
    expect(pickRandomAnswerRow(none, "incorrect", null)).toBeNull()
    expect(pickRandomAnswerRow(none, "correct", null)).toBeNull()
  })

  it("skips the excluded student unless they are the only one", () => {
    for (const r of [0, 0.5, 0.99]) {
      expect(pickRandomAnswerRow(rows, "correct", "b", () => r)?.uid).toBe("c")
    }
    expect(pickRandomAnswerRow(rows, "incorrect", "a")?.uid).toBe("a")
  })
})
