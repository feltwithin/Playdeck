import { render, screen, waitFor } from "@testing-library/react"
import { beforeEach, describe, expect, it, vi } from "vitest"

import { PresenterAuthGuard } from "@/features/live/presenter-auth"

const replace = vi.fn()
let mockPathname = "/presenter/decks"
let mockSignedIn = false
let mockClerkUser: {
  publicMetadata?: Record<string, unknown>
  unsafeMetadata?: Record<string, unknown>
  primaryEmailAddress?: { emailAddress: string } | null
} | null = null
let mockJazzUser: { uid: string } | null = null
let mockJazzLoading = false

vi.mock("next/navigation", () => ({
  usePathname: () => mockPathname,
  useRouter: () => ({ replace }),
}))

vi.mock("next/link", () => ({
  default: ({
    href,
    children,
    ...props
  }: {
    href: string
    children: React.ReactNode
  } & React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}))

vi.mock("@clerk/nextjs", () => ({
  useAuth: () => ({ isLoaded: true, isSignedIn: mockSignedIn }),
  useClerk: () => ({ signOut: async () => {} }),
  useUser: () => ({ user: mockClerkUser, isLoaded: true }),
}))

vi.mock("@/features/live/auth-provider", () => ({
  useAuthUser: () => ({
    user: mockJazzUser,
    loading: mockJazzLoading,
    configured: true,
    authError: null,
    clearAuthError: () => {},
    signInAnonymous: async () => null,
    signInWithEmail: async () => {},
    signUpWithEmail: async () => {},
    signInOnThisDevice: async () => {},
    signOut: async () => {},
  }),
}))

describe("PresenterAuthGuard with Clerk", () => {
  beforeEach(() => {
    replace.mockClear()
    mockPathname = "/presenter/decks"
    mockSignedIn = false
    mockClerkUser = null
    mockJazzUser = null
    mockJazzLoading = false
  })

  it("redirects unsigned-in users to presenter sign-in", async () => {
    render(
      <PresenterAuthGuard>
        <div>child</div>
      </PresenterAuthGuard>,
    )
    expect(screen.queryByText("child")).not.toBeInTheDocument()
    await waitFor(() => {
      expect(replace).toHaveBeenCalledWith("/presenter/sign-in")
    })
  })

  it("renders children for signed-in teachers", async () => {
    mockSignedIn = true
    mockClerkUser = { unsafeMetadata: { role: "teacher" } }
    mockJazzUser = { uid: "jazz-1" }

    render(
      <PresenterAuthGuard>
        <div>child</div>
      </PresenterAuthGuard>,
    )
    await waitFor(() => {
      expect(screen.getByText("child")).toBeInTheDocument()
    })
    expect(replace).not.toHaveBeenCalledWith("/presenter/sign-in")
  })

  it("keeps children mounted when Jazz briefly re-links after first ready", async () => {
    mockSignedIn = true
    mockClerkUser = { unsafeMetadata: { role: "teacher" } }
    mockJazzUser = { uid: "jazz-1" }

    const { rerender } = render(
      <PresenterAuthGuard>
        <div>child</div>
      </PresenterAuthGuard>,
    )
    await waitFor(() => {
      expect(screen.getByText("child")).toBeInTheDocument()
    })

    mockJazzLoading = true
    mockJazzUser = null
    rerender(
      <PresenterAuthGuard>
        <div>child</div>
      </PresenterAuthGuard>,
    )

    expect(screen.getByText("child")).toBeInTheDocument()
    expect(screen.queryByLabelText("Loading")).not.toBeInTheDocument()
  })
})
