import { render, screen } from "@testing-library/react"
import { beforeEach, describe, expect, it, vi } from "vitest"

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
  useLiveSession: () => ({
    data: null,
    loading: false,
    error: new Error("invalid uuid LZfY2JgiPMAAo6PMWlmZb"),
    retry: vi.fn(),
  }),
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
  })

  it("shows the chooser instead of auto-connecting from localStorage", () => {
    render(<JoinPage />)

    expect(screen.getAllByPlaceholderText("000000")).toHaveLength(1)
    expect(screen.getByText("PlayDeck TakeAway")).toBeInTheDocument()
    expect(screen.getByRole("link", { name: /open takeaway/i })).toHaveAttribute(
      "href",
      "/join/takeaway"
    )
    expect(
      screen.queryByRole("button", { name: /join class/i })
    ).not.toBeInTheDocument()
    expect(
      screen.queryByText(/Could not connect to this session/i)
    ).not.toBeInTheDocument()
  })
})
