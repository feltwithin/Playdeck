import { render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { parseChooseBody } from "@/features/math-input/choose"
import {
  ChooseAnswerInput,
  ChooseAnswerView,
} from "@/features/math-input/components/choose-answer-input"

const parsed = parseChooseBody(
  ["| $A$ | $A \\lor A$ |", "| --- | --- |", "| T | [[T {correct} / F]] |", "", "It [[is / isn't {correct}]] false."].join("\n"),
  12
)
if (!parsed.ok) throw new Error(parsed.reason)
const spec = parsed.spec

describe("ChooseAnswerInput", () => {
  it("puts a chip in every blank, inside the table too", () => {
    render(<ChooseAnswerInput spec={spec} onChange={() => {}} />)
    expect(screen.getByLabelText("Blank 1").closest("td")).not.toBeNull()
    expect(screen.getByLabelText("Blank 2")).toBeTruthy()
  })

  it("reports every blank empty at first", () => {
    const onChange = vi.fn()
    render(<ChooseAnswerInput spec={spec} onChange={onChange} />)
    expect(onChange).toHaveBeenLastCalledWith([null, null])
  })
})

describe("ChooseAnswerView", () => {
  it("fills each blank and marks the wrong one", () => {
    const { container } = render(
      <ChooseAnswerView spec={spec} picks={[1, 1]} right={[false, true]} />
    )
    const marks = container.querySelectorAll("[data-choice-slot] > span")
    expect(marks).toHaveLength(2)
    expect(marks[0].className).toContain("line-through")
    expect(marks[1].className).not.toContain("line-through")
  })
})
