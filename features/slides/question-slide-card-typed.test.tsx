import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

// MathLive needs a real browser; a plain input stands in for <math-field>.
vi.mock("@/features/math-input/components/math-field", () => ({
  MathField: ({
    value,
    onChange,
    disabled,
    ariaLabel,
  }: {
    value: string
    onChange: (latex: string) => void
    disabled?: boolean
    ariaLabel: string
  }) => (
    <input
      aria-label={ariaLabel}
      value={value}
      disabled={disabled}
      onChange={(e) => onChange(e.target.value)}
    />
  ),
}))

import type { QuestionBlock } from "@/features/decks/parse-slide-question"
import { QuestionSlideCard } from "@/features/slides/question-slide-card"

const typedQuestion: QuestionBlock = {
  type: "question",
  questionKey: "question_typed",
  prompt: "Simplify 6/8.",
  options: [
    { text: "Correct", isCorrect: true },
    { text: "Incorrect", isCorrect: false },
  ],
  correctOptionIndex: 0,
  explanation: "Divide by 2.",
  input: {
    fields: [{ answers: [{ kind: "expression", latex: "\\frac{3}{4}" }] }],
  },
}

describe("QuestionSlideCard typed answers", () => {
  it("lets the audience type and submit an answer", () => {
    const onSubmitInput = vi.fn()
    render(
      <QuestionSlideCard
        block={typedQuestion}
        variant="audience"
        state="open"
        layout="overlay"
        counts={[0, 0]}
        answeredCount={0}
        myAnswer={null}
        onSubmitInput={onSubmitInput}
      />
    )
    const submit = screen.getByRole("button", { name: "Submit answer" })
    expect(submit).toBeDisabled()
    fireEvent.change(screen.getByLabelText("Your answer"), {
      target: { value: "0.75" },
    })
    fireEvent.click(submit)
    expect(onSubmitInput).toHaveBeenCalledWith([
      { kind: "expression", latex: "0.75" },
    ])
  })

  it("submits one response per labelled input", () => {
    const onSubmitInput = vi.fn()
    render(
      <QuestionSlideCard
        block={{
          ...typedQuestion,
          input: {
            fields: [
              { label: "$k =$", answers: [{ kind: "expression", latex: "4" }] },
              { label: "$k =$", answers: [{ kind: "expression", latex: "6" }] },
            ],
            anyOrder: true,
          },
        }}
        variant="audience"
        state="open"
        layout="overlay"
        counts={[0, 0]}
        answeredCount={0}
        myAnswer={null}
        onSubmitInput={onSubmitInput}
      />
    )
    expect(
      screen.getByText("Enter the answers in any order.")
    ).toBeInTheDocument()
    const submit = screen.getByRole("button", { name: "Submit answer" })
    fireEvent.change(screen.getByLabelText("Answer 1"), {
      target: { value: "6" },
    })
    expect(submit).toBeDisabled()
    fireEvent.change(screen.getByLabelText("Answer 2"), {
      target: { value: "4" },
    })
    fireEvent.click(submit)
    expect(onSubmitInput).toHaveBeenCalledWith([
      { kind: "expression", latex: "6" },
      { kind: "expression", latex: "4" },
    ])
  })

  it("shows the locked answer while the question is open", () => {
    render(
      <QuestionSlideCard
        block={typedQuestion}
        variant="audience"
        state="open"
        layout="overlay"
        counts={[0, 0]}
        answeredCount={0}
        myAnswer={0}
        myAnswerLatex="0.75"
      />
    )
    expect(screen.getByText("Your answer")).toBeInTheDocument()
    expect(screen.queryByText("Correct!")).toBeNull()
    expect(screen.queryByRole("button", { name: "Submit answer" })).toBeNull()
  })

  it("never shows the expected answer before the reveal", () => {
    const { container } = render(
      <QuestionSlideCard
        block={typedQuestion}
        variant="preview"
        state="idle"
        layout="overlay"
        counts={[0, 0]}
        answeredCount={0}
        myAnswer={null}
      />
    )
    expect(
      screen.getByText("Students type their answer on their device.")
    ).toBeInTheDocument()
    expect(container.querySelector(".katex")).toBeNull()
  })

  it("shows the answer, outcome and grouped entries on reveal", () => {
    render(
      <QuestionSlideCard
        block={typedQuestion}
        variant="presenter"
        state="revealed"
        layout="overlay"
        counts={[2, 1]}
        answeredCount={3}
        myAnswer={null}
        submittedAnswers={[
          { latex: "0.75", correct: true },
          { latex: "0.75 ", correct: true },
          { latex: "0.7", correct: false },
        ]}
      />
    )
    expect(screen.getByLabelText("Correct answer")).toBeInTheDocument()
    expect(screen.getByText("What students entered")).toBeInTheDocument()
    expect(screen.getByText("×2")).toBeInTheDocument()
    expect(screen.getByText("×1")).toBeInTheDocument()
  })

  it("tells a student whether they were right", () => {
    render(
      <QuestionSlideCard
        block={typedQuestion}
        variant="audience"
        state="revealed"
        layout="overlay"
        counts={[2, 1]}
        answeredCount={3}
        myAnswer={1}
        myAnswerLatex="0.7"
      />
    )
    // No "Not quite" banner: the tiles carry the outcome.
    expect(screen.queryByText("Not quite")).not.toBeInTheDocument()
    expect(
      screen.getByLabelText("Your answer — incorrect")
    ).toHaveAttribute("data-tone", "incorrect")
    expect(screen.getByLabelText("Correct answer")).toHaveAttribute(
      "data-tone",
      "correct"
    )
  })
})
