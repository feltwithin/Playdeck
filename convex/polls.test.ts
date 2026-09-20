/// <reference types="vite/client" />
// @vitest-environment edge-runtime
import { convexTest } from "convex-test"
import { describe, expect, test } from "vitest"

import { api } from "./_generated/api"
import schema from "./schema"

const modules = import.meta.glob("./**/*.ts")

async function setup() {
  const t = convexTest(schema, modules)
  const asPresenter = t.withIdentity({ subject: "presenter" })
  const asGuest = t.withIdentity({ subject: "student" })
  const { deckId } = await asPresenter.mutation(api.decks.create, {
    title: "Poll deck",
  })
  const { sessionId } = await asPresenter.mutation(api.liveSessions.goLive, {
    deckId,
    deckTitle: "Poll deck",
    markdown: "# Poll",
    slideCount: 1,
    activeSlideIndex: 0,
  })
  return { t, asPresenter, asGuest, sessionId }
}

const POLL_KEY = "slide_0:poll"

describe("poll votes", () => {
  test("a re-vote overwrites the same row", async () => {
    const { asPresenter, asGuest, sessionId } = await setup()
    await asGuest.mutation(api.polls.upsertVote, {
      sessionId,
      pollKey: POLL_KEY,
      optionIndex: 0,
      optionCount: 3,
    })
    await asGuest.mutation(api.polls.upsertVote, {
      sessionId,
      pollKey: POLL_KEY,
      optionIndex: 2,
      optionCount: 3,
    })
    const votes = await asPresenter.query(api.polls.listVotes, { sessionId })
    expect(votes).toHaveLength(1)
    expect(votes[0]?.optionIndex).toBe(2)
  })

  test("presenters cannot vote; invalid options are rejected", async () => {
    const { asPresenter, asGuest, sessionId } = await setup()
    await expect(
      asPresenter.mutation(api.polls.upsertVote, {
        sessionId,
        pollKey: POLL_KEY,
        optionIndex: 0,
        optionCount: 3,
      })
    ).rejects.toThrow("Presenters cannot vote on their own polls.")
    await expect(
      asGuest.mutation(api.polls.upsertVote, {
        sessionId,
        pollKey: POLL_KEY,
        optionIndex: 9,
        optionCount: 3,
      })
    ).rejects.toThrow("Invalid option.")
  })

  test("closed polls reject further votes", async () => {
    const { asPresenter, asGuest, sessionId } = await setup()
    await asPresenter.mutation(api.polls.closePoll, {
      sessionId,
      pollKey: POLL_KEY,
    })
    await expect(
      asGuest.mutation(api.polls.upsertVote, {
        sessionId,
        pollKey: POLL_KEY,
        optionIndex: 0,
        optionCount: 3,
      })
    ).rejects.toThrow("This poll is closed.")
  })

  test("only the presenter can close a poll", async () => {
    const { asGuest, sessionId } = await setup()
    await expect(
      asGuest.mutation(api.polls.closePoll, { sessionId, pollKey: POLL_KEY })
    ).rejects.toThrow("Only the presenter can do that.")
  })

  test("pollKey filters the vote list", async () => {
    const { asPresenter, asGuest, sessionId } = await setup()
    await asGuest.mutation(api.polls.upsertVote, {
      sessionId,
      pollKey: POLL_KEY,
      optionIndex: 1,
      optionCount: 3,
    })
    await asGuest.mutation(api.polls.upsertVote, {
      sessionId,
      pollKey: "slide_2:poll",
      optionIndex: 0,
      optionCount: 3,
    })
    const filtered = await asPresenter.query(api.polls.listVotes, {
      sessionId,
      pollKey: POLL_KEY,
    })
    expect(filtered).toHaveLength(1)
    expect(filtered[0]?.optionIndex).toBe(1)
  })
})
