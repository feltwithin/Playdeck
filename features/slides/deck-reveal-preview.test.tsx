import { fireEvent, render, waitFor } from "@testing-library/react"
import { describe, expect, it, vi, beforeEach } from "vitest"

import type { RevealSlideModel } from "@/features/decks/slide-timeline"
import { DeckRevealPreview } from "@/features/slides/deck-reveal-preview"

const revealMock = {
  initialize: vi.fn(() => Promise.resolve()),
  slide: vi.fn(),
  getIndices: vi.fn(() => ({ h: 0 })),
  sync: vi.fn(),
  layout: vi.fn(),
  prev: vi.fn(),
  next: vi.fn(),
  destroy: vi.fn(),
}

vi.mock("@/features/slides/use-reveal-auto-layout", () => ({
  useRevealAutoLayout: vi.fn(),
}))

vi.mock("@/features/slides/imported-slide-frame", () => ({
  ImportedSlideFrame: () => <div data-testid="imported-slide-frame" />,
  useImportedSlidePrefetch: vi.fn(),
}))

vi.mock("reveal.js", () => ({
  default: vi.fn(() => revealMock),
}))

describe("DeckRevealPreview", () => {
  beforeEach(() => {
    revealMock.initialize.mockClear()
    revealMock.slide.mockClear()
    revealMock.getIndices.mockClear()
    revealMock.sync.mockClear()
    revealMock.layout.mockClear()
    revealMock.prev.mockClear()
    revealMock.next.mockClear()
    revealMock.destroy.mockClear()
  })

  it("initializes reveal for slides with Playdeck-owned code block markup", async () => {
    render(
      <DeckRevealPreview
        slides={[
          {
            title: "Code",
            html: '<div class="slide-codeblock" data-language="ts"><div class="slide-codeblock-header"><span class="slide-codeblock-language">ts</span></div><pre class="slide-codeblock-pre"><code class="slide-codeblock-code language-ts">const a = 1</code></pre></div>',
            label: "Code",
            importedImage: null,
            poll: null,
            question: null,
            code: null,
            interactiveError: null,
            notes: null,
          },
        ]}
        slidesContentKey="code-slide"
      />
    )

    await waitFor(() => {
      expect(revealMock.initialize).toHaveBeenCalledTimes(1)
      expect(revealMock.layout).toHaveBeenCalled()
    })
  })

  const textSlide = (title: string): RevealSlideModel => ({
    title,
    html: `<h1>${title}</h1>`,
    label: title,
    importedImage: null,
    poll: null,
    question: null,
    code: null,
    interactiveError: null,
    notes: null,
  })

  it("starts on the controlled outline index instead of slide 0", async () => {
    render(
      <DeckRevealPreview
        slides={[textSlide("A"), textSlide("B"), textSlide("C")]}
        slidesContentKey="controlled-start"
        activeSlideIndex={2}
      />
    )

    await waitFor(() => {
      expect(revealMock.slide).toHaveBeenCalledWith(2, 0)
    })
  })

  it("follows external index changes and reports in-deck navigation", async () => {
    const onActiveSlideChange = vi.fn()
    const { container, rerender } = render(
      <DeckRevealPreview
        slides={[textSlide("A"), textSlide("B"), textSlide("C")]}
        slidesContentKey="controlled-follow"
        activeSlideIndex={0}
        onActiveSlideChange={onActiveSlideChange}
      />
    )

    await waitFor(() => {
      expect(revealMock.initialize).toHaveBeenCalledTimes(1)
    })

    // Outline click while in preview navigates the deck.
    rerender(
      <DeckRevealPreview
        slides={[textSlide("A"), textSlide("B"), textSlide("C")]}
        slidesContentKey="controlled-follow"
        activeSlideIndex={1}
        onActiveSlideChange={onActiveSlideChange}
      />
    )

    await waitFor(() => {
      expect(revealMock.slide).toHaveBeenCalledWith(1, 0)
    })

    // Arrow navigation inside the deck reports back to the outline.
    revealMock.getIndices.mockReturnValue({ h: 2 })
    const revealEl = container.querySelector(".reveal")
    expect(revealEl).not.toBeNull()
    if (revealEl) fireEvent(revealEl, new Event("slidechanged"))

    await waitFor(() => {
      expect(onActiveSlideChange).toHaveBeenCalledWith(2)
    })
  })
})
