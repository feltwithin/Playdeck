/// <reference types="vite/client" />
// @vitest-environment edge-runtime
import { convexTest } from "convex-test"
import { describe, expect, test } from "vitest"

import { api } from "./_generated/api"
import schema from "./schema"

const modules = import.meta.glob("./**/*.ts")

const presenter = { subject: "presenter" }
const guest = { subject: "guest" }

async function setup() {
  const t = convexTest(schema, modules)
  const asPresenter = t.withIdentity(presenter)
  const { deckId } = await asPresenter.mutation(api.decks.create, {
    title: "Algebra",
  })
  return { t, asPresenter, asGuest: t.withIdentity(guest), deckId }
}

describe("live sessions", () => {
  test("goLive mints a 6-digit code and resumes the same session", async () => {
    const { asPresenter, deckId } = await setup()
    const first = await asPresenter.mutation(api.liveSessions.goLive, {
      deckId,
      deckTitle: "Algebra",
      markdown: "# One",
      slideCount: 1,
      activeSlideIndex: 0,
    })
    expect(first.code).toMatch(/^\d{6}$/)

    const second = await asPresenter.mutation(api.liveSessions.goLive, {
      deckId,
      deckTitle: "Algebra",
      markdown: "# One\n\n---\n\n# Two",
      slideCount: 2,
      activeSlideIndex: 1,
    })
    expect(second.sessionId).toBe(first.sessionId)
    expect(second.code).toBe(first.code)

    const session = await asPresenter.query(api.liveSessions.getState, {
      sessionId: first.sessionId,
    })
    expect(session?.activeSlideIndex).toBe(1)
    expect(session).not.toHaveProperty("markdown")
    const markdown = await asPresenter.query(api.liveSessions.getMarkdown, {
      sessionId: first.sessionId,
    })
    expect(markdown).toContain("# Two")
  })

  test("getState omits the markdown that getMarkdown serves", async () => {
    const { asPresenter, asGuest, deckId } = await setup()
    const { sessionId } = await asPresenter.mutation(api.liveSessions.goLive, {
      deckId,
      deckTitle: "Algebra",
      markdown: "# One\n\n---\n\n# Two",
      slideCount: 2,
      activeSlideIndex: 1,
    })
    const state = await asGuest.query(api.liveSessions.getState, { sessionId })
    expect(state?.activeSlideIndex).toBe(1)
    expect(state).not.toHaveProperty("markdown")
    await expect(
      asGuest.query(api.liveSessions.getMarkdown, { sessionId })
    ).resolves.toBe("# One\n\n---\n\n# Two")
  })

  test("goLive rejects decks the caller does not own", async () => {
    const { asGuest, deckId } = await setup()
    await expect(
      asGuest.mutation(api.liveSessions.goLive, {
        deckId,
        deckTitle: "Algebra",
        markdown: "# One",
        slideCount: 1,
        activeSlideIndex: 0,
      })
    ).rejects.toThrow("Deck not found.")
  })

  test("guests can resolve a live code; unknown codes return null", async () => {
    const { asPresenter, asGuest, deckId } = await setup()
    const { code, sessionId } = await asPresenter.mutation(
      api.liveSessions.goLive,
      {
        deckId,
        deckTitle: "Algebra",
        markdown: "# One",
        slideCount: 1,
        activeSlideIndex: 0,
      }
    )
    await expect(
      asGuest.query(api.liveSessions.resolveJoinCode, { code })
    ).resolves.toEqual({ sessionId })
    await expect(
      asGuest.query(api.liveSessions.resolveJoinCode, { code: "000000" })
    ).resolves.toBeNull()
    await expect(
      asGuest.query(api.liveSessions.resolveJoinCode, { code: "nope" })
    ).resolves.toBeNull()
  })

  test("end frees the join code and stops resolving", async () => {
    const { asPresenter, asGuest, deckId } = await setup()
    const { code, sessionId } = await asPresenter.mutation(
      api.liveSessions.goLive,
      {
        deckId,
        deckTitle: "Algebra",
        markdown: "# One",
        slideCount: 1,
        activeSlideIndex: 0,
      }
    )
    await asPresenter.mutation(api.liveSessions.end, { sessionId })
    await expect(
      asGuest.query(api.liveSessions.resolveJoinCode, { code })
    ).resolves.toBeNull()
    const session = await asPresenter.query(api.liveSessions.getState, {
      sessionId,
    })
    expect(session?.status).toBe("ended")
    expect(session?.joinCode).toBeUndefined()
  })

  test("only the presenter can rotate or end a session", async () => {
    const { asPresenter, asGuest, deckId } = await setup()
    const { sessionId } = await asPresenter.mutation(api.liveSessions.goLive, {
      deckId,
      deckTitle: "Algebra",
      markdown: "# One",
      slideCount: 1,
      activeSlideIndex: 0,
    })
    await expect(
      asGuest.mutation(api.liveSessions.changeJoinCode, {
        sessionId,
        newCode: "123456",
      })
    ).rejects.toThrow("Only the presenter can do that.")
    await expect(
      asGuest.mutation(api.liveSessions.end, { sessionId })
    ).rejects.toThrow("Only the presenter can do that.")
  })

  test("changeJoinCode rejects codes used by another live session", async () => {
    const { t, asPresenter, deckId } = await setup()
    const { sessionId } = await asPresenter.mutation(api.liveSessions.goLive, {
      deckId,
      deckTitle: "Algebra",
      markdown: "# One",
      slideCount: 1,
      activeSlideIndex: 0,
    })
    await t.run(async (ctx) => {
      const session = await ctx.db.get("liveSessions", sessionId)
      await ctx.db.insert("liveSessions", {
        presenterId: "someone-else",
        deckId: "deck",
        deckTitle: "Other",
        markdown: "# Other",
        activeSlideIndex: 0,
        status: "live",
        isLobbyVisible: true,
        closedPollKeys: [],
        joinCode: "424242",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      })
      expect(session).not.toBeNull()
    })
    await expect(
      asPresenter.mutation(api.liveSessions.changeJoinCode, {
        sessionId,
        newCode: "424242",
      })
    ).rejects.toThrow("Code is already in use")
    await expect(
      asPresenter.mutation(api.liveSessions.changeJoinCode, {
        sessionId,
        newCode: "abc",
      })
    ).rejects.toThrow("Invalid code format")
    const rotated = await asPresenter.mutation(api.liveSessions.changeJoinCode, {
      sessionId,
      newCode: "777777",
    })
    expect(rotated.code).toBe("777777")
  })

  test("getForDeck only resolves the caller's live session", async () => {
    const { asPresenter, asGuest, deckId } = await setup()
    const { sessionId } = await asPresenter.mutation(api.liveSessions.goLive, {
      deckId,
      deckTitle: "Algebra",
      markdown: "# One",
      slideCount: 1,
      activeSlideIndex: 0,
    })
    const mine = await asPresenter.query(api.liveSessions.getForDeck, {
      deckId,
    })
    expect(mine).toEqual({ _id: sessionId, joinCode: expect.stringMatching(/^\d{6}$/) })
    await expect(
      asGuest.query(api.liveSessions.getForDeck, { deckId })
    ).resolves.toBeNull()
  })

  test("lobby visibility is presenter-only", async () => {
    const { asPresenter, asGuest, deckId } = await setup()
    const { sessionId } = await asPresenter.mutation(api.liveSessions.goLive, {
      deckId,
      deckTitle: "Algebra",
      markdown: "# One",
      slideCount: 1,
      activeSlideIndex: 0,
    })
    await asPresenter.mutation(api.liveSessions.setLobbyVisible, {
      sessionId,
      visible: false,
    })
    await expect(
      asGuest.mutation(api.liveSessions.setLobbyVisible, {
        sessionId,
        visible: true,
      })
    ).rejects.toThrow("Only the presenter can do that.")
    const session = await asPresenter.query(api.liveSessions.getState, {
      sessionId,
    })
    expect(session?.isLobbyVisible).toBe(false)
  })

  test("only the presenter can toggle instant feedback", async () => {
    const { asPresenter, asGuest, deckId } = await setup()
    const { sessionId } = await asPresenter.mutation(api.liveSessions.goLive, {
      deckId,
      deckTitle: "Algebra",
      markdown: "# One",
      slideCount: 1,
      activeSlideIndex: 0,
    })
    await asPresenter.mutation(api.liveSessions.setInstantFeedback, {
      sessionId,
      enabled: true,
    })
    const session = await asPresenter.query(api.liveSessions.getState, {
      sessionId,
    })
    expect(session?.instantFeedback).toBe(true)
    await expect(
      asGuest.mutation(api.liveSessions.setInstantFeedback, {
        sessionId,
        enabled: false,
      })
    ).rejects.toThrow()
  })
})
