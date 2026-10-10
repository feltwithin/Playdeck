import { render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn(), replace: vi.fn() }),
}))

vi.mock("@/features/live/auth-provider", () => ({
  useAuthUser: () => ({
    user: { uid: "u1", displayName: "Alex" },
    loading: false,
    configured: true,
    authError: null,
    clearAuthError: vi.fn(),
  }),
}))

vi.mock("@/features/live/convex-provider", () => ({
  getConvexDb: () => ({}),
}))

const joined = vi.hoisted(() => ({
  data: [] as {
    id: string
    ownerId: string
    name: string
    joinCode: string
    createdAt: string
    updatedAt: string
  }[],
  loading: false,
  error: null as Error | null,
  retry: vi.fn(),
}))

const classOne = {
  id: "class-1",
  ownerId: "teacher-1",
  name: "WS_Algebra_26",
  joinCode: "344410",
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
}

vi.mock("@/features/takeaway/use-takeaway", () => ({
  useJoinedClasses: () => joined,
}))

import { StudentClassesPageClient } from "@/features/takeaway/components/student-classes-page-client"

describe("StudentClassesPageClient", () => {
  it("shows an empty state with a join action when the student has no classes", () => {
    joined.data = []
    joined.loading = false
    render(<StudentClassesPageClient />)

    expect(screen.getByText("No classes yet")).toBeInTheDocument()
    expect(
      screen.getByRole("button", { name: /join class/i })
    ).toBeInTheDocument()
  })

  it("shows a join tile and joined class cards", () => {
    joined.data = [classOne]
    joined.loading = false
    render(<StudentClassesPageClient />)

    expect(
      screen.getByRole("button", { name: /join class/i })
    ).toBeInTheDocument()
    expect(screen.getByText("WS_Algebra_26")).toBeInTheDocument()
    expect(screen.getByText("344410")).toBeInTheDocument()
    expect(
      screen.getByRole("link", { name: /WS_Algebra_26/i })
    ).toHaveAttribute("href", "/takeaway/class-1")
  })
})
