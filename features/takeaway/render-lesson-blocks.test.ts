import { beforeEach, describe, expect, it, vi } from "vitest"

vi.mock("@/features/decks/render-slide-markdown", () => ({
  slideMarkdownToSafeHtml: vi.fn((md: string) => `<p>${md}</p>`),
}))

import { slideMarkdownToSafeHtml } from "@/features/decks/render-slide-markdown"
import { renderLessonBlock } from "@/features/takeaway/render-lesson-blocks"

const renderMock = vi.mocked(slideMarkdownToSafeHtml)

beforeEach(() => {
  renderMock.mockClear()
})

describe("renderLessonBlock", () => {
  it("pre-renders content blocks once per markdown field", () => {
    const block = {
      type: "content" as const,
      title: "Intro",
      markdown: "Body text",
    }

    const rendered = renderLessonBlock(block)

    expect(rendered).toEqual({
      type: "content",
      titleHtml: "<p>Intro</p>",
      bodyHtml: "<p>Body text</p>",
    })
    expect(renderMock).toHaveBeenCalledTimes(2)
  })

  it("skips blank fragments without touching the markdown renderer", () => {
    const rendered = renderLessonBlock({
      type: "content" as const,
      markdown: "Only body",
    })

    expect(rendered).toEqual({
      type: "content",
      titleHtml: "",
      bodyHtml: "<p>Only body</p>",
    })
    expect(renderMock).toHaveBeenCalledTimes(1)
  })

  it("pre-renders every MCQ field and preserves the correct index", () => {
    const rendered = renderLessonBlock({
      type: "mcq" as const,
      title: "Check",
      prompt: "What is $2+2$?",
      options: ["3", "4", "5", "6", "7"],
      correctIndex: 1,
      explanation: "Two plus two",
    })

    expect(rendered).toEqual({
      type: "mcq",
      titleHtml: "<p>Check</p>",
      promptHtml: "<p>What is $2+2$?</p>",
      optionHtml: ["<p>3</p>", "<p>4</p>", "<p>5</p>", "<p>6</p>", "<p>7</p>"],
      explanationHtml: "<p>Two plus two</p>",
      answerKey: [1],
      multi: false,
    })
    expect(renderMock).toHaveBeenCalledTimes(8)
  })

  it("pre-renders every reveal step and the answer once", () => {
    const rendered = renderLessonBlock({
      type: "reveal" as const,
      prompt: "Q",
      steps: ["S1", "S2"],
      answer: "A",
    })

    expect(rendered).toEqual({
      type: "reveal",
      titleHtml: "",
      promptHtml: "<p>Q</p>",
      stepHtml: ["<p>S1</p>", "<p>S2</p>"],
      answerHtml: "<p>A</p>",
    })
    expect(renderMock).toHaveBeenCalledTimes(4)
  })
})
