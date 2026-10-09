import { render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

vi.mock("@/features/reviews/components/student-reviews-section", () => ({
  StudentReviewsSection: () => null,
}))

vi.mock("@/features/live/auth-provider", () => ({
  useAuthUser: () => ({
    user: { uid: "u1", displayName: "Alex" },
    loading: false,
    configured: true,
  }),
}))

vi.mock("@/features/takeaway/use-takeaway", () => ({
  useClass: () => ({
    data: {
      id: "class-1",
      ownerId: "teacher-1",
      name: "WS_Algebra_26",
      joinCode: "344410",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    loading: false,
    error: null,
    retry: vi.fn(),
  }),
  useTakeaways: () => ({
    data: [],
    loading: false,
    error: null,
    retry: vi.fn(),
  }),
}))

import { StudentClassCatalog } from "@/features/takeaway/components/student-class-catalog"

describe("StudentClassCatalog", () => {
  it("returns to the TakeAway class home", () => {
    render(<StudentClassCatalog classId="class-1" />)

    expect(screen.getByRole("link", { name: /your classes/i })).toHaveAttribute(
      "href",
      "/join/takeaway"
    )
  })
})
