import { describe, expect, it } from "vitest"

import {
  SLIDE_MATH_FIT_SLACK_PX,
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
  it("shrinks overflowing display math above the floor and marks fitted", () => {
    const root = document.createElement("div")
    root.innerHTML =
      '<div class="slide-math-display"><span class="katex-display"><span class="katex">x</span></span></div>'
    document.body.appendChild(root)
    try {
      const display = root.querySelector<HTMLElement>(".slide-math-display")!
      const inner = root.querySelector<HTMLElement>(".katex")!
      // 500 into 400 with 2px slack → (400-2)/500 = 0.796
      mockLayout(display, 400, 500)
      mockLayout(inner, 400, 500)
      fitSlideMathInRoot(root)
      const expected =
        (400 - SLIDE_MATH_FIT_SLACK_PX) / 500
      expect(display.style.fontSize).toBe(`${expected}em`)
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

  it("floors extreme overflow at min scale and marks scroll fallback", () => {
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
      expect(display.dataset.mathFitted).toBe("scroll")
    } finally {
      root.remove()
    }
  })

  it("ignores a transformed getBoundingClientRect and uses layout scrollWidth", () => {
    const root = document.createElement("div")
    root.innerHTML =
      '<div class="slide-math-display"><span class="katex-display"><span class="katex">x</span></span></div>'
    document.body.appendChild(root)
    try {
      const display = root.querySelector<HTMLElement>(".slide-math-display")!
      const inner = root.querySelector<HTMLElement>(".katex")!
      mockLayout(display, 400, 500)
      mockLayout(inner, 400, 500)
      // Visual width under Reveal/thumb scale(0.5) — must not drive fit.
      display.getBoundingClientRect = () =>
        ({ width: 250 }) as unknown as DOMRect
      inner.getBoundingClientRect = () =>
        ({ width: 250 }) as unknown as DOMRect
      fitSlideMathInRoot(root)
      const expected = (400 - SLIDE_MATH_FIT_SLACK_PX) / 500
      expect(display.style.fontSize).toBe(`${expected}em`)
    } finally {
      root.remove()
    }
  })

  it("does not rewrite fontSize when already fitted at the same scale", () => {
    const root = document.createElement("div")
    root.innerHTML =
      '<div class="slide-math-display"><span class="katex-display"><span class="katex">x</span></span></div>'
    document.body.appendChild(root)
    try {
      const display = root.querySelector<HTMLElement>(".slide-math-display")!
      const inner = root.querySelector<HTMLElement>(".katex")!
      const scale = (400 - SLIDE_MATH_FIT_SLACK_PX) / 500
      // Already fitted: measured scrollWidth is scaled; natural = 500.
      mockLayout(display, 400, 500 * scale)
      mockLayout(inner, 400, 500 * scale)
      display.style.fontSize = `${scale}em`
      display.dataset.mathFitted = "true"
      const before = display.style.fontSize
      fitSlideMathInRoot(root)
      expect(display.style.fontSize).toBe(before)
      expect(display.dataset.mathFitted).toBe("true")
    } finally {
      root.remove()
    }
  })

  it("shrinks a hair below available/needed so slack absorbs ink overhang", () => {
    const root = document.createElement("div")
    root.innerHTML =
      '<div class="slide-math-display"><span class="katex-display"><span class="katex">x</span></span></div>'
    document.body.appendChild(root)
    try {
      const display = root.querySelector<HTMLElement>(".slide-math-display")!
      const inner = root.querySelector<HTMLElement>(".katex")!
      mockLayout(display, 400, 500)
      mockLayout(inner, 400, 500)
      fitSlideMathInRoot(root)
      const applied = Number.parseFloat(display.style.fontSize)
      expect(applied).toBeLessThan(400 / 500)
      expect(applied * 500).toBeLessThanOrEqual(400 - SLIDE_MATH_FIT_SLACK_PX + 1e-9)
    } finally {
      root.remove()
    }
  })
})
