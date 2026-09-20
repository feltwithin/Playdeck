import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import type { RevealSlideModel } from "@/features/decks/slide-timeline"
import {
  GridSlideThumbnail,
  SLIDE_PAPER,
} from "@/features/slides/grid-slide-thumbnail"

const baseSlide: RevealSlideModel = {
  title: "",
  html: "",
  label: "",
  importedImage: null,
  poll: null,
  question: null,
  code: null,
  interactiveError: null,
  notes: null,
}

const markdownSlide: RevealSlideModel = {
  ...baseSlide,
  title: "Hello",
  label: "Hello",
  html: "<h1>Hello</h1><p>Nice</p>",
}

describe("GridSlideThumbnail", () => {
  it("paints cream paper and stacks markdown blocks like live (no flex-row bug)", () => {
    const { container } = render(
      <GridSlideThumbnail slide={markdownSlide} index={0} />
    )

    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Hello")
    expect(screen.getByText("Nice")).toBeInTheDocument()
    expect(container.firstElementChild).toHaveStyle({
      backgroundColor: SLIDE_PAPER,
    })

    const reveal = container.querySelector(".reveal")
    const slides = container.querySelector(".slides")
    const section = container.querySelector("section.present")
    expect(reveal).not.toBeNull()
    expect(slides).not.toBeNull()
    expect(section).not.toBeNull()
    // reveal.css forces `display:block` on section.present, so centering must
    // live on an inner 960x700 stage — never flex classes on the section.
    expect(section?.className).not.toMatch(/flex/)
    const stage = section?.querySelector(":scope > .playdeck-thumb")
    expect(stage).not.toBeNull()
    expect(stage).toHaveStyle({
      width: "960px",
      height: "700px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    })
    // Live wraps HTML in a block div inside the centered stage; thumbs must too.
    const body = stage?.querySelector(":scope > div.w-full")
    expect(body).not.toBeNull()
    expect(body?.querySelector("h1")).toHaveTextContent("Hello")
    expect(container.querySelector(".slide-markdown-prose")).toBeNull()
  })

  it("renders poll/question/code/error as mini live overlays, not cards", () => {
    const pollSlide: RevealSlideModel = {
      ...baseSlide,
      title: "Poll",
      poll: {
        type: "poll",
        pollKey: "poll_test",
        prompt: "Pick one?",
        options: ["A", "B"],
      },
    }
    const { container: pollContainer, unmount: unmountPoll } = render(
      <GridSlideThumbnail slide={pollSlide} index={0} />
    )
    // Overlay uses the single compact centered card (max-w-2xl), not text-sm bordered box.
    expect(pollContainer.querySelector("article.max-w-2xl")).not.toBeNull()
    expect(pollContainer.querySelector("article.max-w-4xl")).toBeNull()
    unmountPoll()

    const questionSlide: RevealSlideModel = {
      ...baseSlide,
      title: "Q",
      question: {
        type: "question",
        questionKey: "q_test",
        prompt: "Choose?",
        options: [
          { text: "Right", isCorrect: true },
          { text: "Wrong", isCorrect: false },
        ],
        correctOptionIndex: 0,
      },
    }
    const { container: qContainer, unmount: unmountQ } = render(
      <GridSlideThumbnail slide={questionSlide} index={0} />
    )
    expect(qContainer.querySelector("article.max-w-2xl")).not.toBeNull()
    unmountQ()

    const codeSlide: RevealSlideModel = {
      ...baseSlide,
      title: "Code",
      code: {
        type: "code",
        rawMarkdown: '```python\nprint("hi")\n```',
        rawCode: 'print("hi")',
        language: "python",
      },
    }
    const { container: codeContainer, unmount: unmountCode } = render(
      <GridSlideThumbnail slide={codeSlide} index={0} />
    )
    expect(codeContainer.querySelector("article.max-w-4xl")).not.toBeNull()
    unmountCode()

    const errorSlide: RevealSlideModel = {
      ...baseSlide,
      title: "Broken",
      interactiveError: { type: "question", message: "Bad slide" },
    }
    const { container: errContainer } = render(
      <GridSlideThumbnail slide={errorSlide} index={0} />
    )
    expect(errContainer.querySelector("article.max-w-lg")).not.toBeNull()
  })

  it("renders remote imports full-bleed like live backgrounds", () => {
    const importedSlide: RevealSlideModel = {
      ...baseSlide,
      title: "Imported",
      importedImage: {
        type: "imported-image",
        src: "https://example.com/s.png",
      },
    }
    const { container } = render(
      <GridSlideThumbnail slide={importedSlide} index={0} />
    )
    const cover = container.querySelector(".bg-cover")
    expect(cover).not.toBeNull()
    expect(cover?.getAttribute("style") ?? "").toContain(
      "https://example.com/s.png"
    )
  })
})
