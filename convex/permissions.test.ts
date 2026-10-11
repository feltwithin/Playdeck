/// <reference types="vite/client" />
// @vitest-environment edge-runtime
import { convexTest } from "convex-test"
import { describe, expect, test } from "vitest"

import { api } from "./_generated/api"
import schema from "./schema"

const modules = import.meta.glob("./**/*.ts")

const owner = { subject: "owner" }
const stranger = { subject: "stranger" }

async function setup() {
  const t = convexTest(schema, modules)
  const asOwner = t.withIdentity(owner)
  const asStranger = t.withIdentity(stranger)
  const { deckId } = await asOwner.mutation(api.decks.create, {
    title: "Private",
  })
  return { t, asOwner, asStranger, deckId }
}

describe("identity", () => {
  test("users.me is null when signed out and exposes the tokenIdentifier when signed in", async () => {
    const { t, asOwner } = await setup()
    await expect(t.query(api.users.me)).resolves.toBeNull()
    const me = await asOwner.query(api.users.me)
    expect(me?.uid).toBe("https://convex.test|owner")
    expect(me?.subject).toBe("owner")
  })

  test("unauthenticated data access is rejected", async () => {
    const { t } = await setup()
    await expect(t.query(api.decks.listByOwner)).rejects.toThrow(
      "Not authenticated."
    )
    await expect(
      t.mutation(api.decks.create, { title: "Nope" })
    ).rejects.toThrow("Not authenticated.")
  })
})

describe("deck ownership", () => {
  test("decks are owner-private", async () => {
    const { asOwner, asStranger, deckId } = await setup()
    const mine = await asOwner.query(api.decks.get, { deckId })
    expect(mine?.title).toBe("Private")
    await expect(
      asStranger.query(api.decks.get, { deckId })
    ).resolves.toBeNull()
    await expect(asStranger.query(api.decks.listByOwner)).resolves.toHaveLength(
      0
    )
  })

  test("the deck list carries the first slide title, not the markdown", async () => {
    const { asOwner, deckId } = await setup()
    await asOwner.mutation(api.decks.updateMarkdown, {
      deckId,
      markdown: "# Intro\n\nHello\n\n---\n\n# Two",
    })
    const rows = await asOwner.query(api.decks.listByOwner)
    expect(rows).toEqual([
      {
        _id: deckId,
        title: "Private",
        updatedAt: expect.any(String),
        firstSlideTitle: "Intro",
      },
    ])
  })

  test("strangers cannot update or delete a deck", async () => {
    const { asStranger, deckId } = await setup()
    await expect(
      asStranger.mutation(api.decks.updateTitle, { deckId, title: "Hacked" })
    ).rejects.toThrow("Deck not found.")
    await expect(
      asStranger.mutation(api.decks.updateMarkdown, {
        deckId,
        markdown: "# Hacked",
      })
    ).rejects.toThrow("Deck not found.")
    await expect(
      asStranger.mutation(api.decks.remove, { deckId })
    ).rejects.toThrow("Deck not found.")
  })
})

describe("live session read visibility", () => {
  test("any authenticated user can read a live session row", async () => {
    const { asOwner, asStranger, deckId } = await setup()
    const { sessionId } = await asOwner.mutation(api.liveSessions.goLive, {
      deckId,
      deckTitle: "Private",
      markdown: "# One",
      slideCount: 1,
      activeSlideIndex: 0,
    })
    const asGuest = await asStranger.query(api.liveSessions.getState, { sessionId })
    expect(asGuest?._id).toBe(sessionId)
  })
})
