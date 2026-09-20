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
      }),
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
      "Substitute $x=3$: $3^2=9$.\n\nSecond paragraph with **markdown**.",
    )
    expect(result.block.questionKey).toBe(
      computeQuestionKey({
        title: "Question",
        prompt: "What is $x^2$ when $x=3$?",
        options: ["$9$", "$6$"],
        correctOptionIndex: 0,
        explanation:
          "Substitute $x=3$: $3^2=9$.\n\nSecond paragraph with **markdown**.",
      }),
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
      computeQuestionKey({ ...base, explanation: "Second" }),
    )
    expect(computeQuestionKey(base)).not.toBe(
      computeQuestionKey({ ...base, explanation: "First" }),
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
      }),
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
`),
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
`),
    )

    expect(slides[0]?.question).toBeNull()
    expect(slides[0]?.interactiveError).toEqual({
      type: "question",
      message: "Question slides must have exactly one `{correct}` answer.",
    })
  })
})
