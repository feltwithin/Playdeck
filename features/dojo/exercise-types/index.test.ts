import { describe, expect, it } from "vitest"

import { parseTopic } from "@/features/dojo/content/parse-topic"
import { gradeInput } from "@/features/math-input/math-equivalence"

import { EXERCISE_TYPES, sampleTopicMarkdown } from "."

describe("exercise type samples", () => {
  it.each(EXERCISE_TYPES.map((t) => [t.id, t] as const))("%s parses as one item", (_, type) => {
    const { topic, errors } = parseTopic(sampleTopicMarkdown(type.sample))
    expect(errors).toEqual([])
    expect(topic?.items).toHaveLength(1)
  })

  it("grades the box plot sample", async () => {
    const type = EXERCISE_TYPES.find((t) => t.id === "boxplot")!
    const item = parseTopic(sampleTopicMarkdown(type.sample)).topic!.items[0]
    const spec = item.answerSpec!
    expect(spec.boxplot).toBeDefined()
    const right = spec.fields[0].answers[0]
    expect(await gradeInput(spec, [right])).toBe("correct")
    if (right.kind !== "expression") throw new Error("expected an expression")
    const wrong = { kind: "expression" as const, latex: right.latex.replace("q3=31", "q3=32") }
    expect(await gradeInput(spec, [wrong])).toBe("incorrect")
  })

  it("grades the plot sample", async () => {
    const type = EXERCISE_TYPES.find((t) => t.id === "plot")!
    const item = parseTopic(sampleTopicMarkdown(type.sample)).topic!.items[0]
    const spec = item.answerSpec!
    expect(spec.plot?.given).toHaveLength(4)
    const right = spec.fields[0].answers[0]
    expect(await gradeInput(spec, [right])).toBe("correct")
    if (right.kind !== "expression") throw new Error("expected an expression")
    const wrong = { kind: "expression" as const, latex: right.latex.replace("9,60", "9,50") }
    expect(await gradeInput(spec, [wrong])).toBe("incorrect")
  })

  it("grades the venn sample", async () => {
    const type = EXERCISE_TYPES.find((t) => t.id === "venn")!
    const item = parseTopic(sampleTopicMarkdown(type.sample)).topic!.items[0]
    const spec = item.answerSpec!
    expect(spec.venn?.sets).toEqual(["A", "B"])
    const r = (latex: string) => ({ kind: "expression" as const, latex })
    expect(await gradeInput(spec, [spec.fields[0].answers[0]])).toBe("correct")
    expect(await gradeInput(spec, [r("venn:10,11")])).toBe("incorrect")
  })

  it("grades the logic samples", async () => {
    const r = (latex: string) => ({ kind: "expression" as const, latex })
    const spec = (id: string) =>
      parseTopic(sampleTopicMarkdown(EXERCISE_TYPES.find((t) => t.id === id)!.sample)).topic!.items[0].answerSpec!
    expect(await gradeInput(spec("logic"), [r("logic:=CD + AB")])).toBe("correct")
    expect(await gradeInput(spec("logic"), [r("logic:=AB + CD + ABC")])).toBe("incorrect")
    expect(await gradeInput(spec("truth-table"), [r("logic:00010111")])).toBe("correct")
    expect(await gradeInput(spec("kmap"), [spec("kmap").fields[0].answers[0]])).toBe("correct")
    expect(await gradeInput(spec("kmap-group"), [r("logic:loops:0,2,8,10;7,15")])).toBe("correct")
    expect(await gradeInput(spec("kmap-group"), [r("logic:loops:0,2,8,10;15")])).toBe("incorrect")
  })

  it("grades the tree sample", async () => {
    const type = EXERCISE_TYPES.find((t) => t.id === "tree")!
    const item = parseTopic(sampleTopicMarkdown(type.sample)).topic!.items[0]
    const spec = item.answerSpec!
    expect(spec.tree?.nodes).toHaveLength(6)
    const r = (latex: string) => ({ kind: "expression" as const, latex })
    expect(await gradeInput(spec, ["0.02", "0.006", "0.7"].map(r))).toBe("correct")
    expect(await gradeInput(spec, ["0.02", "0.06", "0.7"].map(r))).toBe("incorrect")
  })

  it("grades the template sample", async () => {
    const type = EXERCISE_TYPES.find((t) => t.id === "template")!
    const item = parseTopic(sampleTopicMarkdown(type.sample)).topic!.items[0]
    const spec = item.answerSpec!
    const r = (latex: string) => ({ kind: "expression" as const, latex })
    const right = ["5", "2", "15", "1", "20", "3"].map(r)
    expect(await gradeInput(spec, right)).toBe("correct")
    expect(await gradeInput(spec, ["5", "2", "15", "1", "20", "2"].map(r))).toBe("incorrect")
  })
})
