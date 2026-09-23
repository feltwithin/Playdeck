import { fireEvent, render, screen } from "@testing-library/react"
import { beforeEach, describe, expect, it, vi } from "vitest"

vi.mock("@/features/decks/render-slide-markdown", () => ({
  slideMarkdownToSafeHtml: vi.fn((md: string) => `<p>${md}</p>`),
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

    fireEvent.click(screen.getAllByRole("button", { name: "Submit" })[0])
    expect(screen.getByText("Correct.")).toBeInTheDocument()
    expect(renderMock).toHaveBeenCalledTimes(mountCalls)
  })

  it("shows Incorrect plus the explanation for a wrong answer", () => {
    render(<LessonBlockRunner blocks={blocks} lessonId="lesson-1" />)

    fireEvent.click(screen.getAllByRole("radio")[1])
    fireEvent.click(screen.getAllByRole("button", { name: "Submit" })[0])

    expect(screen.getByText("Incorrect.")).toBeInTheDocument()
    expect(screen.getByText(/Because one\./)).toBeInTheDocument()
  })

  it("offers Retry after a wrong answer but not after a correct one", () => {
    render(<LessonBlockRunner blocks={blocks} lessonId="lesson-1" />)

    const radios = screen.getAllByRole("radio")

    fireEvent.click(radios[1])
    fireEvent.click(screen.getAllByRole("button", { name: "Submit" })[0])
    expect(screen.getByRole("button", { name: "Retry" })).toBeInTheDocument()

    fireEvent.click(screen.getAllByRole("radio")[6])
    fireEvent.click(screen.getAllByRole("button", { name: "Submit" })[0])
    expect(screen.getAllByRole("button", { name: "Retry" })).toHaveLength(1)
  })

  it("resets the card so a new answer can be submitted after Retry", () => {
    render(<LessonBlockRunner blocks={blocks} lessonId="lesson-1" />)

    const radios = screen.getAllByRole("radio")

    fireEvent.click(radios[1])
    fireEvent.click(screen.getAllByRole("button", { name: "Submit" })[0])
    expect(screen.getByText("Incorrect.")).toBeInTheDocument()

    fireEvent.click(screen.getByRole("button", { name: "Retry" }))

    expect(screen.queryByText("Incorrect.")).toBeNull()
    expect(radios[1]).not.toBeChecked()
    expect(radios[1]).toBeEnabled()

    fireEvent.click(radios[0])
    fireEvent.click(screen.getAllByRole("button", { name: "Submit" })[0])
    expect(screen.getByText("Correct.")).toBeInTheDocument()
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
})
