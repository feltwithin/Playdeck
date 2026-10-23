import { fireEvent, render, screen } from "@testing-library/react"
import { beforeEach, describe, expect, it, vi } from "vitest"

const mocks = vi.hoisted(() => ({
  klass: {
    id: "class-1",
    ownerId: "u1",
    name: "WS_Algebra_26",
    joinCode: "344410",
    createdAt: "t",
    updatedAt: "t",
  },
  members: {
    data: [] as unknown[],
    loading: false,
    error: null as Error | null,
    retry: vi.fn(),
  },
  takeaways: {
    data: [] as unknown[],
    loading: false,
    error: null as Error | null,
    retry: vi.fn(),
  },
}))

vi.mock("@/features/reviews/components/class-reviews-section", () => ({
  ClassReviewsSection: () => null,
}))

vi.mock("@/features/dojo/teacher/dojo-link", () => ({
  DojoLink: () => null,
}))

vi.mock("@/features/live/auth-provider", () => ({
  useAuthUser: () => ({
    user: { uid: "u1", displayName: "Alex" },
    loading: false,
    configured: true,
  }),
}))

vi.mock("@/features/live/convex-provider", () => ({
  getConvexDb: () => null,
}))

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn() }),
}))

vi.mock("@/features/takeaway/use-takeaway", () => ({
  useClass: () => ({
    data: mocks.klass,
    loading: false,
    error: null,
    retry: vi.fn(),
  }),
  useClassMembers: () => mocks.members,
  useTakeaways: () => mocks.takeaways,
  useTakeawayFolders: () => ({
    data: [],
    loading: false,
    error: null,
    retry: vi.fn(),
  }),
}))

import { ClassDetailClient } from "@/features/takeaway/components/class-detail-client"

beforeEach(() => {
  mocks.members = { data: [], loading: false, error: null, retry: vi.fn() }
  mocks.takeaways = { data: [], loading: false, error: null, retry: vi.fn() }
})

describe("ClassDetailClient members", () => {
  it("renders the roster once members load", () => {
    mocks.members.data = [
      {
        id: "m1",
        classId: "class-1",
        uid: "s1",
        name: "Sam",
        joinedAt: new Date().toISOString(),
      },
    ]

    render(<ClassDetailClient classId="class-1" />)

    expect(screen.getByText("Members (1)")).toBeInTheDocument()
    expect(screen.getByText("Sam")).toBeInTheDocument()
  })

  it("shows the empty state when there are no members", () => {
    render(<ClassDetailClient classId="class-1" />)

    expect(
      screen.getByText(/no students yet/i)
    ).toBeInTheDocument()
  })

  it("shows the error with a working retry", () => {
    mocks.members.error = new Error("subscription stalled")

    render(<ClassDetailClient classId="class-1" />)

    expect(screen.getByText("Could not load members")).toBeInTheDocument()
    expect(screen.getByText("subscription stalled")).toBeInTheDocument()

    fireEvent.click(screen.getByRole("button", { name: "Retry" }))
    expect(mocks.members.retry).toHaveBeenCalledTimes(1)
  })

  it("shows a skeleton while members load", () => {
    mocks.members.loading = true

    render(<ClassDetailClient classId="class-1" />)

    expect(
      screen.getByRole("status", { name: "Loading" })
    ).toBeInTheDocument()
  })
})
