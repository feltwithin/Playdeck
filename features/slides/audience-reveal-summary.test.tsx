import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import {
  AudienceRevealSummary,
  formatRevealPercent,
} from "@/features/slides/audience-reveal-summary"

describe("formatRevealPercent", () => {
  it("trims a trailing .0 and guards non-positive values", () => {
    expect(formatRevealPercent(0)).toBe("0%")
    expect(formatRevealPercent(-3)).toBe("0%")
    expect(formatRevealPercent(50)).toBe("50%")
    expect(formatRevealPercent(100)).toBe("100%")
    expect(formatRevealPercent((2 / 6) * 100)).toBe("33.3%")
  })
})

describe("AudienceRevealSummary", () => {
  it("shows correct % from aggregates only (no raw submissions)", () => {
    const { container } = render(
      <AudienceRevealSummary
        counts={[3, 1, 2, 0]}
        answeredCount={6}
        correctOptionIndex={0}
        myAnswer={2}
        teamName="Red Team"
      />,
    )
    expect(container.querySelector("[data-reveal-summary]")).not.toBeNull()
    // Trimmed ".0": "50%", not "50.0%".
    expect(screen.getByText(/50% correct/)).toBeInTheDocument()
    expect(screen.getByText(/\(3\/6\)/)).toBeInTheDocument()
    expect(screen.queryByText(/50\.0%/)).not.toBeInTheDocument()
    expect(screen.getByText(/Your pick: 33\.3%/)).toBeInTheDocument()
    expect(screen.getByText("Red Team")).toBeInTheDocument()
  })

  it("hides the correct % when correctOptionIndex is null", () => {
    render(
      <AudienceRevealSummary
        counts={[3, 1, 2, 0]}
        answeredCount={6}
        correctOptionIndex={null}
        myAnswer={1}
        teamName={null}
      />,
    )
    expect(screen.queryByText(/correct/)).not.toBeInTheDocument()
    expect(screen.getByText(/Your pick:/)).toBeInTheDocument()
  })

  it("shows a didn't-answer fallback when myAnswer is null", () => {
    render(
      <AudienceRevealSummary
        counts={[0, 0]}
        answeredCount={0}
        correctOptionIndex={0}
        myAnswer={null}
        teamName={null}
      />,
    )
    expect(screen.getByText("You didn't answer")).toBeInTheDocument()
  })
})
