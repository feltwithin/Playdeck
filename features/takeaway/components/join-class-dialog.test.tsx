import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import { beforeEach, describe, expect, it, vi } from "vitest"

const push = vi.fn()
const resolveClassCode = vi.fn()
const joinClass = vi.fn()

const mockAuth = vi.hoisted(() => ({ displayName: "Alex" }))

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push, replace: vi.fn() }),
}))

vi.mock("@/features/live/auth-provider", () => ({
  useAuthUser: () => ({
    user: { uid: "u1", displayName: mockAuth.displayName },
    loading: false,
    configured: true,
  }),
}))

vi.mock("@/features/live/convex-provider", () => ({
  getConvexDb: () => ({}),
}))

vi.mock("@/features/takeaway/takeaway-mutations", () => ({
  resolveClassCode: (...args: unknown[]) => resolveClassCode(...args),
  joinClass: (...args: unknown[]) => joinClass(...args),
}))

import { JoinClassDialog } from "@/features/takeaway/components/join-class-dialog"

describe("JoinClassDialog", () => {
  beforeEach(() => {
    mockAuth.displayName = "Alex"
    push.mockReset()
    resolveClassCode.mockReset()
    joinClass.mockReset()
  })

  it("opens a class-code dialog from the Join class tile", async () => {
    render(<JoinClassDialog variant="tile" />)

    fireEvent.click(screen.getByRole("button", { name: /join class/i }))

    expect(
      await screen.findByRole("heading", { name: /join a class/i })
    ).toBeInTheDocument()
    expect(screen.getByLabelText(/class code/i)).toBeInTheDocument()
  })

  it("joins the class and opens its catalog", async () => {
    resolveClassCode.mockResolvedValue({ ok: true, classId: "class-1" })
    joinClass.mockResolvedValue({ ok: true })

    render(<JoinClassDialog variant="tile" />)
    fireEvent.click(screen.getByRole("button", { name: /join class/i }))

    fireEvent.change(screen.getByLabelText(/class code/i), {
      target: { value: "344410" },
    })
    fireEvent.click(screen.getByRole("button", { name: /^join$/i }))

    await waitFor(() => {
      expect(push).toHaveBeenCalledWith("/join/takeaway/class-1")
    })
    expect(joinClass).toHaveBeenCalled()
  })

  it("joins with the full display name, not a truncated one", async () => {
    mockAuth.displayName = "Trung Nguyen Le Thien"
    resolveClassCode.mockResolvedValue({ ok: true, classId: "class-1" })
    joinClass.mockResolvedValue({ ok: true })

    render(<JoinClassDialog variant="tile" />)
    fireEvent.click(screen.getByRole("button", { name: /join class/i }))

    fireEvent.change(screen.getByLabelText(/class code/i), {
      target: { value: "344410" },
    })
    fireEvent.click(screen.getByRole("button", { name: /^join$/i }))

    await waitFor(() => {
      expect(joinClass).toHaveBeenCalledWith(
        expect.anything(),
        "class-1",
        "u1",
        "Trung Nguyen Le Thien"
      )
    })
  })
})
