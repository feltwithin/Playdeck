import { describe, expect, test, vi } from "vitest"
import type { Db } from "jazz-tools"

import {
  endLiveSession,
  goLive,
  resolveJoinCode,
} from "@/features/live/live-session-mutations"
import { liveSessionById } from "@/features/live/refs"
import { setupSharedJazzServer } from "./test-jazz-server"

let db: Db

vi.setConfig({ testTimeout: 60000, hookTimeout: 120000 })

setupSharedJazzServer({
  setDb: (v) => {
    db = v
  },
  setSID: () => {},
})

const PRESENTER = crypto.randomUUID()

describe("goLive + join code", () => {
  test("goLive then resolveJoinCode returns that session", async () => {
    const deckId = crypto.randomUUID()
    const created = await goLive(
      db,
      PRESENTER,
      deckId,
      "Test",
      "# Hi\n\n---\n\n# Two",
      2,
      0,
    )
    expect(created.ok).toBe(true)
    if (!created.ok) return

    const row = await db.one(liveSessionById(created.sessionId))
    expect(row).toMatchObject({
      deckId,
      joinCode: created.code,
      status: "live",
    })

    const resolved = await resolveJoinCode(db, created.code)
    expect(resolved).toEqual({ ok: true, sessionId: created.sessionId })
  })

  test("second goLive for the same deck resumes the same session and code", async () => {
    const deckId = crypto.randomUUID()
    const first = await goLive(
      db,
      PRESENTER,
      deckId,
      "Test",
      "# Hi\n\n---\n\n# Two",
      2,
      0,
    )
    expect(first.ok).toBe(true)
    if (!first.ok) return

    const second = await goLive(
      db,
      PRESENTER,
      deckId,
      "Renamed",
      "# Hi\n\n---\n\n# Two\n\n---\n\n# Three",
      3,
      1,
    )
    expect(second.ok).toBe(true)
    if (!second.ok) return

    expect(second.sessionId).toBe(first.sessionId)
    expect(second.code).toBe(first.code)

    const row = await db.one(liveSessionById(first.sessionId))
    expect(row).toMatchObject({
      deckTitle: "Renamed",
      activeSlideIndex: 1,
      joinCode: first.code,
      status: "live",
    })
  })

  test("after endLive the code does not resolve; a new goLive may reuse it", async () => {
    const deckId = crypto.randomUUID()
    const created = await goLive(
      db,
      PRESENTER,
      deckId,
      "Test",
      "# Hi\n\n---\n\n# Two",
      2,
      0,
    )
    expect(created.ok).toBe(true)
    if (!created.ok) return

    await endLiveSession(db, created.sessionId)

    const gone = await resolveJoinCode(db, created.code)
    expect(gone).toEqual({ ok: false, error: "Not found" })

    const again = await goLive(
      db,
      PRESENTER,
      deckId,
      "Test",
      "# Hi\n\n---\n\n# Two",
      2,
      0,
    )
    expect(again.ok).toBe(true)
    if (!again.ok) return
    expect(again.sessionId).not.toBe(created.sessionId)
    const resolved = await resolveJoinCode(db, again.code)
    expect(resolved).toEqual({ ok: true, sessionId: again.sessionId })
  })

  test("two live sessions cannot share a code", async () => {
    const a = await goLive(
      db,
      PRESENTER,
      crypto.randomUUID(),
      "A",
      "# A\n\n---\n\n# A2",
      2,
      0,
    )
    expect(a.ok).toBe(true)
    if (!a.ok) return

    const otherPresenter = crypto.randomUUID()
    const b = await goLive(
      db,
      otherPresenter,
      crypto.randomUUID(),
      "B",
      "# B\n\n---\n\n# B2",
      2,
      0,
    )
    expect(b.ok).toBe(true)
    if (!b.ok) return

    expect(a.code).not.toBe(b.code)
  })

  test("goLive recovers when wait() fails after the write reached the edge", async () => {
    // Simulate Jazz Cloud dropping the socket after the exclusive write has
    // already settled at the authority: wait() rejects with a DOM Event, but
    // an edge read still sees the row — goLive must return ok with that code.
    // (Local-only recovery would hand students a code their replica cannot find.)
    const deckId = crypto.randomUUID()
    const wrapped = new Proxy(db, {
      get(target, prop, receiver) {
        if (prop === "exclusiveTransaction") {
          return async (...args: never[]) => {
            const res = await (
              target.exclusiveTransaction as (...a: never[]) => Promise<{
                wait: (...a: never[]) => Promise<unknown>
              }>
            )(...args)
            return {
              wait: () => Promise.reject(new Event("error")),
            }
          }
        }
        const value = Reflect.get(target, prop, receiver)
        return typeof value === "function"
          ? (value as (...a: never[]) => unknown).bind(target)
          : value
      },
    }) as Db

    const created = await goLive(
      wrapped,
      PRESENTER,
      deckId,
      "Test",
      "# Hi\n\n---\n\n# Two",
      2,
      0,
    )
    expect(created.ok).toBe(true)
    if (!created.ok) return

    const row = await db.one(liveSessionById(created.sessionId), {
      tier: "edge",
    })
    expect(row).toMatchObject({
      deckId,
      joinCode: created.code,
      status: "live",
    })
  })

  test("goLive does not recover from a local-only row after wait() fails", async () => {
    // Authority never saw the write: edge read returns null even though a
    // local-first row exists. Presenter must get the transport error, not a
    // code students cannot resolve.
    const deckId = crypto.randomUUID()
    const wrapped = new Proxy(db, {
      get(target, prop, receiver) {
        if (prop === "exclusiveTransaction") {
          return async () => ({
            wait: () => Promise.reject(new Event("error")),
          })
        }
        if (prop === "one") {
          const fn = Reflect.get(target, prop, receiver) as (
            ...a: never[]
          ) => Promise<unknown>
          return (query: unknown, options?: { tier?: string }) => {
            if (options?.tier === "edge") return Promise.resolve(null)
            return fn.call(target, query as never, options as never)
          }
        }
        const value = Reflect.get(target, prop, receiver)
        return typeof value === "function"
          ? (value as (...a: never[]) => unknown).bind(target)
          : value
      },
    }) as Db

    const created = await goLive(
      wrapped,
      PRESENTER,
      deckId,
      "Test",
      "# Hi\n\n---\n\n# Two",
      2,
      0,
    )
    expect(created.ok).toBe(false)
    if (created.ok) return
    expect(created.error).toMatch(/Lost connection|live server/i)
  })
})
