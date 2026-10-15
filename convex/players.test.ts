/// <reference types="vite/client" />
// @vitest-environment edge-runtime
import { convexTest } from "convex-test"
import { afterEach, describe, expect, test, vi } from "vitest"

import { api } from "./_generated/api"
import { JOIN_CODE_TTL_SECONDS } from "./lib/joinCodes"
import schema from "./schema"

const modules = import.meta.glob("./**/*.ts")

async function goLive(
  asPresenter: ReturnType<ReturnType<typeof convexTest>["withIdentity"]>,
  title: string
) {
  const { deckId } = await asPresenter.mutation(api.decks.create, { title })
  const { sessionId } = await asPresenter.mutation(api.liveSessions.goLive, {
    deckId,
    deckTitle: title,
    markdown: "# One",
    slideCount: 1,
    activeSlideIndex: 0,
  })
  return sessionId
}

async function setup() {
  const t = convexTest(schema, modules)
  const asPresenter = t.withIdentity({ subject: "presenter" })
  const asStudent = t.withIdentity({ subject: "student" })
  const sessionId = await goLive(asPresenter, "Algebra")
  return { t, asPresenter, asStudent, sessionId }
}

afterEach(() => {
  vi.useRealTimers()
})

describe("players.myActiveSession", () => {
  test("is null before the student has joined anything", async () => {
    const { asStudent } = await setup()
    await expect(
      asStudent.query(api.players.myActiveSession, {})
    ).resolves.toBeNull()
  })

  test("returns the live session and name the student joined with", async () => {
    const { asStudent, sessionId } = await setup()
    await asStudent.mutation(api.players.join, { sessionId, name: "Ada" })
    await expect(
      asStudent.query(api.players.myActiveSession, {})
    ).resolves.toEqual({ sessionId, name: "Ada" })
  })

  test("only sees the caller's own player rows", async () => {
    const { t, asStudent, sessionId } = await setup()
    await asStudent.mutation(api.players.join, { sessionId, name: "Ada" })
    const asOther = t.withIdentity({ subject: "other" })
    await expect(
      asOther.query(api.players.myActiveSession, {})
    ).resolves.toBeNull()
  })

  test("skips sessions the presenter has ended", async () => {
    const { asPresenter, asStudent, sessionId } = await setup()
    await asStudent.mutation(api.players.join, { sessionId, name: "Ada" })
    await asPresenter.mutation(api.liveSessions.end, { sessionId })
    await expect(
      asStudent.query(api.players.myActiveSession, {})
    ).resolves.toBeNull()
  })

  test("falls back to an older session that is still live", async () => {
    const { asPresenter, asStudent, sessionId } = await setup()
    await asStudent.mutation(api.players.join, { sessionId, name: "Ada" })
    const later = await goLive(asPresenter, "Geometry")
    await asStudent.mutation(api.players.join, {
      sessionId: later,
      name: "Ada G",
    })
    await expect(
      asStudent.query(api.players.myActiveSession, {})
    ).resolves.toEqual({ sessionId: later, name: "Ada G" })

    await asPresenter.mutation(api.liveSessions.end, { sessionId: later })
    await expect(
      asStudent.query(api.players.myActiveSession, {})
    ).resolves.toEqual({ sessionId, name: "Ada" })
  })

  test("does not rejoin a student the presenter kicked", async () => {
    const { asPresenter, asStudent, sessionId } = await setup()
    await asStudent.mutation(api.players.join, { sessionId, name: "Ada" })
    const [player] = await asPresenter.query(api.players.list, { sessionId })
    await asPresenter.mutation(api.players.kick, {
      sessionId,
      targetUid: player.uid,
    })
    await expect(
      asStudent.query(api.players.myActiveSession, {})
    ).resolves.toBeNull()
  })

  test("skips sessions idle past the join-code window", async () => {
    vi.useFakeTimers()
    const { asStudent, sessionId } = await setup()
    await asStudent.mutation(api.players.join, { sessionId, name: "Ada" })
    vi.setSystemTime(Date.now() + JOIN_CODE_TTL_SECONDS * 1000 + 1)
    await expect(
      asStudent.query(api.players.myActiveSession, {})
    ).resolves.toBeNull()
  })
})

describe("players.me and players.nameTaken", () => {
  test("me returns only the caller's row, and null once kicked", async () => {
    const { t, asPresenter, asStudent, sessionId } = await setup()
    const asOther = t.withIdentity({ subject: "other" })
    await asStudent.mutation(api.players.join, { sessionId, name: "Ada" })
    await asOther.mutation(api.players.join, { sessionId, name: "Bo" })
    await expect(
      asStudent.query(api.players.me, { sessionId })
    ).resolves.toMatchObject({ uid: "https://convex.test|student", name: "Ada" })
    await asPresenter.mutation(api.players.kick, {
      sessionId,
      targetUid: "https://convex.test|student",
    })
    await expect(asStudent.query(api.players.me, { sessionId })).resolves.toBeNull()
    await expect(
      asOther.query(api.players.me, { sessionId })
    ).resolves.toMatchObject({ name: "Bo" })
  })

  test("nameTaken ignores case and the caller's own name", async () => {
    const { t, asStudent, sessionId } = await setup()
    const asOther = t.withIdentity({ subject: "other" })
    await asStudent.mutation(api.players.join, { sessionId, name: "Ada" })
    await expect(
      asOther.query(api.players.nameTaken, { sessionId, name: " ada " })
    ).resolves.toBe(true)
    await expect(
      asStudent.query(api.players.nameTaken, { sessionId, name: "Ada" })
    ).resolves.toBe(false)
    await expect(
      asOther.query(api.players.nameTaken, { sessionId, name: "Bo" })
    ).resolves.toBe(false)
  })
})
