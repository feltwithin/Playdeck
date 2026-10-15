import { describe, expect, it } from "vitest"

import type { ServedItemPayload } from "@/convex/dojo/student/practice"

import {
  gradeServedItem,
  responseLatex,
  servedItemToQuestionBlock,
} from "./grade"

const base = {
  itemId: "i1" as ServedItemPayload["itemId"],
  kpId: "k1" as ServedItemPayload["kpId"],
  mode: "practice" as const,
  servedAtMs: 1000,
  difficulty: 3,
  explanation: "Because.",
  answerHash: "h",
}

const mcq: ServedItemPayload = {
  ...base,
  format: "mcq",
  prompt: "Pick one",
  options: [
    { markdown: "$0.15$", mistake: "no-complement", mistakeMessage: "Subtract from 1." },
    { markdown: "$0.67$" },
    { markdown: "$0.99$", mistake: "off-by-one" },
  ],
  correctIndex: 1,
}

const typed: ServedItemPayload = {
  ...base,
  format: "input",
  prompt: "Compute",
  answerSpec: {
    fields: [{ answers: [{ kind: "expression", latex: "\\frac{3}{8}" }] }],
  },
}

describe("gradeServedItem", () => {
  it("grades MCQ by canonical index", async () => {
    expect(await gradeServedItem(mcq, { kind: "option", index: 1 })).toEqual({ correct: true })
  })

  it("returns the tagged mistake message for a wrong option", async () => {
    expect(await gradeServedItem(mcq, { kind: "option", index: 0 })).toEqual({
      correct: false,
      mistake: "no-complement",
      mistakeMessage: "Subtract from 1.",
    })
  })

  it("a wrong option without a tag has no mistake", async () => {
    expect(await gradeServedItem(mcq, { kind: "option", index: 2 })).toEqual({
      correct: false,
      mistake: "off-by-one",
      mistakeMessage: undefined,
    })
  })

  it("grades typed answers by equivalence, not spelling", async () => {
    const equivalent = [{ kind: "expression" as const, latex: "\\frac{6}{16}" }]
    const wrong = [{ kind: "expression" as const, latex: "\\frac{1}{4}" }]
    expect((await gradeServedItem(typed, { kind: "math", value: equivalent })).correct).toBe(true)
    expect((await gradeServedItem(typed, { kind: "math", value: wrong })).correct).toBe(false)
  })

  it("grades a multi-select all or nothing, in any order", async () => {
    const multi: ServedItemPayload = { ...mcq, correctIndex: 0, correctIndices: [0, 2] }
    const grade = (indices: number[]) =>
      gradeServedItem(multi, { kind: "options", indices }).then((g) => g.correct)
    expect(await grade([2, 0])).toBe(true)
    expect(await grade([0])).toBe(false)
    expect(await grade([0, 1, 2])).toBe(false)
    expect(await grade([0, 0])).toBe(false)
    await expect(gradeServedItem(multi, { kind: "option", index: 0 })).rejects.toThrow()
    await expect(gradeServedItem(mcq, { kind: "options", indices: [1] })).rejects.toThrow()
  })

  it("refuses a response of the wrong kind", async () => {
    await expect(gradeServedItem(typed, { kind: "option", index: 0 })).rejects.toThrow()
    await expect(
      gradeServedItem(mcq, { kind: "math", value: [{ kind: "expression", latex: "1" }] })
    ).rejects.toThrow()
  })
})

describe("servedItemToQuestionBlock", () => {
  it("maps mcq options with the correct flag, keyed per serve", () => {
    const block = servedItemToQuestionBlock(mcq)
    expect(block.options.map((o) => o.isCorrect)).toEqual([false, true, false])
    expect(block.correctOptionIndex).toBe(1)
    expect(block.input).toBeUndefined()
    expect(block.questionKey).toBe("i1:1000")
    expect(servedItemToQuestionBlock({ ...mcq, servedAtMs: 2000 }).questionKey).not.toBe(
      block.questionKey
    )
  })

  it("marks every correct option of a multi-select", () => {
    const block = servedItemToQuestionBlock({ ...mcq, correctIndex: 0, correctIndices: [0, 2] })
    expect(block.options.map((o) => o.isCorrect)).toEqual([true, false, true])
  })

  it("maps typed items to the card's input form", () => {
    const block = servedItemToQuestionBlock(typed)
    expect(block.input).toEqual(typed.answerSpec)
    expect(block.options).toHaveLength(2)
  })
})

describe("responseLatex", () => {
  it("joins typed fields and ignores option responses", () => {
    expect(
      responseLatex(typed, { kind: "math", value: [{ kind: "expression", latex: "\\frac{3}{8}" }] })
    ).toBe("\\frac{3}{8}")
    expect(responseLatex(typed, { kind: "option", index: 0 })).toBeNull()
  })
})
