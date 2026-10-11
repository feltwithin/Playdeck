import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ReadinessGauge, readinessLabel } from "./readiness-gauge"

describe("ReadinessGauge", () => {
  it("shows ??? and Unsure without evidence", () => {
    render(<ReadinessGauge value={null} />)
    expect(screen.getByText("???")).toBeTruthy()
    expect(screen.getByRole("meter").getAttribute("aria-valuetext")).toBe("Not sure yet")
  })

  it("shows the percentage", () => {
    render(<ReadinessGauge value={0.724} />)
    expect(screen.getByText("72%")).toBeTruthy()
    expect(screen.getByRole("meter").getAttribute("aria-valuenow")).toBe("72")
  })

  it("shows a hover tooltip instead of a caption when compact", () => {
    const { container } = render(<ReadinessGauge value={0.2} compact />)
    expect(screen.getByText("Warming up").className).toContain("opacity-0")
    expect(screen.queryByText("WARMING UP")).toBeNull()
    expect(container.querySelector("svg")).toBeTruthy()
  })

  it("folds exam prep into the caption", () => {
    render(<ReadinessGauge value={0.2} prep={{ done: 0, total: 8 }} />)
    expect(screen.getByText("WARMING UP")).toBeTruthy()
    expect(screen.getByRole("meter").getAttribute("aria-valuetext")).toBe(
      "20% ready, 0 of 8 prep problems solved",
    )
  })

  /** jsdom has no layout: fake a 120px-wide svg so client px equal viewBox units. */
  function hoverAt(container: HTMLElement, x: number, y: number) {
    const svg = container.querySelector("svg")!
    svg.getBoundingClientRect = () => ({ left: 0, top: 0, width: 120, height: 104 }) as DOMRect
    movePointer(svg, x, y)
    return svg
  }
  /** jsdom has no PointerEvent, so send a mouse event under the pointer name. */
  function movePointer(svg: Element, x: number, y: number) {
    fireEvent(svg, new MouseEvent("pointermove", { bubbles: true, clientX: x, clientY: y }))
  }

  it("shows prep when the pointer is anywhere outside the dial, readiness inside", () => {
    const { container } = render(<ReadinessGauge value={0.2} prep={{ done: 3, total: 8 }} />)
    const svg = hoverAt(container, 2, 2)
    expect(screen.getByText("PREP 3/8")).toBeTruthy()
    movePointer(svg, 60, 40)
    expect(screen.getByText("WARMING UP")).toBeTruthy()
    movePointer(svg, 2, 2)
    expect(screen.getByText("PREP 3/8")).toBeTruthy()
    fireEvent.pointerLeave(svg)
    expect(screen.getByText("WARMING UP")).toBeTruthy()
  })

  it("says prep is done when every problem is solved", () => {
    const { container } = render(<ReadinessGauge value={0.9} prep={{ done: 8, total: 8 }} />)
    hoverAt(container, 2, 2)
    expect(screen.getByText("PREP DONE")).toBeTruthy()
  })

  it("labels the bands", () => {
    expect(readinessLabel(0.9)).toBe("Looking good")
    expect(readinessLabel(0.6)).toBe("Getting there")
    expect(readinessLabel(0.2)).toBe("Warming up")
  })
})
