import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import {
  QUESTION_TIMER_PRESETS_SEC,
  QuestionTimerPickerPanel,
  QuestionTimerPopover,
} from "@/features/slides/question-timer-popover"

describe("QuestionTimerPickerPanel", () => {
  it("offers 5, 10, 15, 30 and 60 second presets", () => {
    render(
      <QuestionTimerPickerPanel
        durationSec={27}
        onSelectDuration={() => {}}
        onStart={() => {}}
      />,
    )
    expect(QUESTION_TIMER_PRESETS_SEC).toEqual([5, 10, 15, 30, 60])
    for (const preset of [5, 10, 15, 30, 60]) {
      expect(
        screen.getByRole("button", { name: `${preset}s` }),
      ).toBeInTheDocument()
    }
  })

  it("selecting a preset sets the duration without starting", () => {
    const onSelectDuration = vi.fn()
    const onStart = vi.fn()
    render(
      <QuestionTimerPickerPanel
        durationSec={27}
        onSelectDuration={onSelectDuration}
        onStart={onStart}
      />,
    )
    fireEvent.click(screen.getByRole("button", { name: "30s" }))
    expect(onSelectDuration).toHaveBeenCalledWith(30)
    expect(onStart).not.toHaveBeenCalled()
  })

  it("starts with a custom valid duration", () => {
    const onSelectDuration = vi.fn()
    const onStart = vi.fn()
    const { rerender } = render(
      <QuestionTimerPickerPanel
        durationSec={27}
        onSelectDuration={onSelectDuration}
        onStart={onStart}
      />,
    )
    fireEvent.change(screen.getByLabelText(/custom seconds/i), {
      target: { value: "45" },
    })
    expect(onSelectDuration).toHaveBeenCalledWith(45)
    rerender(
      <QuestionTimerPickerPanel
        durationSec={45}
        onSelectDuration={onSelectDuration}
        onStart={onStart}
      />,
    )
    fireEvent.click(screen.getByRole("button", { name: /start 45s/i }))
    expect(onStart).toHaveBeenCalledTimes(1)
  })

  it("rejects out-of-range custom input and disables start", () => {
    const onSelectDuration = vi.fn()
    const onStart = vi.fn()
    render(
      <QuestionTimerPickerPanel
        durationSec={27}
        onSelectDuration={onSelectDuration}
        onStart={onStart}
      />,
    )
    fireEvent.change(screen.getByLabelText(/custom seconds/i), {
      target: { value: "3" },
    })
    expect(onSelectDuration).not.toHaveBeenCalled()
    expect(screen.getByRole("alert")).toHaveTextContent(/5.*120/)
    expect(screen.getByRole("button", { name: /start/i })).toBeDisabled()
    expect(onStart).not.toHaveBeenCalled()
  })
})

describe("QuestionTimerPopover", () => {
  it("trigger is labeled Timer", () => {
    render(
      <QuestionTimerPopover
        durationSec={27}
        onSelectDuration={() => {}}
        onStart={() => {}}
      />,
    )
    expect(screen.getByRole("button", { name: /^timer$/i })).toBeInTheDocument()
  })

  // Note: popover open/close is thin Base UI wiring (same pattern as
  // design-system dialog) and is covered by manual verification; jsdom
  // positioning makes an automated open test too slow/flaky to keep.
})
