import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import { beforeEach, describe, expect, it, vi } from "vitest"

import { PresenterAuthGuard } from "@/features/firestore/presenter-auth"

const signInWithEmail = vi.fn(async () => {})
const signUpWithEmail = vi.fn(async () => {})
const signInWithGoogle = vi.fn(async () => {})
const replace = vi.fn()

vi.mock("next/navigation", () => ({
  usePathname: () => "/presenter/sign-in",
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

vi.mock("@/features/firestore/auth-provider", () => ({
  useAuthUser: () => ({
    user: null,
    loading: false,
    configured: true,
    signInWithEmail,
    signUpWithEmail,
    signInWithGoogle,
    signInAnonymous: async () => null,
    signOut: async () => {},
  }),
}))

function fillCredentials() {
  fireEvent.change(screen.getByLabelText("Email"), {
    target: { value: "joshuatrung@gmail.com" },
  })
  fireEvent.change(screen.getByLabelText("Password"), {
    target: { value: "secret123" },
  })
}

describe("PresenterAuthGuard email form", () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it("signs in on native form submit (click)", async () => {
    render(
      <PresenterAuthGuard>
        <div>child</div>
      </PresenterAuthGuard>,
    )
    fillCredentials()
    fireEvent.click(screen.getByRole("button", { name: "Sign in" }))

    await waitFor(() => {
      expect(signInWithEmail).toHaveBeenCalledWith("joshuatrung@gmail.com", "secret123")
    })
  })

  it("signs in when Enter is pressed in the password field", async () => {
    render(
      <PresenterAuthGuard>
        <div>child</div>
      </PresenterAuthGuard>,
    )
    fillCredentials()
    fireEvent.keyDown(screen.getByLabelText("Password"), {
      key: "Enter",
      code: "Enter",
      charCode: 13,
    })

    await waitFor(() => {
      expect(signInWithEmail).toHaveBeenCalledWith("joshuatrung@gmail.com", "secret123")
    })
  })

  it("signs in when Enter is pressed in the email field", async () => {
    render(
      <PresenterAuthGuard>
        <div>child</div>
      </PresenterAuthGuard>,
    )
    fillCredentials()
    fireEvent.keyDown(screen.getByLabelText("Email"), {
      key: "Enter",
      code: "Enter",
      charCode: 13,
    })

    await waitFor(() => {
      expect(signInWithEmail).toHaveBeenCalledWith("joshuatrung@gmail.com", "secret123")
    })
  })
})
