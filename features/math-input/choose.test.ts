import { describe, expect, it } from "vitest"

import {
  expectedAnswerLatex,
  fieldsToLatex,
  parseAnswerSection,
} from "@/features/math-input/answer"
import {
  decodeChoice,
  encodeChoice,
  fillChooseBody,
  parseChooseBody,
} from "@/features/math-input/choose"
import { choiceSlotsCorrect, gradeInput } from "@/features/math-input/math-equivalence"
import { parseQuestionSlideBody } from "@/features/decks/parse-slide-question"

const TABLE = [
  "| $A$ | $B$ | $A \\lor B$ |",
  "| --- | --- | --- |",
  "| T | F | [[T {correct} / F]] |",
  "| F | F | [[T / F {correct}]] |",
  "",
  "So $\\neg(A \\land B)$ [[$\\equiv$ {correct} / $\\not\\equiv$]] $\\neg A \\lor \\neg B$.",
].join("\n")

describe("parseChooseBody", () => {
  it("numbers the slots and records each slot's options and correct index", () => {
    const parsed = parseChooseBody(TABLE, 12)
    expect(parsed.ok).toBe(true)
    if (!parsed.ok) return
    expect(parsed.spec.options).toEqual([
      ["T", "F"],
      ["T", "F"],
      ["$\\equiv$", "$\\not\\equiv$"],
    ])
    expect(parsed.correct).toEqual([0, 1, 0])
    expect(parsed.spec.body).toContain("| T | F | [[0]] |")
    expect(parsed.spec.body).toContain("[[2]] $\\neg A")
    expect(fillChooseBody(parsed.spec.body, (i) => `<${i}>`)).toContain("| F | F | <1> |")
  })

  it.each([
    ["no blanks here", "at least one"],
    ["[[T {correct}]]", "2–6 options"],
    ["[[a / b / c / d / e / f / g {correct}]]", "2–6 options"],
    ["[[T / F]]", "exactly one {correct}"],
    ["[[T {correct} / F {correct}]]", "exactly one {correct}"],
    ["[[T {correct} {correct} / F]]", "exactly one {correct}"],
    ["[[{correct} / F]]", "empty option"],
    ["[[T {correct} / T]]", "repeats"],
  ])("rejects %s", (raw, reason) => {
    const parsed = parseChooseBody(raw, 12)
    expect(parsed.ok).toBe(false)
    expect(!parsed.ok && parsed.reason).toContain(reason)
  })

  it("caps the number of blanks", () => {
    const parsed = parseChooseBody("[[a {correct} / b]] [[a {correct} / b]]", 1)
    expect(!parsed.ok && parsed.reason).toContain("at most 1")
  })

  it("encodes and decodes choices", () => {
    expect(decodeChoice(encodeChoice(3))).toBe(3)
    expect(decodeChoice("3")).toBeNull()
  })
})

describe("parseAnswerSection with **Choose:**", () => {
  it("makes one field per slot, answered by the encoded correct option", () => {
    const parsed = parseAnswerSection(["**Choose:**", ...TABLE.split("\n"), "", "**Explain:** Because."])
    expect(parsed.ok).toBe(true)
    if (!parsed.ok) return
    expect(parsed.section.fields.map((f) => f.answers)).toEqual([
      [{ kind: "expression", latex: encodeChoice(0) }],
      [{ kind: "expression", latex: encodeChoice(1) }],
      [{ kind: "expression", latex: encodeChoice(0) }],
    ])
    expect(parsed.section.explanation).toBe("Because.")
    expect(expectedAnswerLatex(parsed.section)).toBe(
      "(1)\\ \\text{T},\\quad (2)\\ \\text{F},\\quad (3)\\ \\equiv"
    )
  })

  it.each([
    ["**Answer:** 2"],
    ["**Order:** any"],
    ["**Tolerance:** 0.1"],
    ["**Template:** \\blank{1}"],
  ])("rejects a **Choose:** mixed with %s", (extra) => {
    const parsed = parseAnswerSection(["**Choose:** [[a {correct} / b]]", extra])
    expect(!parsed.ok && parsed.reason).toContain("**Choose:**")
  })
})

describe("choice grading", () => {
  const section = (() => {
    const parsed = parseAnswerSection(["**Choose:**", ...TABLE.split("\n")])
    if (!parsed.ok) throw new Error(parsed.reason)
    return parsed.section
  })()
  const pick = (...indices: number[]) =>
    indices.map((i) => ({ kind: "expression" as const, latex: encodeChoice(i) }))

  it("is correct only when every slot is right", async () => {
    expect(await gradeInput(section, pick(0, 1, 0))).toBe("correct")
    expect(await gradeInput(section, pick(0, 0, 0))).toBe("incorrect")
    expect(await gradeInput(section, pick(0, 1))).toBe("incorrect")
  })

  it("reports which slots are right", () => {
    expect(choiceSlotsCorrect(section, pick(1, 1, 0))).toEqual([false, true, true])
  })

  it("writes a typed response as the chosen options", () => {
    expect(fieldsToLatex(section, pick(1, 1, 1))).toBe(
      "(1)\\ \\text{F},\\quad (2)\\ \\text{F},\\quad (3)\\ \\not\\equiv"
    )
  })
})

describe("deck question with **Choose:**", () => {
  const slide = (correct: 0 | 1) =>
    parseQuestionSlideBody({
      slideTitle: "Question 1.1",
      body: [
        "? Fill in the table.",
        "",
        "**Choose:**",
        `| T | ${correct === 0 ? "[[T {correct} / F]]" : "[[T / F {correct}]]"} |`,
        "",
        "**Explain:** Why.",
      ].join("\n"),
    })

  it("parses as a typed question whose {correct} sits in a blank", () => {
    const result = slide(0)
    expect(result.kind).toBe("question")
    if (result.kind !== "question") return
    expect(result.block.input?.choose?.options).toEqual([["T", "F"]])
  })

  it("keys questions that differ only in the correct option apart", () => {
    const a = slide(0)
    const b = slide(1)
    expect(a.kind === "question" && b.kind === "question").toBe(true)
    if (a.kind !== "question" || b.kind !== "question") return
    expect(a.block.questionKey).not.toBe(b.block.questionKey)
  })
})
