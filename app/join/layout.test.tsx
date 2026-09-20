import { render, screen, waitFor } from "@testing-library/react"
import { beforeEach, describe, expect, it, vi } from "vitest"

const replace = vi.fn()
let mockSignedIn = true
let mockLoading = false
let mockUser: { uid: string } | null = { uid: "user-1" }

vi.mock("next/navigation", () => ({
  useRouter: () => ({ replace }),
}))

vi.mock("@clerk/nextjs", () => ({
  useAuth: () => ({ isLoaded: true, isSignedIn: mockSignedIn }),
  SignInButton: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}))

vi.mock("@/features/live/auth-provider", () => ({
  useAuthUser: () => ({
    user: mockUser,
    loading: mockLoading,
    configured: true,
    authError: null,
    clearAuthError: () => {},
    signOut: async () => {},
  }),
}))

import JoinLayout from "./layout"

describe("JoinAuthBootstrap", () => {
  beforeEach(() => {
    vi.clearAllMocks()
    mockSignedIn = true
    mockLoading = false
    mockUser = { uid: "user-1" }
  })

  it("renders children once the Convex identity is ready", async () => {
    render(
      <JoinLayout>
        <div>joined</div>
      </JoinLayout>
    )

    await waitFor(() => {
      expect(screen.getByText("joined")).toBeInTheDocument()
    })
    expect(replace).not.toHaveBeenCalled()
  })

  it("waits for the Convex identity before rendering children", () => {
    mockLoading = true
    mockUser = null

    render(
      <JoinLayout>
        <div>joined</div>
      </JoinLayout>
    )

    expect(screen.queryByText("joined")).not.toBeInTheDocument()
    expect(screen.getByRole("status")).toBeInTheDocument()
  })

  it("redirects unsigned-in users to student sign-in", async () => {
    mockSignedIn = false

    render(
      <JoinLayout>
        <div>joined</div>
      </JoinLayout>
    )

    expect(screen.queryByText("joined")).not.toBeInTheDocument()
    await waitFor(() => {
      expect(replace).toHaveBeenCalledWith("/student/sign-in")
    })
  })
})
