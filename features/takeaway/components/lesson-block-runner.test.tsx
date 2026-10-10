import { fireEvent, render, screen } from "@testing-library/react"
import { beforeEach, describe, expect, it, vi } from "vitest"

vi.mock("@/features/decks/render-slide-markdown", () => ({
  slideMarkdownToSafeHtml: vi.fn((md: string) => `<p>${md}</p>`),
}))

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

import { slideMarkdownToSafeHtml } from "@/features/decks/render-slide-markdown"
import { LessonBlockRunner } from "@/features/takeaway/components/lesson-block-runner"
import type { LessonBlock } from "@/features/takeaway/parse-lesson-blocks"

const renderMock = vi.mocked(slideMarkdownToSafeHtml)

const blocks: LessonBlock[] = [
  {
    type: "mcq",
    prompt: "Q1 prompt",
    options: ["a", "b", "c", "d", "e"],
    correctIndex: 0,
    explanation: "Because one.",
  },
  {
    type: "mcq",
    prompt: "Q2 prompt",
    options: ["a", "b", "c", "d", "e"],
    correctIndex: 1,
    explanation: "Because two.",
  },
]

/** prompt + 5 options + explanation per MCQ. */
const FRAGMENTS_PER_MCQ = 7

beforeEach(() => {
  renderMock.mockClear()
})

describe("LessonBlockRunner", () => {
  it("renders each markdown fragment exactly once at mount", () => {
    render(<LessonBlockRunner blocks={blocks} lessonId="lesson-1" />)

    expect(renderMock).toHaveBeenCalledTimes(blocks.length * FRAGMENTS_PER_MCQ)
  })

  it("does not re-render markdown when picking an option or submitting", () => {
    render(<LessonBlockRunner blocks={blocks} lessonId="lesson-1" />)
    const mountCalls = renderMock.mock.calls.length
    const radios = screen.getAllByRole("radio")

    fireEvent.click(radios[0])
    expect(radios[0]).toBeChecked()
    expect(renderMock).toHaveBeenCalledTimes(mountCalls)

    fireEvent.click(screen.getAllByRole("button", { name: "Check" })[0])
    expect(screen.getByText("Correct!")).toBeInTheDocument()
    expect(renderMock).toHaveBeenCalledTimes(mountCalls)
  })

  it("shows Not quite, then the answer and explanation on request", () => {
    render(<LessonBlockRunner blocks={blocks} lessonId="lesson-1" />)

    fireEvent.click(screen.getAllByRole("radio")[1])
    fireEvent.click(screen.getAllByRole("button", { name: "Check" })[0])

    expect(screen.getByText("Not quite")).toBeInTheDocument()
    expect(screen.queryByText(/Because one\./)).toBeNull()

    fireEvent.click(screen.getByRole("button", { name: "See answer" }))
    expect(screen.getByText(/Because one\./)).toBeInTheDocument()
  })

  it("offers Try again after a wrong answer but not after a correct one", () => {
    render(<LessonBlockRunner blocks={blocks} lessonId="lesson-1" />)

    const radios = screen.getAllByRole("radio")

    fireEvent.click(radios[1])
    fireEvent.click(screen.getAllByRole("button", { name: "Check" })[0])
    expect(
      screen.getByRole("button", { name: "Try again" })
    ).toBeInTheDocument()

    fireEvent.click(screen.getAllByRole("radio")[6])
    fireEvent.click(screen.getAllByRole("button", { name: "Check" })[0])
    expect(screen.getAllByRole("button", { name: "Try again" })).toHaveLength(1)
  })

  it("resets the card so a new answer can be submitted after Try again", () => {
    render(<LessonBlockRunner blocks={blocks} lessonId="lesson-1" />)

    const radios = screen.getAllByRole("radio")

    fireEvent.click(radios[1])
    fireEvent.click(screen.getAllByRole("button", { name: "Check" })[0])
    expect(screen.getByText("Not quite")).toBeInTheDocument()

    fireEvent.click(screen.getByRole("button", { name: "Try again" }))

    expect(screen.queryByText("Not quite")).toBeNull()
    expect(radios[1]).not.toBeChecked()
    expect(radios[1]).toBeEnabled()

    fireEvent.click(radios[0])
    fireEvent.click(screen.getAllByRole("button", { name: "Check" })[0])
    expect(screen.getByText("Correct!")).toBeInTheDocument()
  })

  describe("reveal blocks", () => {
    const revealBlocks: LessonBlock[] = [
      {
        type: "reveal",
        prompt: "Reveal prompt",
        steps: ["Step one", "Step two"],
        answer: "Final answer",
      },
    ]

    it("reveals one step at a time, then the answer", () => {
      render(<LessonBlockRunner blocks={revealBlocks} lessonId="lesson-1" />)
      const mountCalls = renderMock.mock.calls.length

      expect(screen.queryByText("Step one")).toBeNull()

      fireEvent.click(screen.getByRole("button", { name: "Reveal answer" }))
      expect(screen.getByText("Step one")).toBeInTheDocument()
      expect(screen.queryByText("Step two")).toBeNull()
      expect(screen.getByText("1 of 3")).toBeInTheDocument()

      fireEvent.click(screen.getByRole("button", { name: "Next step" }))
      expect(screen.getByText("Step two")).toBeInTheDocument()
      expect(screen.queryByText("Final answer")).toBeNull()

      fireEvent.click(screen.getByRole("button", { name: "Show answer" }))
      expect(screen.getByText("Final answer")).toBeInTheDocument()
      expect(screen.queryByRole("button", { name: "Show all" })).toBeNull()
      expect(renderMock).toHaveBeenCalledTimes(mountCalls)
    })

    it("shows everything with Show all and resets with Hide", () => {
      render(<LessonBlockRunner blocks={revealBlocks} lessonId="lesson-1" />)

      fireEvent.click(screen.getByRole("button", { name: "Show all" }))
      expect(screen.getByText("Step one")).toBeInTheDocument()
      expect(screen.getByText("Step two")).toBeInTheDocument()
      expect(screen.getByText("Final answer")).toBeInTheDocument()

      fireEvent.click(screen.getByRole("button", { name: "Hide" }))
      expect(screen.queryByText("Step one")).toBeNull()
      expect(
        screen.getByRole("button", { name: "Reveal answer" })
      ).toBeInTheDocument()
    })
  })

  describe("input blocks", () => {
    const expressionBlocks: LessonBlock[] = [
      {
        type: "input",
        prompt: "Simplify 6/8.",
        fields: [{ answers: [{ kind: "expression", latex: "\\frac{3}{4}" }] }],
        explanation: "Divide by 2.",
      },
    ]

    it("grades an equivalent form as correct", async () => {
      render(<LessonBlockRunner blocks={expressionBlocks} lessonId="l" />)
      const submit = screen.getByRole("button", { name: "Check" })
      expect(submit).toBeDisabled()

      fireEvent.change(screen.getByLabelText("Your answer"), {
        target: { value: "0.75" },
      })
      fireEvent.click(submit)

      expect(await screen.findByText("Correct!")).toBeInTheDocument()
      expect(screen.queryByText(/Divide by 2\./)).toBeNull()
      fireEvent.click(screen.getByRole("button", { name: "Why?" }))
      expect(screen.getByText(/Divide by 2\./)).toBeInTheDocument()
    })

    it("keeps the typed answer editable after Try again", async () => {
      render(<LessonBlockRunner blocks={expressionBlocks} lessonId="l" />)
      const field = screen.getByLabelText("Your answer")
      fireEvent.change(field, { target: { value: "0.7" } })
      fireEvent.click(screen.getByRole("button", { name: "Check" }))

      expect(await screen.findByText("Not quite")).toBeInTheDocument()
      expect(field).toBeDisabled()

      fireEvent.click(screen.getByRole("button", { name: "Try again" }))
      expect(field).toBeEnabled()
      expect(field).toHaveValue("0.7")
    })

    it("lets the student size the matrix and grades by cell", async () => {
      const matrixBlocks: LessonBlock[] = [
        {
          type: "input",
          prompt: "Write I.",
          fields: [
            {
              answers: [
                {
                  kind: "matrix",
                  rows: [
                    ["1", "0"],
                    ["0", "1"],
                  ],
                },
              ],
            },
          ],
          explanation: "Identity.",
        },
      ]
      render(<LessonBlockRunner blocks={matrixBlocks} lessonId="l" />)
      expect(screen.getAllByLabelText(/^Row \d, column \d$/)).toHaveLength(4)

      fireEvent.click(screen.getByRole("button", { name: "More columns" }))
      expect(screen.getAllByLabelText(/^Row \d, column \d$/)).toHaveLength(6)
      fireEvent.click(screen.getByRole("button", { name: "Fewer columns" }))

      const fill = (label: string, value: string) =>
        fireEvent.change(screen.getByLabelText(label), { target: { value } })
      fill("Row 1, column 1", "\\frac{2}{2}")
      fill("Row 1, column 2", "0")
      fill("Row 2, column 1", "0")
      fill("Row 2, column 2", "1")
      fireEvent.click(screen.getByRole("button", { name: "Check" }))

      expect(await screen.findByText("Correct!")).toBeInTheDocument()
    })
  })

  it("answered mode opens each question solved, with no controls", () => {
    render(<LessonBlockRunner blocks={blocks} lessonId="l1" answered />)
    expect(screen.getByText("Because one.")).toBeInTheDocument()
    expect(screen.getByText("Because two.")).toBeInTheDocument()
    expect(screen.queryByRole("button", { name: "Check" })).toBeNull()
    expect(screen.getAllByRole("radio")[0]).toBeChecked()
  })
})
