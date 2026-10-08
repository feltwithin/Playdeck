import { fireEvent, render, screen, within } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

vi.mock("@/features/decks/render-slide-markdown", () => ({
  slideMarkdownToSafeHtml: vi.fn((md: string) => `<p>${md}</p>`),
}))

import { TakeawayLesson } from "@/features/takeaway/components/takeaway-lesson"
import type { LessonBlock } from "@/features/takeaway/parse-lesson-blocks"

const blocks: LessonBlock[] = [
  { type: "content", title: "Adding *vectors*", markdown: "Tip to tail." },
  {
    type: "mcq",
    prompt: "What is $2 + 2$?",
    options: ["3", "4", "5", "6", "7"],
    correctIndex: 1,
    explanation: "Count up.",
  },
]

function renderLesson() {
  return render(
    <TakeawayLesson
      blocks={blocks}
      lessonId="lesson-1"
      title="Vectors"
      backHref="/join/takeaway/class-1"
      backLabel="Math 101"
    />
  )
}

describe("TakeawayLesson", () => {
  it("lists every section in the outline with plain-text labels", () => {
    renderLesson()
    const outline = screen.getAllByRole("navigation", { name: "Sections" })[0]
    expect(within(outline).getByText("Adding vectors")).toBeInTheDocument()
    expect(within(outline).getByText("Question 1")).toBeInTheDocument()
    expect(
      within(outline).getByRole("link", {
        name: /Question 1, Not answered yet/,
      })
    ).toBeInTheDocument()
  })

  it("marks a question done in the outline and progress bar once answered", () => {
    renderLesson()
    expect(screen.getByRole("progressbar")).toHaveAttribute(
      "aria-valuenow",
      "0"
    )

    fireEvent.click(screen.getAllByRole("radio")[1])
    fireEvent.click(screen.getByRole("button", { name: "Check" }))

    const outline = screen.getAllByRole("navigation", { name: "Sections" })[0]
    expect(
      within(outline).getByRole("link", {
        name: /Question 1, Answered correctly/,
      })
    ).toBeInTheDocument()
    expect(screen.getByRole("progressbar")).toHaveAttribute(
      "aria-valuenow",
      "1"
    )
    expect(screen.getByText("Lesson complete")).toBeInTheDocument()
    expect(
      screen.getByText(/You got 1 of 1 question right on the first try/)
    ).toBeInTheDocument()
  })
})
