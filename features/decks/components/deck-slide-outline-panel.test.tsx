import { fireEvent, render, screen } from "@testing-library/react"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

import { DeckSlideOutlinePanel } from "@/features/decks/components/deck-slide-outline-panel"
import type { RevealSlideModel } from "@/features/decks/slide-timeline"

const ROW_HEIGHT = 155
const ROW_GAP = 8
const ROW_STRIDE = ROW_HEIGHT + ROW_GAP
const VIEWPORT_WIDTH = 212
const VIEWPORT_HEIGHT = 600

function buildSlides(count: number): RevealSlideModel[] {
  return Array.from({ length: count }, (_, i) => ({
    title: `Topic ${i + 1}`,
    html: `<h1>Topic ${i + 1}</h1>`,
    label: `Topic ${i + 1}`,
    importedImage: null,
    poll: null,
    question: null,
    code: null,
    interactiveError: null,
    notes: null,
  }))
}

describe("DeckSlideOutlinePanel", () => {
  let offsetWidthDescriptor: PropertyDescriptor | undefined
  let offsetHeightDescriptor: PropertyDescriptor | undefined
  let clientHeightDescriptor: PropertyDescriptor | undefined
  let scrollHeightDescriptor: PropertyDescriptor | undefined
  let originalScrollTo: typeof Element.prototype.scrollTo | undefined
  let scrollToMock: ReturnType<typeof vi.fn>

  beforeEach(() => {
    offsetWidthDescriptor = Object.getOwnPropertyDescriptor(
      HTMLElement.prototype,
      "offsetWidth"
    )
    offsetHeightDescriptor = Object.getOwnPropertyDescriptor(
      HTMLElement.prototype,
      "offsetHeight"
    )
    clientHeightDescriptor = Object.getOwnPropertyDescriptor(
      HTMLElement.prototype,
      "clientHeight"
    )
    scrollHeightDescriptor = Object.getOwnPropertyDescriptor(
      HTMLElement.prototype,
      "scrollHeight"
    )
    originalScrollTo = Element.prototype.scrollTo
    scrollToMock = vi.fn()
    ;(Element.prototype as unknown as { scrollTo: unknown }).scrollTo =
      scrollToMock

    // jsdom has no layout: feed the virtualizer explicit geometry.
    Object.defineProperty(HTMLElement.prototype, "offsetWidth", {
      configurable: true,
      get(this: HTMLElement) {
        return this.classList.contains("overflow-y-auto") ? VIEWPORT_WIDTH : 0
      },
    })
    Object.defineProperty(HTMLElement.prototype, "offsetHeight", {
      configurable: true,
      get(this: HTMLElement) {
        if (this.classList.contains("overflow-y-auto")) return VIEWPORT_HEIGHT
        if (this.hasAttribute("data-index")) return ROW_HEIGHT
        return 0
      },
    })
    Object.defineProperty(HTMLElement.prototype, "clientHeight", {
      configurable: true,
      get(this: HTMLElement) {
        return this.classList.contains("overflow-y-auto") ? VIEWPORT_HEIGHT : 0
      },
    })
    Object.defineProperty(HTMLElement.prototype, "scrollHeight", {
      configurable: true,
      get(this: HTMLElement) {
        return this.classList.contains("overflow-y-auto") ? 100 * ROW_STRIDE : 0
      },
    })
  })

  afterEach(() => {
    if (offsetWidthDescriptor) {
      Object.defineProperty(
        HTMLElement.prototype,
        "offsetWidth",
        offsetWidthDescriptor
      )
    }
    if (offsetHeightDescriptor) {
      Object.defineProperty(
        HTMLElement.prototype,
        "offsetHeight",
        offsetHeightDescriptor
      )
    }
    if (clientHeightDescriptor) {
      Object.defineProperty(
        HTMLElement.prototype,
        "clientHeight",
        clientHeightDescriptor
      )
    }
    if (scrollHeightDescriptor) {
      Object.defineProperty(
        HTMLElement.prototype,
        "scrollHeight",
        scrollHeightDescriptor
      )
    }
    if (originalScrollTo) {
      Element.prototype.scrollTo = originalScrollTo
    } else {
      delete (Element.prototype as unknown as { scrollTo?: unknown }).scrollTo
    }
  })

  it("mounts real previews only for the visible window on long decks", () => {
    const { container } = render(
      <DeckSlideOutlinePanel
        slides={buildSlides(100)}
        activeIndex={0}
        onSelect={() => {}}
      />
    )

    const rows = container.querySelectorAll("[data-index]")
    const thumbs = container.querySelectorAll("[data-index] .reveal")
    expect(rows.length).toBeGreaterThan(0)
    expect(rows.length).toBeLessThan(20)
    // Every mounted row is a real scaled slide, not a text placeholder.
    expect(thumbs.length).toBe(rows.length)
    expect(
      screen.getByRole("button", { name: "Slide 1: Topic 1" })
    ).toBeInTheDocument()
    expect(
      screen.queryByRole("button", { name: "Slide 100: Topic 100" })
    ).not.toBeInTheDocument()
  })

  it("keeps rendering real previews after scrolling far down", () => {
    const { container } = render(
      <DeckSlideOutlinePanel
        slides={buildSlides(100)}
        activeIndex={0}
        onSelect={() => {}}
      />
    )

    const scrollEl = container.querySelector(".overflow-y-auto") as HTMLElement
    let offset = 40 * ROW_STRIDE
    Object.defineProperty(scrollEl, "scrollTop", {
      configurable: true,
      get: () => offset,
      set: (value: number) => {
        offset = value
      },
    })
    fireEvent.scroll(scrollEl)

    expect(
      screen.getByRole("button", { name: "Slide 41: Topic 41" })
    ).toBeInTheDocument()
    const rows = container.querySelectorAll("[data-index]")
    expect(container.querySelectorAll("[data-index] .reveal").length).toBe(
      rows.length
    )
    expect(
      screen.queryByRole("button", { name: "Slide 1: Topic 1" })
    ).not.toBeInTheDocument()
  })

  it("scrolls the active slide into view when the selection changes", () => {
    const slides = buildSlides(100)
    const { rerender } = render(
      <DeckSlideOutlinePanel
        slides={slides}
        activeIndex={0}
        onSelect={() => {}}
      />
    )

    scrollToMock.mockClear()
    rerender(
      <DeckSlideOutlinePanel
        slides={slides}
        activeIndex={50}
        onSelect={() => {}}
      />
    )

    expect(scrollToMock).toHaveBeenCalled()
    const lastOptions = scrollToMock.mock.calls.at(-1)?.[0] as ScrollToOptions
    expect(lastOptions.top).toBeGreaterThan(0)
  })

  it("selects a slide on click and marks the active row", () => {
    const onSelect = vi.fn()
    render(
      <DeckSlideOutlinePanel
        slides={buildSlides(5)}
        activeIndex={1}
        onSelect={onSelect}
      />
    )

    expect(
      screen.getByRole("button", { name: "Slide 2: Topic 2" })
    ).toHaveAttribute("aria-current", "true")

    fireEvent.click(screen.getByRole("button", { name: "Slide 3: Topic 3" }))
    expect(onSelect).toHaveBeenCalledWith(2)
  })

  it("falls back to the slide number when a slide has no label", () => {
    const [slide] = buildSlides(1)
    render(
      <DeckSlideOutlinePanel
        slides={[{ ...slide!, label: "" }]}
        activeIndex={0}
        onSelect={() => {}}
      />
    )

    expect(
      screen.getByRole("button", { name: "Slide 1: Slide 1" })
    ).toBeInTheDocument()
  })
})
