import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ReadinessGauge, readinessLabel } from "./readiness-gauge"

describe("ReadinessGauge", () => {
  it("shows ??? and Unsure without evidence", () => {
    render(<ReadinessGauge value={null} />)
    expect(screen.getByText("???")).toBeTruthy()
    expect(screen.getByRole("meter").getAttribute("aria-valuetext")).toBe("Unsure")
  })

  it("shows the percentage", () => {
    render(<ReadinessGauge value={0.724} />)
    expect(screen.getByText("72%")).toBeTruthy()
    expect(screen.getByRole("meter").getAttribute("aria-valuenow")).toBe("72")
  })

  it("drops the caption when compact", () => {
    render(<ReadinessGauge value={0.2} compact />)
    expect(screen.queryByText("NEEDS WORK")).toBeNull()
  })

  it("labels the bands", () => {
    expect(readinessLabel(0.9)).toBe("On track")
    expect(readinessLabel(0.6)).toBe("Getting there")
    expect(readinessLabel(0.2)).toBe("Needs work")
  })
})
