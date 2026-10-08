import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import type { QuestionBlock } from "@/features/decks/parse-slide-question"
import { QuestionSlideCard } from "@/features/slides/question-slide-card"

const baseQuestion: QuestionBlock = {
  type: "question",
  questionKey: "question_test",
  kicker: "Warm-up",
  prompt: "What is the capital of Vietnam?",
  options: [
    { text: "Hanoi", isCorrect: true },
    { text: "Da Nang", isCorrect: false },
    { text: "Hue", isCorrect: false },
    { text: "Can Tho", isCorrect: false },
  ],
  correctOptionIndex: 0,
}

describe("QuestionSlideCard", () => {
  // Unified compact centered card: preview / presenter / audience share the
  // same 2xl-3xl prompt + vertical list. Audience idle/submitted keep their
  // full-screen takeovers; selection + results use the compact list.
  it("shows presenter progress while open without revealing correctness", () => {
    const { container } = render(
      <QuestionSlideCard
        block={baseQuestion}
        variant="presenter"
        state="open"
        layout="overlay"
        counts={[0, 0, 0, 0]}
        answeredCount={18}
        myAnswer={null}
      />,
    )

    expect(screen.getByText("18")).toBeInTheDocument()
    expect(screen.getByText("answers")).toBeInTheDocument()
    expect(screen.getByText("Warm-up")).toBeInTheDocument()
    expect(screen.getByText("What is the capital of Vietnam?")).toBeInTheDocument()
    expect(screen.getByText("Question")).toBeInTheDocument()
    // Options visible but not yet revealed (no correctness markers).
    expect(screen.getByText("Hanoi")).toBeInTheDocument()
    expect(
      container.querySelectorAll("[data-question-result]").length
    ).toBe(0)
    expect(screen.queryByText("Live")).not.toBeInTheDocument()
  })

  it("mirrors the upcoming prompt without options on the audience idle screen", () => {
    render(
      <QuestionSlideCard
        block={baseQuestion}
        variant="audience"
        state="idle"
        layout="overlay"
        counts={[0, 0, 0, 0]}
        answeredCount={0}
        myAnswer={null}
        audienceAccountId="audience_1"
      />,
    )

    expect(screen.getByText("Question")).toBeInTheDocument()
    expect(screen.getByText("Warm-up")).toBeInTheDocument()
    expect(
      screen.getByText("What is the capital of Vietnam?"),
    ).toBeInTheDocument()
    expect(
      screen.getByText(/answer options appear when the question starts/i),
    ).toBeInTheDocument()
    // Options stay hidden until the presenter launches the question.
    expect(screen.queryByText("Hanoi")).not.toBeInTheDocument()
    expect(screen.queryByText("Da Nang")).not.toBeInTheDocument()
    expect(screen.queryByText(/Eyes on the screen/i)).not.toBeInTheDocument()
  })

  it("shows compact results with correct highlight for audience reveal", () => {
    const { container } = render(
      <QuestionSlideCard
        block={baseQuestion}
        variant="audience"
        state="revealed"
        layout="overlay"
        counts={[3, 1, 2, 0]}
        answeredCount={6}
        myAnswer={2}
        audienceAccountId="audience_1"
      />,
    )

    // No full-screen takeover anymore; full compact list with percentages.
    expect(screen.queryByText("Not quite!")).not.toBeInTheDocument()
    expect(screen.queryByText("Correct option")).not.toBeInTheDocument()
    expect(screen.getByText("Hanoi")).toBeInTheDocument()
    expect(screen.getByText("What is the capital of Vietnam?")).toBeInTheDocument()
    const rows = [
      ...container.querySelectorAll<HTMLElement>("[data-question-result]"),
    ].map((node) => node.dataset.questionResult)
    expect(rows.length).toBe(baseQuestion.options.length)
    expect(rows.filter((tone) => tone === "correct").length).toBe(1)
    expect(screen.getByText("6 responses")).toBeInTheDocument()
  })

  it("shows a compact reveal when audience did not answer", () => {
    const { container } = render(
      <QuestionSlideCard
        block={baseQuestion}
        variant="audience"
        state="revealed"
        layout="overlay"
        counts={[3, 1, 2, 0]}
        answeredCount={6}
        myAnswer={null}
        audienceAccountId="audience_1"
      />,
    )

    expect(screen.queryByText("Time's up!")).not.toBeInTheDocument()
    expect(screen.getByText("Hanoi")).toBeInTheDocument()
    expect(
      container.querySelectorAll("[data-question-result]").length
    ).toBe(baseQuestion.options.length)
    expect(screen.getByText("6 responses")).toBeInTheDocument()
  })

  it("shows the answer explanation in the reveal", () => {
    const explainedQuestion: QuestionBlock = {
      ...baseQuestion,
      explanation: "Hanoi has been the capital since 1945.",
    }
    render(
      <QuestionSlideCard
        block={explainedQuestion}
        variant="audience"
        state="revealed"
        layout="overlay"
        counts={[3, 1, 2, 0]}
        answeredCount={6}
        myAnswer={2}
        audienceAccountId="audience_1"
      />,
    )

    expect(screen.getByText("Explanation")).toBeInTheDocument()
    expect(
      screen.getByText(/Hanoi has been the capital since 1945\./),
    ).toBeInTheDocument()
  })

  it("renders Markdown lists in the explanation", () => {
    render(
      <QuestionSlideCard
        block={{ ...baseQuestion, explanation: "Note that\n\n- first\n\n- second" }}
        variant="audience"
        state="revealed"
        layout="overlay"
        counts={[3, 1, 2, 0]}
        answeredCount={6}
        myAnswer={2}
        audienceAccountId="audience_1"
      />,
    )

    const panel = screen.getByRole("region", { name: "Answer explanation" })
    expect(panel.querySelectorAll("ul > li")).toHaveLength(2)
    expect(panel.querySelector(".lesson-md")).not.toBeNull()
  })

  it("hides the explanation while the question is open", () => {
    const explainedQuestion: QuestionBlock = {
      ...baseQuestion,
      explanation: "Hanoi has been the capital since 1945.",
    }
    render(
      <QuestionSlideCard
        block={explainedQuestion}
        variant="audience"
        state="open"
        layout="overlay"
        counts={[0, 0, 0, 0]}
        answeredCount={0}
        myAnswer={null}
        audienceAccountId="audience_1"
      />,
    )

    expect(screen.queryByText("Explanation")).not.toBeInTheDocument()
  })

  it("can hide the explanation panel (scaled thumbnails)", () => {
    const explainedQuestion: QuestionBlock = {
      ...baseQuestion,
      explanation: "Hanoi has been the capital since 1945.",
    }
    render(
      <QuestionSlideCard
        block={explainedQuestion}
        variant="presenter"
        state="revealed"
        layout="overlay"
        counts={[3, 1, 2, 0]}
        answeredCount={6}
        myAnswer={null}
        showExplanation={false}
      />,
    )

    expect(screen.queryByText("Explanation")).not.toBeInTheDocument()
    expect(
      screen.queryByText(/Hanoi has been the capital since 1945\./),
    ).not.toBeInTheDocument()
  })

  it("uses compact rows with green correct indicator for presenter reveal", () => {
    const { container } = render(
      <QuestionSlideCard
        block={baseQuestion}
        variant="presenter"
        state="revealed"
        layout="overlay"
        counts={[5, 3, 2, 1]}
        answeredCount={11}
        myAnswer={null}
      />,
    )

    const rows = [
      ...container.querySelectorAll<HTMLElement>("[data-question-result]"),
    ].map((node) => node.dataset.questionResult)

    expect(rows.length).toBe(baseQuestion.options.length)
    expect(rows.filter((tone) => tone === "correct").length).toBe(1)
    expect(rows.filter((tone) => tone === "incorrect").length).toBe(
      baseQuestion.options.length - 1
    )
    // Bar-chart fill: one left-to-right fill per row, width ~ vote share.
    const fills = [
      ...container.querySelectorAll<HTMLElement>(
        "[data-question-result-fill]"
      ),
    ]
    expect(fills.length).toBe(baseQuestion.options.length)
    // 5/11 ≈ 45.5%, 3/11 ≈ 27.3%, 2/11 ≈ 18.2%, 1/11 ≈ 9.1%
    expect(fills[0]?.style.width).toBe("45.5%")
    expect(fills[1]?.style.width).toBe("27.3%")
    expect(fills[3]?.style.width).toBe("9.1%")
    expect(
      container.querySelectorAll("[data-question-result-tone]").length
    ).toBe(0)
    expect(screen.queryByText("Correct!")).not.toBeInTheDocument()
    expect(screen.queryByText("Your choice")).not.toBeInTheDocument()
    expect(screen.queryByText(/votes/)).not.toBeInTheDocument()
    expect(screen.getByText("11 responses")).toBeInTheDocument()
  })

  it("renders full-size fractions for matrix options in presenter overlay", () => {
    const matrixQuestion: QuestionBlock = {
      ...baseQuestion,
      prompt: "Solve the following system of equations:",
      options: [
        {
          text: "$\\begin{bmatrix} -\\frac{15}{2} \\\\ -\\frac{1}{3} \\\\ -4 \\end{bmatrix}$",
          isCorrect: false,
        },
        {
          text: "$\\begin{bmatrix} \\frac{11}{2} \\\\ \\frac{5}{2} \\\\ -4 \\end{bmatrix}$",
          isCorrect: true,
        },
      ],
      correctOptionIndex: 1,
    }
    const { container } = render(
      <QuestionSlideCard
        block={matrixQuestion}
        variant="presenter"
        state="open"
        layout="overlay"
        counts={[0, 0]}
        answeredCount={0}
        myAnswer={null}
      />,
    )

    const optionHtml = [
      ...container.querySelectorAll("[data-question-option-text]"),
    ]
      .map((node) => node.innerHTML)
      .join("")
    // Matrices with fractions rendered…
    expect(optionHtml).toContain("mfrac")
    // …at full size, never cramped scriptscript style.
    expect(optionHtml).not.toContain("mtight")
  })

  it("renders zero-width fill when there are no answers", () => {
    const { container } = render(
      <QuestionSlideCard
        block={baseQuestion}
        variant="presenter"
        state="revealed"
        layout="overlay"
        counts={[0, 0, 0, 0]}
        answeredCount={0}
        myAnswer={null}
      />,
    )

    const fills = [
      ...container.querySelectorAll<HTMLElement>(
        "[data-question-result-fill]"
      ),
    ]
    expect(fills.length).toBe(baseQuestion.options.length)
    for (const fill of fills) {
      expect(fill.style.width).toBe("0%")
    }
  })
})
