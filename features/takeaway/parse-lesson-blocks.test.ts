import { describe, expect, it } from "vitest"

import { parseLessonMarkdownToBlocks } from "@/features/takeaway/parse-lesson-blocks"

describe("parseLessonMarkdownToBlocks", () => {
  it("parses content + 5-option MCQ split by ---", () => {
    const md = `## Intro

Hello.

---
## Check

? Compute $2+2$?

1. 3
2. 4
3. 5
4. 6
5. 7

**Correct:** 2
**Explain:** $2+2=4$.`

    const result = parseLessonMarkdownToBlocks(md)
    expect(result.ok).toBe(true)
    if (!result.ok) return
    expect(result.blocks).toHaveLength(2)
    expect(result.blocks[0]).toMatchObject({
      type: "content",
      title: "Intro",
      markdown: "Hello.",
    })
    expect(result.blocks[1]).toMatchObject({
      type: "mcq",
      title: "Check",
      prompt: "Compute $2+2$?",
      correctIndex: 1,
      explanation: "$2+2=4$.",
    })
    if (result.blocks[1].type === "mcq") {
      expect(result.blocks[1].options).toEqual(["3", "4", "5", "6", "7"])
    }
  })

  it("rejects incomplete MCQ (missing options)", () => {
    const md = `## Bad

? Only two options?

1. A
2. B

**Correct:** 1
**Explain:** nope.`

    const result = parseLessonMarkdownToBlocks(md)
    expect(result.ok).toBe(false)
    if (result.ok) return
    expect(result.error).toMatch(/Invalid MCQ/i)
  })
})
