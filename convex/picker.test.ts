/// <reference types="vite/client" />
// @vitest-environment edge-runtime
import { convexTest } from "convex-test"
import { describe, expect, test } from "vitest"

import { api } from "./_generated/api"
import schema from "./schema"

const modules = import.meta.glob("./**/*.ts")

async function setup(studentCount = 3) {
  const t = convexTest(schema, modules)
  const asPresenter = t.withIdentity({ subject: "presenter" })
  const { deckId } = await asPresenter.mutation(api.decks.create, {
    title: "Algebra",
  })
  const { sessionId } = await asPresenter.mutation(api.liveSessions.goLive, {
    deckId,
    deckTitle: "Algebra",
    markdown: "# One",
    slideCount: 1,
    activeSlideIndex: 0,
  })
  const students = []
  for (let i = 0; i < studentCount; i++) {
    const as = t.withIdentity({ subject: `student-${i}` })
    await as.mutation(api.players.join, { sessionId, name: `S${i}` })
    students.push(as)
  }
  return { t, asPresenter, sessionId, students }
}

describe("fair picker", () => {
  test("everyone is picked once before anyone is picked twice", async () => {
    const { asPresenter, sessionId } = await setup(4)
    const seen = new Set<string>()
    for (let i = 0; i < 4; i++) {
      const uid = await asPresenter.mutation(api.picker.draw, { sessionId })
      expect(uid).not.toBeNull()
      expect(seen.has(uid!)).toBe(false)
      seen.add(uid!)
      await asPresenter.mutation(api.picker.resolve, {
        sessionId,
        picked: true,
      })
    }
    const roster = await asPresenter.query(api.picker.roster, { sessionId })
    expect(roster.every((r) => r.count === 1)).toBe(true)
  })

  test("a skipped student is not redrawn in the same round", async () => {
    const { asPresenter, sessionId } = await setup(3)
    const first = await asPresenter.mutation(api.picker.draw, { sessionId })
    await asPresenter.mutation(api.picker.resolve, { sessionId, picked: false })
    const second = await asPresenter.mutation(api.picker.draw, { sessionId })
    expect(second).not.toBe(first)
    await asPresenter.mutation(api.picker.resolve, { sessionId, picked: false })
    const third = await asPresenter.mutation(api.picker.draw, { sessionId })
    expect(new Set([first, second, third]).size).toBe(3)
  })

  test("didn't pick does not count toward fairness", async () => {
    const { asPresenter, sessionId } = await setup(2)
    await asPresenter.mutation(api.picker.draw, { sessionId })
    await asPresenter.mutation(api.picker.resolve, { sessionId, picked: false })
    const roster = await asPresenter.query(api.picker.roster, { sessionId })
    expect(roster.every((r) => r.count === 0)).toBe(true)
  })

  test("only the presenter can draw or read the roster", async () => {
    const { students, sessionId } = await setup(2)
    await expect(
      students[0].mutation(api.picker.draw, { sessionId })
    ).rejects.toThrow()
    await expect(
      students[0].query(api.picker.roster, { sessionId })
    ).rejects.toThrow()
  })

  test("resetCounts clears history", async () => {
    const { asPresenter, sessionId } = await setup(2)
    await asPresenter.mutation(api.picker.draw, { sessionId })
    await asPresenter.mutation(api.picker.resolve, { sessionId, picked: true })
    await asPresenter.mutation(api.picker.resetCounts, { sessionId })
    const roster = await asPresenter.query(api.picker.roster, { sessionId })
    expect(roster.every((r) => r.count === 0)).toBe(true)
  })
})

describe("required full names", () => {
  test("join is refused until a full name is saved", async () => {
    const { asPresenter, sessionId, t } = await setup(0)
    await asPresenter.mutation(api.liveSessions.setRequireFullNames, {
      sessionId,
      required: true,
    })
    const student = t.withIdentity({ subject: "late" })
    await expect(
      student.mutation(api.players.join, { sessionId, name: "Late" })
    ).rejects.toThrow()
    await student.mutation(api.studentNames.setMine, {
      fullName: "Nguyễn Văn An",
    })
    await student.mutation(api.players.join, { sessionId, name: "Late" })
    const roster = await asPresenter.query(api.picker.roster, { sessionId })
    expect(roster[0].fullName).toBe("Nguyễn Văn An")
  })

  test("setMine rejects a one-word name", async () => {
    const { t } = await setup(0)
    await expect(
      t.withIdentity({ subject: "x" }).mutation(api.studentNames.setMine, {
        fullName: "An",
      })
    ).rejects.toThrow()
  })
})
