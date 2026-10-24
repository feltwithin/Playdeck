import { describe, expect, it } from "vitest"

import { savedQuestionsToLessonBlocks } from "@/features/takeaway/saved-question-blocks"

describe("savedQuestionsToLessonBlocks", () => {
  it("keeps a deck MCQ's options, answer and explanation", () => {
    const [block] = savedQuestionsToLessonBlocks([
      {
        slideIndex: 3,
        title: "Check",
        body: `## Warm-up

? What is $2+2$?

1. 3
2. 4 {correct}
3. 5
4. 22

**Explain:** Count it out: $2+2=4$.`,
      },
    ])
    expect(block).toEqual({
      type: "mcq",
      title: "Warm-up",
      prompt: "What is $2+2$?",
      options: ["3", "4", "5", "22"],
      correctIndex: 1,
      explanation: "Count it out: $2+2=4$.",
    })
  })

  it("turns a typed-answer question into an input card", () => {
    const [block] = savedQuestionsToLessonBlocks([
      {
        slideIndex: 0,
        title: "Typed",
        body: `? Solve $x+1=3$.

**Answer:** $2$

**Explain:** Subtract 1.`,
      },
    ])
    expect(block).toMatchObject({
      type: "input",
      title: "Typed",
      prompt: "Solve $x+1=3$.",
      explanation: "Subtract 1.",
    })
  })

  it("allows a question with no explanation, sorts by slide, skips broken slides", () => {
    const blocks = savedQuestionsToLessonBlocks([
      { slideIndex: 5, title: "Later", body: "? B?\n\n1. Yes {correct}\n2. No" },
      { slideIndex: 2, title: "Broken", body: "? Missing answers" },
      { slideIndex: 1, title: "First", body: "? A?\n\n1. No\n2. Yes {correct}" },
    ])
    expect(blocks.map((b) => b.title)).toEqual(["First", "Later"])
    expect(blocks[0]).toMatchObject({ correctIndex: 1, explanation: "" })
  })
})
