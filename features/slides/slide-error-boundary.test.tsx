"use client"

import { describe, expect, it, vi } from "vitest"
import { render, screen, fireEvent } from "@testing-library/react"

import { SlideErrorBoundary } from "./slide-error-boundary"

function Boom(): never {
  throw new Error("boom")
}

describe("SlideErrorBoundary", () => {
  it("renders children when there is no error", () => {
    render(
      <SlideErrorBoundary>
        <p>hello</p>
      </SlideErrorBoundary>,
    )
    expect(screen.getByText("hello")).toBeInTheDocument()
  })

  it("shows role=alert fallback with retry and recovers", () => {
    vi.spyOn(console, "error").mockImplementation(() => {})
    const onReset = vi.fn()
    const { rerender } = render(
      <SlideErrorBoundary resetKey="a" onReset={onReset}>
        <Boom />
      </SlideErrorBoundary>,
    )
    expect(screen.getByRole("alert")).toBeInTheDocument()
    expect(
      screen.getByRole("button", { name: /try again/i }),
    ).toBeInTheDocument()

    // Manual retry clears the error UI.
    fireEvent.click(screen.getByRole("button", { name: /try again/i }))
    expect(onReset).toHaveBeenCalledTimes(1)

    // After reset, healthy children render again.
    rerender(
      <SlideErrorBoundary resetKey="b">
        <p>recovered</p>
      </SlideErrorBoundary>,
    )
    expect(screen.getByText("recovered")).toBeInTheDocument()
    vi.restoreAllMocks()
  })

  it("auto-resets when resetKey changes", () => {
    vi.spyOn(console, "error").mockImplementation(() => {})
    const { rerender } = render(
      <SlideErrorBoundary resetKey="session-1">
        <Boom />
      </SlideErrorBoundary>,
    )
    expect(screen.getByRole("alert")).toBeInTheDocument()

    rerender(
      <SlideErrorBoundary resetKey="session-2">
        <p>next session</p>
      </SlideErrorBoundary>,
    )
    expect(screen.getByText("next session")).toBeInTheDocument()
    vi.restoreAllMocks()
  })
})
