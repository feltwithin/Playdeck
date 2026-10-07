import { describe, expect, it } from "vitest"

import {
  computeQuestionKey,
  parseQuestionSlideBody,
} from "@/features/decks/parse-slide-question"
import {
  deckSlidesToRevealModels,
  parseMarkdownDocumentToSlides,
} from "@/features/decks/slide-markdown-document"

describe("parseQuestionSlideBody", () => {
  it("parses a valid question with optional kicker", () => {
    const result = parseQuestionSlideBody({
      slideTitle: "Question 3",
      body: `## Warm-up

? HTML stands for what?

1. HyperText Markup Language {correct}
2. HighText Markdown Language
3. HyperTransfer Machine Language
4. HyperText Machine Link
`,
    })

    expect(result.kind).toBe("question")
    if (result.kind !== "question") return
    expect(result.block.kicker).toBe("Warm-up")
    expect(result.block.options).toHaveLength(4)
    expect(result.block.correctOptionIndex).toBe(0)
    expect(result.block.questionKey).toBe(
      computeQuestionKey({
        title: "Question 3",
        kicker: "Warm-up",
        prompt: "HTML stands for what?",
        options: [
          "HyperText Markup Language",
          "HighText Markdown Language",
          "HyperTransfer Machine Language",
          "HyperText Machine Link",
        ],
        correctOptionIndex: 0,
      })
    )
  })

  it("parses the minimum two-answer question", () => {
    const result = parseQuestionSlideBody({
      slideTitle: "Question",
      body: `? 2 + 2?

1. Four {correct}
2. Five
`,
    })

    expect(result.kind).toBe("question")
    if (result.kind !== "question") return
    expect(result.block.options).toHaveLength(2)
    expect(result.block.correctOptionIndex).toBe(0)
  })

  it("parses the maximum six-answer question", () => {
    const result = parseQuestionSlideBody({
      slideTitle: "Question",
      body: `? Pick the right answer.

1. One
2. Two
3. Three
4. Four {correct}
5. Five
6. Six
`,
    })

    expect(result.kind).toBe("question")
    if (result.kind !== "question") return
    expect(result.block.options).toHaveLength(6)
    expect(result.block.correctOptionIndex).toBe(3)
  })

  it("rejects zero correct answers", () => {
    const result = parseQuestionSlideBody({
      slideTitle: "Question",
      body: `? Pick one.

1. One
2. Two
`,
    })

    expect(result).toEqual({
      kind: "invalid-question",
      block: {
        type: "question",
        message: "Question slides must have exactly one `{correct}` answer.",
      },
    })
  })

  it("rejects multiple correct answers", () => {
    const result = parseQuestionSlideBody({
      slideTitle: "Question",
      body: `? Pick one.

1. One {correct}
2. Two {correct}
`,
    })

    expect(result).toEqual({
      kind: "invalid-question",
      block: {
        type: "question",
        message: "Question slides must have exactly one `{correct}` answer.",
      },
    })
  })

  it("parses multi-line answers with the marker on a continuation line", () => {
    const result = parseQuestionSlideBody({
      slideTitle: "Question",
      body: `? What is the coefficient matrix?

$$
\\begin{cases}
- x + y = 2 \\\\
x - y = -2
\\end{cases}
$$

1. $\\left\\lbrack
\\matrix {
-1 & 1 \\\\
1 & -1
}
\\right\\rbrack$ {correct}
2. $\\left\\lbrack
\\matrix {
1 & 0 \\\\
0 & -1
}
\\right\\rbrack$
3. $\\left\\lbrack
\\matrix {
-1 & 0 \\\\
0 & -1
}
\\right\\rbrack$
4. $\\left\\lbrack
\\matrix {
-1 & -2 \\\\
1 & 2
}
\\right\\rbrack$
5. $\\left\\lbrack
\\matrix {
-1 & 0 & 2 \\\\
0 & 1 & -2
}
\\right\\rbrack$
`,
    })

    expect(result.kind).toBe("question")
    if (result.kind !== "question") return
    expect(result.block.options).toHaveLength(5)
    expect(result.block.correctOptionIndex).toBe(0)
    expect(result.block.options[0]?.text).toContain("\\matrix {")
    expect(result.block.options[0]?.isCorrect).toBe(true)
  })

  it("allows blank lines between answers", () => {
    const result = parseQuestionSlideBody({
      slideTitle: "Question",
      body: `? Pick one.

1. One {correct}

2. Two
`,
    })

    expect(result.kind).toBe("question")
    if (result.kind !== "question") return
    expect(result.block.options).toHaveLength(2)
  })

  it("parses an optional **Explain:** answer explanation", () => {
    const result = parseQuestionSlideBody({
      slideTitle: "Question",
      body: `? What is $x^2$ when $x=3$?

1. $9$ {correct}
2. $6$

**Explain:** Substitute $x=3$: $3^2=9$.

Second paragraph with **markdown**.
`,
    })

    expect(result.kind).toBe("question")
    if (result.kind !== "question") return
    expect(result.block.explanation).toBe(
      "Substitute $x=3$: $3^2=9$.\n\nSecond paragraph with **markdown**."
    )
    expect(result.block.questionKey).toBe(
      computeQuestionKey({
        title: "Question",
        prompt: "What is $x^2$ when $x=3$?",
        options: ["$9$", "$6$"],
        correctOptionIndex: 0,
        explanation:
          "Substitute $x=3$: $3^2=9$.\n\nSecond paragraph with **markdown**.",
      })
    )
  })

  it("leaves explanation undefined when omitted", () => {
    const result = parseQuestionSlideBody({
      slideTitle: "Question",
      body: `? Pick one.

1. One {correct}
2. Two
`,
    })

    expect(result.kind).toBe("question")
    if (result.kind !== "question") return
    expect(result.block.explanation).toBeUndefined()
  })

  it("does not swallow **Explain:** into the last answer", () => {
    const result = parseQuestionSlideBody({
      slideTitle: "Question",
      body: `? Pick one.

1. One {correct}
2. Two
**Explain:** Because one.
`,
    })

    expect(result.kind).toBe("question")
    if (result.kind !== "question") return
    expect(result.block.options[1]?.text).toBe("Two")
    expect(result.block.explanation).toBe("Because one.")
  })

  it("accepts a plain Explain: marker", () => {
    const result = parseQuestionSlideBody({
      slideTitle: "Question",
      body: `? Pick one.

1. One {correct}
2. Two

Explain: Because one.
`,
    })

    expect(result.kind).toBe("question")
    if (result.kind !== "question") return
    expect(result.block.explanation).toBe("Because one.")
  })

  it("rejects an empty **Explain:** marker", () => {
    const result = parseQuestionSlideBody({
      slideTitle: "Question",
      body: `? Pick one.

1. One {correct}
2. Two

**Explain:**
`,
    })

    expect(result).toEqual({
      kind: "invalid-question",
      block: {
        type: "question",
        message: "Question explanations must not be empty.",
      },
    })
  })

  it("changes the question key when only the explanation changes", () => {
    const base = {
      title: "Question",
      prompt: "Pick one.",
      options: ["One", "Two"],
      correctOptionIndex: 0,
    }
    expect(computeQuestionKey({ ...base, explanation: "First" })).not.toBe(
      computeQuestionKey({ ...base, explanation: "Second" })
    )
    expect(computeQuestionKey(base)).not.toBe(
      computeQuestionKey({ ...base, explanation: "First" })
    )
  })

  it("still rejects trailing content separated by a blank line", () => {
    const result = parseQuestionSlideBody({
      slideTitle: "Question",
      body: `? Pick one.

1. One {correct}
2. Two

Extra paragraph
`,
    })

    expect(result).toEqual({
      kind: "invalid-question",
      block: {
        type: "question",
        message:
          "Question slides may only contain an optional `##` kicker, the prompt, the answers, and an optional `**Explain:**` line.",
      },
    })
  })

  it("returns not-question for plain markdown slides", () => {
    expect(
      parseQuestionSlideBody({
        slideTitle: "Plain",
        body: `This is a regular slide with a numbered list.

1. Still regular
2. Still regular
`,
      })
    ).toEqual({ kind: "not-question" })
  })
})

describe("deckSlidesToRevealModels with question parsing", () => {
  it("maps a valid question slide to the question model", () => {
    const slides = deckSlidesToRevealModels(
      parseMarkdownDocumentToSlides(`# Question 3

## Warm-up

? HTML stands for what?

1. HyperText Markup Language {correct}
2. HighText Markdown Language
3. HyperTransfer Machine Language
4. HyperText Machine Link
`)
    )

    expect(slides[0]?.question).not.toBeNull()
    expect(slides[0]?.poll).toBeNull()
    expect(slides[0]?.interactiveError).toBeNull()
  })

  it("maps an invalid question slide to an interactive error", () => {
    const slides = deckSlidesToRevealModels(
      parseMarkdownDocumentToSlides(`# Question

? Pick one.

1. One
2. Two
`)
    )

    expect(slides[0]?.question).toBeNull()
    expect(slides[0]?.interactiveError).toEqual({
      type: "question",
      message: "Question slides must have exactly one `{correct}` answer.",
    })
  })
})

describe("typed-answer questions", () => {
  it("parses **Answer:** lines as a typed question with synthetic options", () => {
    const result = parseQuestionSlideBody({
      slideTitle: "Question",
      body: `## Fractions

? Simplify $\\dfrac{6}{8}$.

**Answer:** $\\frac{3}{4}$
**Tolerance:** 0.01

**Explain:** Divide by $2$.`,
    })
    expect(result.kind).toBe("question")
    if (result.kind !== "question") return
    expect(result.block).toMatchObject({
      kicker: "Fractions",
      prompt: "Simplify $\\dfrac{6}{8}$.",
      correctOptionIndex: 0,
      explanation: "Divide by $2$.",
      input: {
        fields: [{ answers: [{ kind: "expression", latex: "\\frac{3}{4}" }] }],
        tolerance: 0.01,
      },
    })
    expect(result.block.options.map((o) => o.isCorrect)).toEqual([true, false])
  })

  it("parses a matrix answer without an explanation", () => {
    const result = parseQuestionSlideBody({
      body: `? Compute $AB$.

**Answer:** $\\begin{vmatrix} -6 & -46 \\\\ 6 & 20 \\end{vmatrix}$`,
    })
    expect(result.kind).toBe("question")
    if (result.kind !== "question") return
    expect(result.block.input?.fields[0]?.answers).toEqual([
      {
        kind: "matrix",
        rows: [
          ["-6", "-46"],
          ["6", "20"],
        ],
      },
    ])
    expect(result.block.explanation).toBeUndefined()
  })

  it("gives typed questions a key distinct from the same prompt as an MCQ", () => {
    const typed = parseQuestionSlideBody({
      body: `? What is $2+2$?\n\n**Answer:** 4`,
    })
    const other = parseQuestionSlideBody({
      body: `? What is $2+2$?\n\n**Answer:** 5`,
    })
    if (typed.kind !== "question" || other.kind !== "question") {
      throw new Error("expected questions")
    }
    expect(typed.block.questionKey).not.toBe(other.block.questionKey)
  })

  it("parses several labelled inputs in any order", () => {
    const result = parseQuestionSlideBody({
      body: `? Find all possible values of $k$.

**Input:** $k =$
**Answer:** 4
**Input:** $k =$
**Answer:** 6
**Order:** any

**Explain:** Solve the quadratic.`,
    })
    expect(result.kind).toBe("question")
    if (result.kind !== "question") return
    expect(result.block.prompt).toBe("Find all possible values of $k$.")
    expect(result.block.input).toEqual({
      fields: [
        { label: "$k =$", answers: [{ kind: "expression", latex: "4" }] },
        { label: "$k =$", answers: [{ kind: "expression", latex: "6" }] },
      ],
      anyOrder: true,
    })
    expect(result.block.explanation).toBe("Solve the quadratic.")
  })

  it("keys inputs by their order flag", () => {
    const body = (order: string) =>
      `? Q?\n\n**Input:** $x =$\n**Answer:** 1\n**Input:** $y =$\n**Answer:** 2${order}`
    const ordered = parseQuestionSlideBody({ body: body("") })
    const any = parseQuestionSlideBody({ body: body("\n**Order:** any") })
    if (ordered.kind !== "question" || any.kind !== "question") {
      throw new Error("expected questions")
    }
    expect(ordered.block.input?.anyOrder).toBeUndefined()
    expect(ordered.block.questionKey).not.toBe(any.block.questionKey)
  })

  it.each([
    [
      "an answer before the first input",
      "**Answer:** 1\n**Input:** $x =$\n**Answer:** 2",
    ],
    [
      "an input without an answer",
      "**Input:** $x =$\n**Input:** $y =$\n**Answer:** 2",
    ],
    ["an unknown order", "**Input:** $x =$\n**Answer:** 1\n**Order:** sorted"],
    [
      "too many inputs",
      Array.from({ length: 7 }, (_, i) => `**Input:**\n**Answer:** ${i}`).join(
        "\n"
      ),
    ],
  ])("rejects %s", (_, section) => {
    const result = parseQuestionSlideBody({ body: `? Q?\n\n${section}` })
    expect(result.kind).toBe("invalid-question")
  })

  it("rejects mixing numbered answers and **Answer:**", () => {
    const result = parseQuestionSlideBody({
      body: `? Q?\n\n**Answer:** 4\n\n1. Four {correct}\n2. Five`,
    })
    expect(result.kind).toBe("invalid-question")
  })

  it("leaves content slides that only mention **Answer:** alone", () => {
    const result = parseQuestionSlideBody({
      slideTitle: "Worked example",
      body: `Solve $x + 1 = 3$.\n\n**Answer:** $x = 2$`,
    })
    expect(result.kind).toBe("not-question")
  })

  it("parses the pasted Cramer's rule card as a deck slide", () => {
    const md = `## Question 1

? Consider the system. Enter $D_y$ as a matrix.

**Answer:** $\\begin{vmatrix} -6 & -46 \\\\ 6 & 20 \\end{vmatrix}$

**Explain:** Replace the second column.`
    const [model] = deckSlidesToRevealModels(parseMarkdownDocumentToSlides(md))
    expect(model?.interactiveError).toBeNull()
    expect(model?.question?.input?.fields[0]?.answers[0]?.kind).toBe("matrix")
  })
})
