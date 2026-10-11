import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, test, vi } from "vitest"

import type { SubmitOffer } from "@/convex/dojo/student/practice"

import { OfferPanel } from "./offer-panel"

const titles: Record<string, string> = {
  upper: "Probability over an unbounded interval",
  comp: "Using the complement",
}

function renderOffer(offer: Exclude<SubmitOffer, { kind: "probe" }>) {
  const onKeepPracticing = vi.fn()
  const onReviewFirst = vi.fn()
  render(
    <OfferPanel
      offer={offer}
      slug="statistics"
      targetKpId="comp"
      kpTitle={(id) => titles[id] ?? id}
      onKeepPracticing={onKeepPracticing}
      onReviewFirst={onReviewFirst}
    />
  )
  return { onKeepPracticing, onReviewFirst }
}

describe("OfferPanel", () => {
  test("a routed lesson names the missed prerequisite and links to the slice", () => {
    const { onKeepPracticing } = renderOffer({
      kind: "lesson",
      lessonId: "l1" as never,
      lessonKey: "binom-L1",
      kpId: "upper" as never,
      reason: "routed_prereq",
    })
    expect(
      screen.getByText("Learn Probability over an unbounded interval first")
    ).toBeTruthy()
    expect(
      screen.getByText(/Using the complement builds on .*unbounded interval/)
    ).toBeTruthy()
    expect(
      screen.getByRole("link", { name: "Start lesson" }).getAttribute("href")
    ).toBe("/dojo/statistics/lesson/binom-L1?kp=upper")
    fireEvent.click(screen.getByRole("button", { name: "Keep practicing" }))
    expect(onKeepPracticing).toHaveBeenCalled()
  })

  test("review first offers the quick review", () => {
    const { onReviewFirst } = renderOffer({
      kind: "review_first",
      kpId: "upper" as never,
      thenKpId: "comp" as never,
    })
    fireEvent.click(
      screen.getByRole("button", { name: /Quick review of Probability over/ })
    )
    expect(onReviewFirst).toHaveBeenCalled()
  })

  test("didn't help shows the teacher line only for class students", () => {
    const base = { kind: "didnt_help", kpId: "comp" as never } as const
    const { unmount } = (() => {
      renderOffer({ ...base, hasClass: true, alternativeLessonKey: "binom-A1" })
      return { unmount: () => screen.getByText(/Your teacher has been let know/) }
    })()
    unmount()
    expect(screen.getByRole("link", { name: "Try another lesson" })).toBeTruthy()
  })

  test("didn't help without a class has no teacher line", () => {
    renderOffer({ kind: "didnt_help", kpId: "comp" as never, hasClass: false })
    expect(screen.queryByText(/Your teacher/)).toBeNull()
  })
})
