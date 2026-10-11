import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import { beforeEach, describe, expect, it, vi } from "vitest"

const h = vi.hoisted(() => ({
  map: undefined as unknown,
  serve: vi.fn(),
  submit: vi.fn(),
  replace: vi.fn(),
  /** Placement mutations, keyed by function name. */
  placement: {} as Record<string, ReturnType<typeof vi.fn>>,
}))

vi.mock("convex-helpers/react/cache/hooks", async () => {
  const { getFunctionName } = await import("convex/server")
  return {
    useQuery: (ref: Parameters<typeof getFunctionName>[0], args: unknown) => {
      if (args === "skip") return undefined
      const name = getFunctionName(ref)
      if (name.endsWith(":getCourse")) return h.map
      throw new Error(`Unexpected query ${name}`)
    },
  }
})

vi.mock("convex/react", async () => {
  const { getFunctionName } = await import("convex/server")
  return {
    useMutation: (ref: Parameters<typeof getFunctionName>[0]) => {
      const name = getFunctionName(ref)
      if (name.includes("placement:")) return h.placement[name.split(":")[1]]
      return name.endsWith(":serveNext") ? h.serve : h.submit
    },
  }
})

vi.mock("next/navigation", () => ({
  useRouter: () => ({ replace: h.replace }),
  useSearchParams: () => new URLSearchParams(),
}))

vi.mock("@/features/live/auth-provider", () => ({
  useAuthUser: () => ({ user: { uid: "u1", displayName: "Alex" } }),
}))

import { DojoPracticeScreen, formatNextReview } from "./practice-screen"

const map = {
  placement: { offer: false, active: null as { targetKpId: string | null } | null },
  course: { id: "course1", slug: "statistics", title: "Statistics", passRingTarget: 0.8 },
  totals: { passed: 1, total: 4 },
  next: { kind: "practice", kpId: "kp2", label: "Keep going: Using the complement" },
  servedKpId: null,
  exams: [],
  topics: [
    {
      id: "t1",
      key: "binomial",
      title: "The Binomial Distribution",
      kps: [
        {
          id: "kp1",
          title: "Probability at a point",
          status: "passed",
          pPass: 0.95,
          pendingLesson: false,
          unmetPrerequisites: [],
        },
        {
          id: "kp2",
          title: "Using the complement",
          status: "learning",
          pPass: 0.42,
          pendingLesson: false,
          unmetPrerequisites: [],
        },
      ],
    },
  ],
}

const mcqItem = {
  itemId: "item1",
  kpId: "kp2",
  mode: "practice",
  servedAtMs: 1000,
  format: "mcq",
  prompt: "Given $X \\sim B(5, 0.2)$, what is $P(X \\ge 1)$?",
  options: [
    { markdown: "$0.3277$", mistake: "no-complement", mistakeMessage: "Subtract it from 1." },
    { markdown: "$0.6723$" },
    { markdown: "$0.9997$" },
  ],
  correctIndex: 1,
  explanation: "$1 - 0.8^5 = 0.6723$.",
  solutionSteps: ["Find $P(X=0) = 0.8^5$.", "Subtract from 1."],
  answerHash: "hash1",
}

beforeEach(() => {
  h.map = map
  h.serve.mockReset().mockResolvedValue({ kind: "item", item: mcqItem })
  h.submit.mockReset()
  h.replace.mockReset()
  h.placement = {
    startPlacement: vi.fn().mockResolvedValue(null),
    declinePlacement: vi.fn().mockResolvedValue(null),
    servePlacement: vi.fn(),
    submitPlacement: vi.fn().mockResolvedValue(null),
  }
})

async function showItem() {
  render(<DojoPracticeScreen slug="statistics" />)
  await screen.findByText(/what is/i)
}

describe("DojoPracticeScreen", () => {
  it("shows the course, the focus with its progress, and the item", async () => {
    await showItem()
    expect(screen.getByRole("heading", { name: "Statistics" })).toBeInTheDocument()
    expect(screen.getByText("Using the complement")).toBeInTheDocument()
    expect(screen.getByRole("button", { name: "Change focus" })).toBeInTheDocument()
    expect(screen.getByRole("button", { name: "I don't know" })).toBeInTheDocument()
  })

  it("shows the review chip and hides Skip once the skips are used", async () => {
    h.serve.mockResolvedValue({
      kind: "item",
      item: { ...mcqItem, mode: "review", review: { left: 3, skipsLeft: 0 } },
    })
    await showItem()
    expect(screen.getByText("Review · 3 left")).toBeInTheDocument()
    expect(screen.queryByRole("button", { name: "Skip" })).not.toBeInTheDocument()
    expect(screen.getByRole("button", { name: "I don't know" })).toBeInTheDocument()
  })

  it("grades locally: the result shows before the server call returns", async () => {
    let finish!: (v: unknown) => void
    h.submit.mockReturnValue(new Promise((resolve) => (finish = resolve)))
    await showItem()

    // The shuffle is seeded, so find the tile by its text instead of its position.
    const tile = screen
      .getAllByRole("button", { name: /answer with option/i })
      .find((b) => b.textContent?.includes("0.9997"))!
    fireEvent.click(tile)

    // Instant: the explanation is up, and Continue waits for the server.
    expect(await screen.findByText("Explanation")).toBeInTheDocument()
    expect(screen.getByRole("button", { name: "Continue" })).toBeDisabled()
    expect(h.submit).toHaveBeenCalledWith(
      expect.objectContaining({
        itemId: "item1",
        responseType: "answer",
        response: { kind: "option", index: 2 },
        correct: false,
        answerHash: "hash1",
      })
    )

    finish({ kpId: "kp2", status: "learning", pPass: 0.5, nAttempts: 4, passedNow: false, offer: null })
    await waitFor(() =>
      expect(screen.getByRole("button", { name: "Continue" })).toBeEnabled()
    )
  })

  it("shows the tagged mistake message and the worked solution on a wrong answer", async () => {
    h.submit.mockResolvedValue({ kpId: "kp2", status: "learning", pPass: 0.4, nAttempts: 4, passedNow: false, offer: null })
    await showItem()
    const tile = screen
      .getAllByRole("button", { name: /answer with option/i })
      .find((b) => b.textContent?.includes("0.3277"))!
    fireEvent.click(tile)

    expect(await screen.findByText("Subtract it from 1.")).toBeInTheDocument()
    expect(screen.getByRole("region", { name: "Explanation" })).toBeInTheDocument()
  })

  it("shows the worked solution, not the Explain, after a correct answer too", async () => {
    h.submit.mockResolvedValue({ kpId: "kp2", status: "learning", pPass: 0.6, nAttempts: 4, passedNow: false, offer: null })
    await showItem()
    const tile = screen
      .getAllByRole("button", { name: /answer with option/i })
      .find((b) => b.textContent?.includes("0.6723"))!
    fireEvent.click(tile)

    expect(await screen.findByText(/Subtract from 1\./)).toBeInTheDocument()
    expect(screen.getByRole("region", { name: "Explanation" })).toBeInTheDocument()
    expect(screen.queryByRole("region", { name: "Answer explanation" })).not.toBeInTheDocument()
  })

  it("I don't know records dont_know and walks through the solution", async () => {
    h.submit.mockResolvedValue({ kpId: "kp2", status: "learning", pPass: 0.3, nAttempts: 4, passedNow: false, offer: null })
    await showItem()
    fireEvent.click(screen.getByRole("button", { name: "I don't know" }))

    await waitFor(() =>
      expect(h.submit).toHaveBeenCalledWith(
        expect.objectContaining({ responseType: "dont_know", itemId: "item1" })
      )
    )
    expect(await screen.findByRole("region", { name: "Explanation" })).toBeInTheDocument()
    expect(screen.getAllByRole("region", { name: "Explanation" })).toHaveLength(1)
    expect(screen.queryByRole("button", { name: "Next step" })).not.toBeInTheDocument()
    expect(await screen.findByText(/Subtract from 1\./)).toBeInTheDocument()
  })

  it("keeps the answer and offers a retry when saving fails", async () => {
    h.submit.mockRejectedValueOnce({ data: "Slow down a little." }).mockResolvedValue({
      kpId: "kp2",
      status: "learning",
      pPass: 0.5,
      nAttempts: 4,
      passedNow: false,
      offer: null,
    })
    await showItem()
    const tile = screen
      .getAllByRole("button", { name: /answer with option/i })
      .find((b) => b.textContent?.includes("0.6723"))!
    fireEvent.click(tile)

    expect(await screen.findByText(/Slow down a little/)).toBeInTheDocument()
    fireEvent.click(screen.getByRole("button", { name: "Retry" }))
    await waitFor(() =>
      expect(screen.getByRole("button", { name: "Continue" })).toBeEnabled()
    )
    expect(h.submit).toHaveBeenCalledTimes(2)
  })

  it("Continue serves the next item", async () => {
    h.submit.mockResolvedValue({ kpId: "kp2", status: "learning", pPass: 0.5, nAttempts: 4, passedNow: false, offer: null })
    await showItem()
    const tile = screen
      .getAllByRole("button", { name: /answer with option/i })
      .find((b) => b.textContent?.includes("0.6723"))!
    fireEvent.click(tile)
    await waitFor(() =>
      expect(screen.getByRole("button", { name: "Continue" })).toBeEnabled()
    )
    const callsBefore = h.serve.mock.calls.length
    fireEvent.click(screen.getByRole("button", { name: "Continue" }))
    await waitFor(() => expect(h.serve.mock.calls.length).toBe(callsBefore + 1))
  })

  it("Change focus offers Auto only, with an advanced-settings note", async () => {
    await showItem()
    fireEvent.click(screen.getByRole("button", { name: "Change focus" }))
    expect(await screen.findByText("Auto (recommended)")).toBeInTheDocument()
    expect(screen.getByText("Keep going: Using the complement")).toBeInTheDocument()
    expect(screen.getByText("Advanced Settings Coming Soon")).toBeInTheDocument()
    expect(
      screen.queryByRole("button", { name: /Probability at a point/ })
    ).not.toBeInTheDocument()
  })

  it("shows an honest empty state when everything is caught up", async () => {
    h.serve.mockResolvedValue({ kind: "caught_up" })
    render(<DojoPracticeScreen slug="statistics" />)
    expect(await screen.findByText("You're all caught up")).toBeInTheDocument()
  })

  it("offers placement on a first visit and serves no practice until it's settled", async () => {
    h.map = { ...map, placement: { offer: true, active: null } }
    render(<DojoPracticeScreen slug="statistics" />)
    expect(await screen.findByText("Know some of this already?")).toBeInTheDocument()
    expect(h.serve).not.toHaveBeenCalled()

    fireEvent.click(screen.getByRole("button", { name: "Start from the beginning" }))
    await waitFor(() => expect(h.placement.declinePlacement).toHaveBeenCalled())
    await screen.findByText(/what is/i)
    expect(h.serve).toHaveBeenCalled()
  })

  it("runs a placement: answers are graded locally, then the result", async () => {
    h.map = { ...map, placement: { offer: true, active: null } }
    h.placement.servePlacement
      .mockResolvedValueOnce({
        kind: "item",
        item: mcqItem,
        progress: { answered: 0, max: 12 },
      })
      .mockResolvedValueOnce({ kind: "done", placedCount: 5, testOut: false })
    render(<DojoPracticeScreen slug="statistics" />)
    fireEvent.click(await screen.findByRole("button", { name: "Quick placement" }))

    expect(await screen.findByText(/question 1 of up to 12/)).toBeInTheDocument()
    const tile = screen
      .getAllByRole("button", { name: /answer with option/i })
      .find((b) => b.textContent?.includes("0.6723"))!
    fireEvent.click(tile)
    await waitFor(() =>
      expect(h.placement.submitPlacement).toHaveBeenCalledWith(
        expect.objectContaining({ itemId: "item1", correct: true })
      )
    )
    // Placement measures: no worked solution.
    expect(screen.queryByText("Explanation")).not.toBeInTheDocument()

    await waitFor(() => expect(screen.getByRole("button", { name: "Next" })).toBeEnabled())
    fireEvent.click(screen.getByRole("button", { name: "Next" }))
    expect(await screen.findByText(/skipped 5 skills/)).toBeInTheDocument()
    expect(h.serve).not.toHaveBeenCalled()

    fireEvent.click(screen.getByRole("button", { name: "Continue" }))
    await waitFor(() => expect(h.serve).toHaveBeenCalled())
  })

  it("I know this starts a test-out of the current skill", async () => {
    h.placement.servePlacement.mockResolvedValue({
      kind: "item",
      item: { ...mcqItem, itemId: "hard1" },
      progress: { answered: 0, max: 2 },
    })
    await showItem()
    fireEvent.click(screen.getByRole("button", { name: "I know this" }))
    await waitFor(() =>
      expect(h.placement.startPlacement).toHaveBeenCalledWith({
        courseId: "course1",
        kpId: "kp2",
      })
    )
    expect(await screen.findByText(/question 1 of up to 2/)).toBeInTheDocument()
  })
})

describe("formatNextReview", () => {
  const now = Date.UTC(2026, 9, 10, 9)
  const MIN = 60_000
  it("counts down FSRS's sub-day intervals", () => {
    expect(formatNextReview(now + 30_000, now)).toBe("in 1 min")
    expect(formatNextReview(now + 45 * MIN, now)).toBe("in 45 min")
    expect(formatNextReview(now + 5 * 60 * MIN, now)).toBe("in 5 h")
    expect(formatNextReview(now + (4 * 60 + 10) * MIN, now)).toBe("in 4 h 10 min")
  })
  it("shows a date and time from a day out", () => {
    expect(formatNextReview(now + 3 * 24 * 60 * MIN, now)).not.toMatch(/^in /)
  })
})
