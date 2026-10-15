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

  it("parses a multi-select MCQ from a **Correct:** list", () => {
    const md = `? Which are application-layer protocols?

1. HTTP
2. TCP
3. DNS
4. IP
5. Ethernet

**Correct:** 3, 1
**Explain:** HTTP and DNS.`

    const result = parseLessonMarkdownToBlocks(md)
    expect(result.ok).toBe(true)
    if (!result.ok) return
    expect(result.blocks[0]).toMatchObject({
      type: "mcq",
      correctIndex: 0,
      correctIndices: [0, 2],
    })
  })

  it("keeps a single-answer MCQ free of correctIndices", () => {
    const md = `? Pick one

1. a
2. b
3. c
4. d
5. e

**Correct:** C
**Explain:** c.`

    const result = parseLessonMarkdownToBlocks(md)
    expect(result.ok).toBe(true)
    if (!result.ok) return
    expect(result.blocks[0]).toMatchObject({ correctIndex: 2 })
    expect(result.blocks[0]).not.toHaveProperty("correctIndices")
  })

  it.each([
    ["1, 1", "an option listed twice"],
    ["1, 2, 3, 4, 5", "every option correct"],
  ])("rejects **Correct:** %s (%s)", (list) => {
    const md = `? Pick

1. a
2. b
3. c
4. d
5. e

**Correct:** ${list}
**Explain:** x.`

    expect(parseLessonMarkdownToBlocks(md).ok).toBe(false)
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

  it("parses a reveal block with multi-line steps and an answer", () => {
    const md = `## Exercise 27

? Determine whether it converges.

$$a_n = \\frac{5}{n+2}$$

**Step:** Divide by $n$:
$$a_n = \\frac{5/n}{1+2/n}$$

**Step:** Two facts:
1. $5/n \\to 0$
2. $2/n \\to 0$

**Answer:** Converges to $0.$`

    const result = parseLessonMarkdownToBlocks(md)
    expect(result.ok).toBe(true)
    if (!result.ok) return
    expect(result.blocks).toEqual([
      {
        type: "reveal",
        title: "Exercise 27",
        prompt: "Determine whether it converges.\n\n$$a_n = \\frac{5}{n+2}$$",
        steps: [
          "Divide by $n$:\n$$a_n = \\frac{5/n}{1+2/n}$$",
          "Two facts:\n1. $5/n \\to 0$\n2. $2/n \\to 0$",
        ],
        answer: "Converges to $0.$",
      },
    ])
  })

  it("parses a reveal block without an answer next to an MCQ", () => {
    const md = `? Why?

**Step:** Because.

---

? Pick one

1. a
2. b
3. c
4. d
5. e

**Correct:** 2
**Explain:** b.`

    const result = parseLessonMarkdownToBlocks(md)
    expect(result.ok).toBe(true)
    if (!result.ok) return
    expect(result.blocks[0]).toEqual({
      type: "reveal",
      prompt: "Why?",
      steps: ["Because."],
    })
    expect(result.blocks[1].type).toBe("mcq")
  })

  it("rejects a reveal block without a ? prompt", () => {
    const result = parseLessonMarkdownToBlocks(`Some text\n\n**Step:** one`)
    expect(result.ok).toBe(false)
    if (result.ok) return
    expect(result.error).toMatch(/Invalid reveal block \(segment 1\).*prompt/)
  })

  it("rejects an empty reveal step", () => {
    const result = parseLessonMarkdownToBlocks(
      `? Q\n\n**Step:**\n\n**Step:** two`
    )
    expect(result.ok).toBe(false)
    if (result.ok) return
    expect(result.error).toMatch(/Step 1 is empty/)
  })

  it("parses an expression input block with tolerance and several answers", () => {
    const md = `## Check: simplify

? Simplify $\\dfrac{6}{8}$.

**Answer:** $\\frac{3}{4}$
**Answer:** 0.75

**Tolerance:** 0.01

**Explain:** Divide top and bottom by 2.

Then simplify.`

    const result = parseLessonMarkdownToBlocks(md)
    expect(result.ok).toBe(true)
    if (!result.ok) return
    expect(result.blocks).toEqual([
      {
        type: "input",
        title: "Check: simplify",
        prompt: "Simplify $\\dfrac{6}{8}$.",
        fields: [
          {
            answers: [
              { kind: "expression", latex: "\\frac{3}{4}" },
              { kind: "expression", latex: "0.75" },
            ],
          },
        ],
        tolerance: 0.01,
        explanation: "Divide top and bottom by 2.\n\nThen simplify.",
      },
    ])
  })

  it("parses a multi-line matrix answer", () => {
    const md = `? Compute $AB$.

**Answer:** $\\begin{pmatrix}
1 & \\frac{1}{2} \\\\
0 & -3
\\end{pmatrix}$

**Explain:** Multiply rows by columns.`

    const result = parseLessonMarkdownToBlocks(md)
    expect(result.ok).toBe(true)
    if (!result.ok) return
    expect(result.blocks[0]).toMatchObject({
      type: "input",
      fields: [
        {
          answers: [
            {
              kind: "matrix",
              rows: [
                ["1", "\\frac{1}{2}"],
                ["0", "-3"],
              ],
            },
          ],
        },
      ],
    })
  })

  it("rejects a ragged matrix answer", () => {
    const md = `? Compute $A$.

**Answer:** $\\begin{bmatrix}1 & 2 \\\\ 3\\end{bmatrix}$

**Explain:** Hmm.`
    const result = parseLessonMarkdownToBlocks(md)
    expect(result).toEqual({
      ok: false,
      error:
        "Invalid input block (segment 1): Matrix answer rows have different lengths.",
    })
  })

  it("rejects an input block without an explanation", () => {
    const result = parseLessonMarkdownToBlocks(`? What is $2+2$?

**Answer:** 4`)
    expect(result.ok).toBe(false)
    if (result.ok) return
    expect(result.error).toMatch(/Explain/)
  })

  it("rejects mixing matrix and expression answers", () => {
    const result = parseLessonMarkdownToBlocks(`? Q?

**Answer:** 4
**Answer:** $\\begin{pmatrix}4\\end{pmatrix}$

**Explain:** E.`)
    expect(result.ok).toBe(false)
  })

  it("keeps **Answer:** after steps as a reveal block", () => {
    const result = parseLessonMarkdownToBlocks(`? Find $x$.

**Step:** Solve.

**Answer:** $x = 2$`)
    expect(result.ok).toBe(true)
    if (!result.ok) return
    expect(result.blocks[0]).toMatchObject({
      type: "reveal",
      answer: "$x = 2$",
    })
  })
})
