import { fireEvent, render } from "@testing-library/react"
import { renderToStaticMarkup } from "react-dom/server"
import { describe, expect, it, vi } from "vitest"

import { VennView } from "@/features/math-input/components/venn-answer-input"
import { vennLayout } from "@/features/math-input/venn"

describe("VennView", () => {
  it("draws one clickable region per membership string", () => {
    const html = renderToStaticMarkup(
      <VennView spec={{ sets: ["A", "B", "C"] }} shaded={new Set()} interactive onToggle={() => {}} />
    )
    expect(html.match(/role="checkbox"/g)).toHaveLength(8)
    expect(html).toContain('aria-label="Outside A, B, C"')
    expect(html).toContain('aria-label="In A and B only, not C"')
  })

  it("shades exactly the given regions", () => {
    const html = renderToStaticMarkup(
      <VennView spec={{ sets: ["A", "B"] }} shaded={new Set(["10", "01"])} interactive onToggle={() => {}} />
    )
    expect(html.match(/aria-checked="true"/g)).toHaveLength(2)
    expect(html.match(/aria-checked="false"/g)).toHaveLength(2)
  })

  it("toggles the region under the tap, whatever is drawn on top", () => {
    const spec = { sets: ["A", "B", "C"] }
    const { w, h } = vennLayout(spec)
    const toggled: string[] = []
    const { container } = render(
      <VennView spec={spec} shaded={new Set()} interactive onToggle={(id) => toggled.push(id)} />
    )
    const svg = container.querySelector("svg")!
    // Rendered at half size, so client coordinates are half the viewBox ones.
    vi.spyOn(svg, "getBoundingClientRect").mockReturnValue(
      { left: 0, top: 0, width: w / 2, height: h / 2 } as DOMRect
    )
    const tap = (x: number, y: number) => fireEvent.click(svg, { clientX: x / 2, clientY: y / 2 })
    tap(200, 135) // the middle, inside all three
    tap(110, 90) // A only
    tap(10, 10) // a corner, outside every set
    tap(200, 230) // C only
    expect(toggled).toEqual(["111", "100", "000", "001"])
  })

  it("is a plain image when read-only", () => {
    const html = renderToStaticMarkup(<VennView spec={{ sets: ["A", "B"] }} shaded={new Set(["11"])} />)
    expect(html).not.toContain('role="checkbox"')
    expect(html).toContain('role="img"')
  })
})
