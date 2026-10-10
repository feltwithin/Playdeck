import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import { beforeEach, describe, expect, it, vi } from "vitest"

const h = vi.hoisted(() => ({
  flags: undefined as unknown,
  hot: undefined as unknown,
  detail: undefined as unknown,
  resolve: vi.fn(),
  markPassed: vi.fn(),
  resetKp: vi.fn(),
  tell: vi.fn(),
}))

vi.mock("convex/react", async () => {
  const { getFunctionName } = await import("convex/server")
  return {
    useQuery: (ref: Parameters<typeof getFunctionName>[0], args: unknown) => {
      if (args === "skip") return undefined
      const name = getFunctionName(ref)
      if (name.endsWith("inbox:listFlags")) return h.flags
      if (name.endsWith("inbox:hotSpots")) return h.hot
      if (name.endsWith("inbox:getFlag")) return h.detail
      throw new Error(`Unexpected query ${name}`)
    },
    useMutation: (ref: Parameters<typeof getFunctionName>[0]) => {
      const name = getFunctionName(ref)
      if (name.endsWith("inbox:resolveFlag")) return h.resolve
      if (name.endsWith("reports:tellAdmin")) return h.tell
      if (name.endsWith("overrides:markPassed")) return h.markPassed
      return h.resetKp
    },
  }
})

import { InboxPanel } from "./inbox-panel"

const flag = {
  id: "f1",
  courseId: "c1",
  uid: "s1",
  studentName: "Alex Chen",
  kpId: "kp1",
  kpTitle: "Using the complement",
  createdAtMs: Date.now() - 86_400_000,
  lastTriggerMs: Date.now() - 3_600_000,
  triggerCount: 2,
  lastAttemptMs: Date.now() - 3_600_000,
  topMistakes: [{ tag: "forgot-complement", count: 3 }],
}

const detail = {
  id: "f1",
  courseId: "c1",
  courseTitle: "Statistics",
  uid: "s1",
  studentName: "Alex Chen",
  kpId: "kp1",
  kpTitle: "Using the complement",
  reason: "stuck_after_lesson",
  status: "open",
  createdAtMs: Date.now() - 86_400_000,
  lastTriggerMs: Date.now() - 3_600_000,
  triggerCount: 2,
  resolvedAtMs: null,
  resolvedByYou: false,
  note: null,
  attempts: [],
  lessons: [],
  trend: [0, 0.1, 0.2],
}

describe("InboxPanel", () => {
  beforeEach(() => {
    h.flags = [flag]
    h.hot = []
    h.detail = detail
    h.resolve.mockReset().mockResolvedValue(null)
    h.markPassed.mockReset().mockResolvedValue(null)
    h.resetKp.mockReset().mockResolvedValue(null)
    h.tell.mockReset().mockResolvedValue(null)
  })

  it("lists flags with the student, skill and top mistake tags", () => {
    render(<InboxPanel classId={"class1" as never} />)
    expect(screen.getByText("Alex Chen")).toBeTruthy()
    expect(screen.getByText("Using the complement")).toBeTruthy()
    expect(screen.getByText(/forgot-complement ×3/)).toBeTruthy()
  })

  it("shows the empty state and hot spots", () => {
    h.flags = []
    h.hot = [
      { kpId: "kp1", courseId: "c1", kpTitle: "Using the complement", openFlags: 4 },
    ]
    render(<InboxPanel classId={"class1" as never} />)
    expect(screen.getByText("Nobody is stuck")).toBeTruthy()
    expect(screen.getByText(/4 students are stuck/)).toBeTruthy()
  })

  it("asks before an override and only then calls it", async () => {
    render(<InboxPanel classId={"class1" as never} />)
    fireEvent.click(screen.getByText("Alex Chen"))
    fireEvent.click(await screen.findByRole("button", { name: "Mark passed" }))
    expect(h.markPassed).not.toHaveBeenCalled()
    fireEvent.click(screen.getByRole("button", { name: "Confirm" }))
    expect(h.markPassed).toHaveBeenCalledWith({
      classId: "class1",
      courseId: "c1",
      studentUid: "s1",
      kpId: "kp1",
    })
  })

  it("resolves with the note", async () => {
    render(<InboxPanel classId={"class1" as never} />)
    fireEvent.click(screen.getByText("Alex Chen"))
    fireEvent.change(await screen.findByPlaceholderText(/Note \(optional\)/), {
      target: { value: "Met in office hours" },
    })
    fireEvent.click(screen.getByRole("button", { name: "Resolve" }))
    expect(h.resolve).toHaveBeenCalledWith({
      classId: "class1",
      flagId: "f1",
      note: "Met in office hours",
    })
  })

  it("tells the course admin about a hot spot", async () => {
    h.hot = [
      { kpId: "kp1", courseId: "c1", kpTitle: "Using the complement", openFlags: 4 },
    ]
    render(<InboxPanel classId={"class1" as never} />)
    fireEvent.click(screen.getByRole("button", { name: "Tell the course admin" }))
    await waitFor(() =>
      expect(h.tell).toHaveBeenCalledWith({
        classId: "class1",
        courseId: "c1",
        kpId: "kp1",
      })
    )
  })
})
