import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import { beforeEach, describe, expect, it, vi } from "vitest"

const signInAnonymous = vi.fn()
const clearAuthError = vi.fn()
let authError: Error | null = new Error("offline")

vi.mock("@/features/live/jazz-provider", () => ({
  JazzAppProvider: ({ children }: { children: React.ReactNode }) => children,
  useJazzDb: () => null,
  useJazzAccountId: () => null,
  getJazzDb: () => null,
}))

vi.mock("@/features/live/auth-provider", () => ({
  JazzAuthProvider: ({ children }: { children: React.ReactNode }) => children,
  useAuthUser: () => ({
    user: null,
    loading: false,
    configured: true,
    authError,
    clearAuthError,
    signInAnonymous,
  }),
}))

import JoinLayout from "./layout"

describe("JoinAuthBootstrap retry", () => {
  beforeEach(() => {
    vi.clearAllMocks()
    authError = new Error("offline")
    // Hang so attemptInFlight stays true while the user can still click retry
    // (retry is visible because authError is already set).
    signInAnonymous.mockReturnValue(new Promise(() => {}))
  })

  it("starts a new sign-in when retry is clicked while a previous attempt is in flight", async () => {
    render(
      <JoinLayout>
        <div>joined</div>
      </JoinLayout>,
    )

    await waitFor(() => {
      expect(signInAnonymous).toHaveBeenCalledTimes(1)
    })

    fireEvent.click(screen.getByRole("button", { name: /try again/i }))

    await waitFor(() => {
      expect(signInAnonymous).toHaveBeenCalledTimes(2)
    })
  })
})
