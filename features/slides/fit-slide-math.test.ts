import { describe, expect, it } from "vitest"

import {
  computeMathFitScale,
  fitSlideMathInRoot,
} from "@/features/slides/fit-slide-math"

function mockLayout(el: HTMLElement, client: number, scroll: number): void {
  Object.defineProperty(el, "clientWidth", {
    configurable: true,
    get: () => client,
  })
  Object.defineProperty(el, "scrollWidth", {
    configurable: true,
    get: () => scroll,
  })
  el.getBoundingClientRect = () =>
    ({ width: scroll }) as unknown as DOMRect
}

describe("computeMathFitScale", () => {
  it("returns 1 when content fits", () => {
    expect(computeMathFitScale(200, 400)).toBe(1)
  })

  it("shrinks proportionally when content overflows", () => {
    expect(computeMathFitScale(800, 400)).toBeCloseTo(0.5)
  })

  it("never scales up", () => {
    expect(computeMathFitScale(100, 800)).toBe(1)
  })

  it("clamps to the minimum scale so scroll remains as fallback", () => {
    expect(computeMathFitScale(2000, 400, 0.5)).toBe(0.5)
  })

  it("returns 1 for zero or invalid widths", () => {
    expect(computeMathFitScale(500, 0)).toBe(1)
    expect(computeMathFitScale(0, 400)).toBe(1)
  })
})

describe("fitSlideMathInRoot", () => {
  it("shrinks an overflowing display block so it fits", () => {
    const root = document.createElement("div")
    root.innerHTML =
      '<div class="slide-math-display"><span class="katex-display"><span class="katex">x</span></span></div>'
    document.body.appendChild(root)
    try {
      const display = root.querySelector<HTMLElement>(".slide-math-display")!
      const inner = root.querySelector<HTMLElement>(".katex")!
      mockLayout(display, 400, 800)
      mockLayout(inner, 400, 800)
      fitSlideMathInRoot(root)
      expect(display.style.fontSize).toBe("0.5em")
      expect(display.dataset.mathFitted).toBe("true")
    } finally {
      root.remove()
    }
  })

  it("leaves fitting math untouched", () => {
    const root = document.createElement("div")
    root.innerHTML =
      '<div class="slide-math-display"><span class="katex-display"><span class="katex">x</span></span></div>'
    document.body.appendChild(root)
    try {
      const display = root.querySelector<HTMLElement>(".slide-math-display")!
      const inner = root.querySelector<HTMLElement>(".katex")!
      mockLayout(display, 400, 200)
      mockLayout(inner, 400, 200)
      fitSlideMathInRoot(root)
      expect(display.style.fontSize).toBe("")
      expect(display.dataset.mathFitted).toBe("false")
    } finally {
      root.remove()
    }
  })

  it("floors extreme overflow at the minimum scale", () => {
    const root = document.createElement("div")
    root.innerHTML =
      '<div class="slide-math-display"><span class="katex-display"><span class="katex">x</span></span></div>'
    document.body.appendChild(root)
    try {
      const display = root.querySelector<HTMLElement>(".slide-math-display")!
      const inner = root.querySelector<HTMLElement>(".katex")!
      mockLayout(display, 400, 2000)
      mockLayout(inner, 400, 2000)
      fitSlideMathInRoot(root, 0.5)
      expect(display.style.fontSize).toBe("0.5em")
    } finally {
      root.remove()
    }
  })
})
