import { render, screen } from "@testing-library/react"
import { beforeEach, describe, expect, it, vi } from "vitest"

const dojo = vi.hoisted(() => ({
  courses: [] as { id: string; slug: string; title: string }[] | undefined,
}))

vi.mock("convex/react", () => ({
  useQuery: () => dojo.courses,
}))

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
  useTakeawayFolders: () => ({
    data: [],
    loading: false,
    error: null,
    retry: vi.fn(),
  }),
}))

import { StudentClassCatalog } from "@/features/takeaway/components/student-class-catalog"

describe("StudentClassCatalog", () => {
  beforeEach(() => {
    dojo.courses = []
  })

  it("lists the Dojo courses linked to the class", () => {
    dojo.courses = [{ id: "c1", slug: "statistics", title: "Statistics" }]
    render(<StudentClassCatalog classId="class-1" />)

    expect(screen.getByRole("heading", { name: "Practice in Dojo" })).toBeInTheDocument()
    expect(screen.getByRole("link", { name: /statistics/i })).toHaveAttribute(
      "href",
      "/dojo/statistics"
    )
  })

  it("shows no Dojo section when nothing is linked", () => {
    render(<StudentClassCatalog classId="class-1" />)

    expect(screen.queryByText("Practice in Dojo")).not.toBeInTheDocument()
  })

  it("returns to the TakeAway class home", () => {
    render(<StudentClassCatalog classId="class-1" />)

    expect(screen.getByRole("link", { name: /your classes/i })).toHaveAttribute(
      "href",
      "/takeaway"
    )
  })
})
