import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { KmapAnswerInput } from "@/features/math-input/components/kmap-answer-input"
import { TruthTableAnswerInput } from "@/features/math-input/components/truth-table-answer-input"

const cell = (m: number) => screen.getByLabelText(new RegExp(`^m${m}:`))

describe("KmapAnswerInput", () => {
  it("fills cells 0 → 1 → X → 0", () => {
    const onChange = vi.fn()
    render(<KmapAnswerInput spec={{ mode: "kmap", vars: ["A", "B", "C", "D"], dontcare: true }} onChange={onChange} />)
    expect(onChange).toHaveBeenLastCalledWith(null)
    fireEvent.click(cell(2))
    expect(onChange).toHaveBeenLastCalledWith("logic:0010000000000000")
    fireEvent.click(cell(2))
    expect(onChange).toHaveBeenLastCalledWith("logic:00x0000000000000")
    fireEvent.click(cell(2))
    expect(onChange).toHaveBeenLastCalledWith("logic:0000000000000000")
  })

  it("builds loops and shows each loop's term", () => {
    const onChange = vi.fn()
    render(
      <KmapAnswerInput
        spec={{ mode: "group", vars: ["A", "B", "C", "D"], minimal: "sop" }}
        given="0010000010100001"
        onChange={onChange}
      />
    )
    fireEvent.click(cell(0))
    fireEvent.click(cell(10))
    expect(screen.getByText("Loop 1: not a rectangle yet")).toBeTruthy()
    fireEvent.click(cell(2))
    fireEvent.click(cell(8))
    expect(screen.queryByText("Loop 1: not a rectangle yet")).toBeNull()
    fireEvent.click(screen.getByText("New loop"))
    fireEvent.click(cell(15))
    expect(onChange).toHaveBeenLastCalledWith("logic:loops:0,2,8,10;15")
  })
})

describe("TruthTableAnswerInput", () => {
  it("reports one column per output after the first tap", () => {
    const onChange = vi.fn()
    render(<TruthTableAnswerInput spec={{ mode: "table", vars: ["x", "y"], outputs: ["S", "C"] }} onChange={onChange} />)
    expect(onChange).toHaveBeenLastCalledWith([null, null])
    fireEvent.click(screen.getByLabelText("C in row 3: 0"))
    expect(onChange).toHaveBeenLastCalledWith(["logic:0000", "logic:0001"])
  })
})
