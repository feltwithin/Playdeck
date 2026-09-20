import { act, render, screen } from "@testing-library/react"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

import { LazyLessonCard } from "@/features/takeaway/components/lazy-lesson-card"

type ObserverCallback = ConstructorParameters<typeof IntersectionObserver>[0]

const observerInstances: {
  callback: ObserverCallback
  observe: ReturnType<typeof vi.fn>
  disconnect: ReturnType<typeof vi.fn>
}[] = []

class MockIntersectionObserver {
  callback: ObserverCallback
  observe = vi.fn()
  disconnect = vi.fn()
  unobserve = vi.fn()
  root = null
  rootMargin = ""
  thresholds = []

  constructor(callback: ObserverCallback) {
    this.callback = callback
    observerInstances.push(this)
  }
}

function offscreenRect(): DOMRect {
  return {
    top: 5000,
    bottom: 5400,
    left: 0,
    right: 400,
    width: 400,
    height: 400,
    x: 0,
    y: 5000,
    toJSON: () => ({}),
  } as DOMRect
}

beforeEach(() => {
  observerInstances.length = 0
  vi.stubGlobal("IntersectionObserver", MockIntersectionObserver)
  vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockReturnValue(
    offscreenRect()
  )
})

afterEach(() => {
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

describe("LazyLessonCard", () => {
  it("does not render offscreen children until the card intersects", () => {
    render(
      <LazyLessonCard>
        <p>Heavy content</p>
      </LazyLessonCard>
    )

    expect(screen.queryByText("Heavy content")).toBeNull()
    expect(observerInstances).toHaveLength(1)
    expect(observerInstances[0]!.observe).toHaveBeenCalledTimes(1)

    act(() => {
      observerInstances[0]!.callback(
        [{ isIntersecting: true } as IntersectionObserverEntry],
        observerInstances[0] as unknown as IntersectionObserver
      )
    })

    expect(screen.getByText("Heavy content")).toBeInTheDocument()
    expect(observerInstances[0]!.disconnect).toHaveBeenCalled()
  })
})
