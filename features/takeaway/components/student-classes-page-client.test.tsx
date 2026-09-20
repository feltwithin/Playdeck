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

const memberships = vi.hoisted(() => ({
  data: [] as { classId: string }[],
  loading: false,
  error: null as Error | null,
  retry: vi.fn(),
}))

const classById = vi.hoisted(() => ({
  "class-1": {
    id: "class-1",
    ownerId: "teacher-1",
    name: "WS_Algebra_26",
    joinCode: "344410",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
}))

vi.mock("@/features/takeaway/use-takeaway", () => ({
  useMemberships: () => memberships,
  useClass: (_uid: string | undefined, classId: string | undefined) => ({
    data: classId
      ? (classById[classId as keyof typeof classById] ?? null)
      : null,
    loading: false,
    error: null,
    retry: vi.fn(),
  }),
}))

import { StudentClassesPageClient } from "@/features/takeaway/components/student-classes-page-client"

describe("StudentClassesPageClient", () => {
  it("shows an empty state with a join action when the student has no classes", () => {
    memberships.data = []
    memberships.loading = false
    render(<StudentClassesPageClient />)

    expect(screen.getByText("No classes yet")).toBeInTheDocument()
    expect(
      screen.getByRole("button", { name: /join class/i })
    ).toBeInTheDocument()
  })

  it("shows a join tile and joined class cards", () => {
    memberships.data = [{ classId: "class-1" }]
    memberships.loading = false
    render(<StudentClassesPageClient />)

    expect(
      screen.getByRole("button", { name: /join class/i })
    ).toBeInTheDocument()
    expect(screen.getByText("WS_Algebra_26")).toBeInTheDocument()
    expect(screen.getByText("344410")).toBeInTheDocument()
    expect(
      screen.getByRole("link", { name: /WS_Algebra_26/i })
    ).toHaveAttribute("href", "/join/takeaway/class-1")
  })
})
