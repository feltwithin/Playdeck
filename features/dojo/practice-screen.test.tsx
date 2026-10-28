import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import { beforeEach, describe, expect, it, vi } from "vitest"

const h = vi.hoisted(() => {
  type Current = { item: { servedAtMs: number }; answered: unknown } | null
  /** The served row, as `getCurrent` returns it; the mutations below write it, like the server. */
  const store = {
    current: null as Current,
    listeners: new Set<() => void>(),
    set(next: Current) {
      store.current = next
      for (const l of store.listeners) l()
    },
  }
  return {
    map: undefined as unknown,
    /** `getDaily`; undefined (loading) unless a test sets it. */
    daily: undefined as unknown,
    store,
    serve: vi.fn(),
    advance: vi.fn(),
    submit: vi.fn(),
    setFocus: vi.fn(),
    setLearnFirst: vi.fn(),
    replace: vi.fn(),
  }
})

vi.mock("convex-helpers/react/cache/hooks", async () => {
  const { getFunctionName } = await import("convex/server")
  const { useSyncExternalStore } = await import("react")
  const subscribe = (l: () => void) => {
    h.store.listeners.add(l)
    return () => h.store.listeners.delete(l)
  }
  return {
    useQuery: (ref: Parameters<typeof getFunctionName>[0], args: unknown) => {
      const current = useSyncExternalStore(subscribe, () => h.store.current)
      if (args === "skip") return undefined
      const name = getFunctionName(ref)
      if (name.endsWith(":getCourse")) return h.map
      if (name.endsWith(":courseIdForSlug")) return null
      if (name.endsWith(":getCurrent")) return current
      if (name.endsWith(":getDaily")) return h.daily
      // Warmed by the Learn First card; the screen never reads it.
      if (name.endsWith(":getLessonSlice")) return undefined
      throw new Error(`Unexpected query ${name}`)
    },
  }
})

vi.mock("convex/react", async () => {
  const { getFunctionName } = await import("convex/server")
  type Served = { kind: string; item?: { servedAtMs: number } }
  const serveNext = async (args: unknown) => {
    const r: Served = await h.serve(args)
    if (r.kind === "item") h.store.set({ item: r.item!, answered: null })
    return r
  }
  const advance = async (args: unknown) => {
    const r: Served | null = await h.advance(args)
    if (r) h.store.set(r.kind === "item" ? { item: r.item!, answered: null } : null)
    return r
  }
  const submitAttempt = async (args: {
    responseType: string
    response?: unknown
    correct?: boolean
  }) => {
    const result = await h.submit(args)
    const { responseType, response, correct } = args
    h.store.set({ ...h.store.current!, answered: { responseType, response, correct, result } })
    return result
  }
  // Like the server: a new focus drops the unanswered item.
  const setFocus = async (args: unknown) => {
    await h.setFocus(args)
    if (h.store.current && !h.store.current.answered) h.store.set(null)
    return null
  }
  // `useStableQuery` uses the uncached hook: same fake as the cached one.
  const { useQuery } = await import("convex-helpers/react/cache/hooks")
  return {
    useQuery,
    useMutation: (ref: Parameters<typeof getFunctionName>[0]) => {
      const name = getFunctionName(ref)
      if (name.endsWith(":serveNext")) return serveNext
      if (name.endsWith(":advance")) return advance
      if (name.endsWith(":setFocus")) return setFocus
      if (name.endsWith(":setLearnFirst")) return h.setLearnFirst
      return submitAttempt
    },
  }
})

vi.mock("next/navigation", () => ({
  useRouter: () => ({ replace: h.replace, push: h.replace }),
  useSearchParams: () => new URLSearchParams(),
}))

vi.mock("@/features/live/auth-provider", () => ({
  useAuthUser: () => ({ user: { uid: "u1", displayName: "Alex" } }),
}))

import { DojoPracticeScreen, formatNextReview } from "./practice-screen"

const map = {
  course: { id: "course1", slug: "statistics", title: "Statistics", passRingTarget: 0.8 },
  totals: { passed: 1, total: 4 },
  next: { kind: "practice", kpId: "kp2", label: "Keep going: Using the complement" },
  reviews: { due: 0 },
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
  difficulty: 3,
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
  h.daily = undefined
  h.store.current = null
  h.store.listeners.clear()
  h.serve.mockReset().mockResolvedValue({ kind: "item", item: mcqItem })
  h.advance
    .mockReset()
    .mockResolvedValue({ kind: "item", item: { ...mcqItem, itemId: "item2", servedAtMs: 2000 } })
  h.submit.mockReset()
  h.setFocus.mockReset().mockResolvedValue(null)
  h.setLearnFirst.mockReset().mockResolvedValue(null)
  h.replace.mockReset()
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

  it("shows the XP earned, and says so when it meets today's goal", async () => {
    // 9 of 10 before the answer; the +2 takes it over.
    h.daily = { xp: 9, goalXp: 10, goalLocked: true, courseXp: {}, reviews: 0, passes: 0, day: "2026-10-12" }
    h.submit.mockResolvedValue({
      kpId: "kp2",
      status: "learning",
      pPass: 0.5,
      nAttempts: 4,
      passedNow: false,
      offer: null,
      xp: 2,
    })
    await showItem()
    const tile = screen
      .getAllByRole("button", { name: /answer with option/i })
      .find((b) => b.textContent?.includes("0.9997"))!
    fireEvent.click(tile)

    expect(await screen.findByText("+2 XP")).toBeInTheDocument()
    expect(screen.getByText("Daily goal met!")).toBeInTheDocument()
    expect(screen.getByText(/Daily goal met/)).toBeInTheDocument()
    expect(h.submit).toHaveBeenCalledWith(
      expect.objectContaining({ day: expect.stringMatching(/^\d{4}-\d{2}-\d{2}$/) })
    )
  })

  it("shows the XP pill before the server replies, then takes the server's number", async () => {
    let finish!: (v: unknown) => void
    h.submit.mockReturnValue(new Promise((resolve) => (finish = resolve)))
    h.daily = { xp: 3, goalXp: 10, goalLocked: true, courseXp: {}, reviews: 0, passes: 0, day: "2026-10-12" }
    // Any correct answer predicts 1, however fast or hard.
    h.serve.mockResolvedValue({ kind: "item", item: { ...mcqItem, difficulty: 5 } })
    await showItem()
    const tile = screen
      .getAllByRole("button", { name: /answer with option/i })
      .find((b) => b.textContent?.includes("0.6723"))!
    fireEvent.click(tile)

    expect(await screen.findByText("+1 XP")).toBeInTheDocument()

    // The server adds the pass bonus; the pill takes it without restarting.
    finish({
      kpId: "kp2",
      status: "passed",
      pPass: 0.9,
      nAttempts: 5,
      passedNow: true,
      offer: null,
      xp: 6,
    })
    expect(await screen.findByText("+6 XP")).toBeInTheDocument()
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

  it("Continue moves past the answered item, and only Continue does", async () => {
    h.submit.mockResolvedValue({ kpId: "kp2", status: "learning", pPass: 0.5, nAttempts: 4, passedNow: false, offer: null })
    await showItem()
    const tile = screen
      .getAllByRole("button", { name: /answer with option/i })
      .find((b) => b.textContent?.includes("0.6723"))!
    fireEvent.click(tile)
    await waitFor(() =>
      expect(screen.getByRole("button", { name: "Continue" })).toBeEnabled()
    )
    expect(h.serve).toHaveBeenCalledTimes(1)

    // A query reload (a reconnect, a fresh subscription) leaves the solution up.
    h.store.set({ ...h.store.current! })
    expect(await screen.findByText(/Subtract from 1\./)).toBeInTheDocument()
    expect(h.serve).toHaveBeenCalledTimes(1)
    expect(h.advance).not.toHaveBeenCalled()

    fireEvent.click(screen.getByRole("button", { name: "Continue" }))
    await waitFor(() =>
      expect(h.advance).toHaveBeenCalledWith({
        courseId: "course1",
        servedAtMs: 1000,
        kpId: undefined,
      })
    )
    expect(await screen.findByRole("button", { name: "I don't know" })).toBeInTheDocument()
    expect(h.serve).toHaveBeenCalledTimes(1)
  })

  it("a reload while reading the solution shows the same answered item", async () => {
    h.store.current = {
      item: mcqItem,
      answered: {
        responseType: "answer",
        response: { kind: "option", index: 0 },
        correct: false,
        result: { attemptId: "a1", kpId: "kp2", status: "learning", pPass: 0.4, nAttempts: 4, passedNow: false, offer: null },
      },
    }
    render(<DojoPracticeScreen slug="statistics" />)
    expect(await screen.findByText("Subtract it from 1.")).toBeInTheDocument()
    expect(screen.getByRole("region", { name: "Explanation" })).toBeInTheDocument()
    expect(screen.getByRole("button", { name: "Continue" })).toBeEnabled()
    expect(h.serve).not.toHaveBeenCalled()
    expect(h.submit).not.toHaveBeenCalled()
  })

  it("Change focus offers Auto only, and the Learn First switch", async () => {
    h.map = { ...map, learnFirst: true }
    await showItem()
    fireEvent.click(screen.getByRole("button", { name: "Change focus" }))
    expect(await screen.findByText("Auto (recommended)")).toBeInTheDocument()
    expect(screen.getByText("Keep going: Using the complement")).toBeInTheDocument()
    expect(
      screen.queryByRole("button", { name: /Probability at a point/ })
    ).not.toBeInTheDocument()

    const lessonFirst = screen.getByRole("switch", { name: /Lesson before questions/ })
    expect(lessonFirst).toHaveAttribute("aria-checked", "true")
    fireEvent.click(lessonFirst)
    expect(h.setLearnFirst).toHaveBeenCalledWith(
      expect.objectContaining({ on: false })
    )
  })

  it("Learn First: a new topic shows its lesson card; Questions first serves it", async () => {
    h.serve.mockResolvedValueOnce({
      kind: "lesson",
      kpId: "kp3",
      kpTitle: "Variance of a binomial",
      lessonKey: "binomial-lesson",
      estMinutes: 12,
      examples: 3,
      checks: 6,
    })
    render(<DojoPracticeScreen slug="statistics" />)
    expect(await screen.findByText("Variance of a binomial")).toBeInTheDocument()
    expect(screen.getByText(/3 worked examples, 6 quick checks/)).toBeInTheDocument()
    expect(screen.getByRole("link", { name: "Start lesson" })).toHaveAttribute(
      "href",
      "/dojo/statistics/lesson/binomial-lesson?kp=kp3&lf=1"
    )

    fireEvent.click(screen.getByRole("button", { name: "Questions first" }))
    await screen.findByText(/what is/i)
    expect(h.serve).toHaveBeenLastCalledWith(
      expect.objectContaining({ kpId: "kp3" })
    )
  })

  const focusGroups = {
    current: null as string | null,
    groups: [
      { key: "ch1", title: "Chapter 1", passed: 1, total: 3 },
      { key: "ch2", title: "Chapter 2", passed: 2, total: 2 },
    ],
  }

  it("Change focus lists the course's groups; picking one re-serves for it", async () => {
    h.map = { ...map, focus: focusGroups }
    await showItem()
    fireEvent.click(screen.getByRole("button", { name: "Change focus" }))
    expect(await screen.findByText("1/3 passed")).toBeInTheDocument()
    expect(screen.queryByText("Advanced Settings Coming Soon")).not.toBeInTheDocument()
    expect(screen.getByRole("button", { name: /Chapter 2/ })).toBeDisabled()
    expect(screen.getByRole("button", { name: /Auto/ })).toHaveAttribute("aria-pressed", "true")

    h.serve.mockClear()
    fireEvent.click(screen.getByRole("button", { name: /Chapter 1/ }))
    await waitFor(() =>
      expect(h.setFocus).toHaveBeenCalledWith({ courseId: "course1", groupKey: "ch1" })
    )
    await waitFor(() => expect(h.serve).toHaveBeenCalled())
  })

  it("a picked group heads the screen with its progress", async () => {
    h.map = { ...map, focus: { ...focusGroups, current: "ch1" } }
    await showItem()
    expect(screen.getByText("Chapter 1")).toBeInTheDocument()
    expect(screen.getByLabelText("1 of 3 skills passed")).toBeInTheDocument()
  })

  it("a finished group says so and lets the student choose", async () => {
    h.map = { ...map, focus: { ...focusGroups, current: "ch1" } }
    h.serve.mockResolvedValue({ kind: "focus_done", groupKey: "ch1", title: "Chapter 1" })
    render(<DojoPracticeScreen slug="statistics" />)
    expect(await screen.findByText("Chapter 1 is done")).toBeInTheDocument()
    fireEvent.click(screen.getByRole("button", { name: "Pick another focus" }))
    expect(await screen.findByText("1/3 passed")).toBeInTheDocument()
    fireEvent.click(screen.getByRole("button", { name: /Auto/ }))
    await waitFor(() =>
      expect(h.setFocus).toHaveBeenCalledWith({ courseId: "course1", groupKey: null })
    )
  })

  it("shows an honest empty state when everything is caught up", async () => {
    h.serve.mockResolvedValue({ kind: "caught_up" })
    render(<DojoPracticeScreen slug="statistics" />)
    expect(await screen.findByText("You're all caught up")).toBeInTheDocument()
  })

  const examPrep = {
    examMs: Date.UTC(2026, 9, 30),
    examTitle: "Midterm",
    done: 10,
    total: 16,
    kpIds: ["kp1"],
    remainingKps: 1,
    allPassed: true,
  }

  it("exam prep says what changed once, and the chip counts toward the exam", async () => {
    h.map = { ...map, examPrep }
    h.serve.mockResolvedValue({
      kind: "item",
      item: { ...mcqItem, kpId: "kp1", examPrep: true },
    })
    await showItem()
    expect(screen.getByText("Everything for Midterm is passed.")).toBeInTheDocument()
    expect(screen.getByText(/6 to go across 1 skill\./)).toBeInTheDocument()
    expect(screen.getByText("Midterm")).toBeInTheDocument()
    expect(screen.getByText(/prep · 10\/16/)).toBeInTheDocument()
  })

  it("prep done: Ready for the exam, and Keep practising asks for more", async () => {
    h.map = { ...map, examPrep: { ...examPrep, done: 16, remainingKps: 0 } }
    h.serve.mockResolvedValueOnce({
      kind: "caught_up",
      examReady: { examMs: Date.now() + 4 * 86_400_000, title: "Midterm", solved: 16 },
    })
    render(<DojoPracticeScreen slug="statistics" />)
    expect(await screen.findByText(/Ready for Midterm/)).toBeInTheDocument()
    expect(screen.getByText(/You solved 16 exam-prep problems/)).toBeInTheDocument()
    fireEvent.click(screen.getByRole("button", { name: "Keep practising" }))
    await screen.findByText(/what is/i)
    expect(h.serve).toHaveBeenLastCalledWith(
      expect.objectContaining({ extraPrep: true })
    )
  })

  it("goes straight to practice, with no skip-ahead button", async () => {
    await showItem()
    expect(h.serve).toHaveBeenCalled()
    expect(
      screen.queryByRole("button", { name: "I know this" })
    ).not.toBeInTheDocument()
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
