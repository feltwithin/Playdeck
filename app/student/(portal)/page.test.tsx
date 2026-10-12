import { fireEvent, render, screen } from "@testing-library/react"
import { beforeEach, describe, expect, it, vi } from "vitest"

const activeSession = vi.hoisted(() => ({
  value: null as { sessionId: string; name: string } | null | undefined,
}))
const liveSession = vi.hoisted(() => ({
  value: {
    data: null as unknown,
    loading: false,
    error: new Error("invalid uuid LZfY2JgiPMAAo6PMWlmZb") as Error | null,
  },
}))

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn(), replace: vi.fn(), refresh: vi.fn() }),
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

vi.mock("@/features/live/use-live-session", () => ({
  useJoinSessionPlayers: () => ({
    data: [],
    loading: false,
    error: null,
    retry: vi.fn(),
  }),
  useLiveSession: (sessionId: string | null) => ({
    ...liveSession.value,
    sessionId,
    retry: vi.fn(),
  }),
  useMyActiveJoinSession: () => activeSession.value,
  useLiveSessionCollections: () => ({
    players: { data: [], loading: false, error: null, retry: vi.fn() },
    pollVotes: { data: [], loading: false, error: null, retry: vi.fn() },
    questionStates: { data: [], loading: false, error: null, retry: vi.fn() },
    questionSubmissions: {
      data: [],
      loading: false,
      error: null,
      retry: vi.fn(),
    },
    questionResults: { data: [], loading: false, error: null, retry: vi.fn() },
  }),
}))

vi.mock("convex-helpers/react/cache/hooks", () => ({
  useQuery: () => null,
}))

import JoinPage from "./page"

function stubLocalStorage(seed: Record<string, string>) {
  const store = new Map(Object.entries(seed))
  Object.defineProperty(window, "localStorage", {
    configurable: true,
    value: {
      getItem: (k: string) => store.get(k) ?? null,
      setItem: (k: string, v: string) => {
        store.set(k, v)
      },
      removeItem: (k: string) => {
        store.delete(k)
      },
      clear: () => {
        store.clear()
      },
    },
  })
}

describe("JoinPage", () => {
  beforeEach(() => {
    stubLocalStorage({
      "playdeck-active-session": "LZfY2JgiPMAAo6PMWlmZb",
      "playdeck-join-session-started-at": String(Date.now()),
      "playdeck-join-display-name": "Alex",
    })
    activeSession.value = null
    liveSession.value = {
      data: null,
      loading: false,
      error: new Error("invalid uuid LZfY2JgiPMAAo6PMWlmZb"),
    }
  })

  it("shows the chooser instead of auto-connecting from localStorage", () => {
    render(<JoinPage />)

    expect(screen.getAllByLabelText("Session code")).toHaveLength(1)
    expect(
      screen.getByRole("link", { name: /open playdeck takeaway/i })
    ).toHaveAttribute("href", "/takeaway")
    expect(screen.getByText("Dojo")).toBeInTheDocument()
    expect(screen.getByText("Coming soon")).toBeInTheDocument()
    expect(
      screen.queryByRole("button", { name: /join class/i })
    ).not.toBeInTheDocument()
    expect(
      screen.queryByText(/Could not connect to this session/i)
    ).not.toBeInTheDocument()
  })

  it("waits for the rejoin lookup before showing code entry", () => {
    activeSession.value = undefined
    render(<JoinPage />)

    expect(screen.getByLabelText("Loading")).toBeInTheDocument()
    expect(screen.queryByLabelText("Session code")).not.toBeInTheDocument()
  })

  it("keeps letters and digits, and submits only on Continue", async () => {
    render(<JoinPage />)
    const input = screen.getByLabelText("Session code")

    fireEvent.change(input, { target: { value: "1-a3" } })
    expect(input).toHaveValue("1A3")

    fireEvent.change(input, { target: { value: "12a456" } })
    expect(input).toHaveValue("12A456")
    expect(
      screen.queryByText("Not connected. Try again in a moment.")
    ).not.toBeInTheDocument()

    fireEvent.click(screen.getByRole("button", { name: "Continue" }))
    expect(
      await screen.findByText("Not connected. Try again in a moment.")
    ).toBeInTheDocument()
  })

  it("rejoins the live session the student is still in", () => {
    activeSession.value = { sessionId: "s1", name: "Ada" }
    liveSession.value = { data: undefined, loading: true, error: null }
    render(<JoinPage />)

    expect(screen.getByText("Connecting to session…")).toBeInTheDocument()
    expect(screen.queryByLabelText("Session code")).not.toBeInTheDocument()
  })

  it("does not pull the student back in after they leave", () => {
    activeSession.value = { sessionId: "s1", name: "Ada" }
    liveSession.value = {
      data: null,
      loading: false,
      error: new Error("offline"),
    }
    render(<JoinPage />)

    fireEvent.click(screen.getByRole("button", { name: /try another code/i }))

    expect(screen.getByLabelText("Session code")).toBeInTheDocument()
  })
})
