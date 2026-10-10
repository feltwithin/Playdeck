import { describe, expect, test } from "vitest"

import { DEFAULT_COURSE_SETTINGS } from "../../../features/dojo/content/settings"

import { initCard } from "./fsrs"
import { discreteNormal } from "./grid"
import { guessFloor, pCorrect } from "./irt"
import { nextActivity, pickItem, type PickInput } from "./select"
import { syntheticBank } from "./simulate"
import type { EngineKp, KpModel } from "./types"
import { initialModel } from "./update"

const NOW = Date.UTC(2026, 9, 10, 9)
const DAY_MS = 24 * 60 * 60 * 1000
const settings = DEFAULT_COURSE_SETTINGS
const items = syntheticBank()

const pick = (over: Partial<PickInput> = {}) =>
  pickItem({
    items,
    model: initialModel(),
    mode: "practice",
    settings,
    attempts: [],
    exposedKeys: new Set(),
    nowMs: NOW,
    seed: "u:1",
    ...over,
  })!

/** P(correct) at the prior mean θ̂ = 0. */
const pAtPrior = (i: (typeof items)[number]) =>
  pCorrect(0, i.b, guessFloor(i.format))

describe("pickItem", () => {
  test("picks near the target success rate", () => {
    const { item, targetP } = pick()
    expect(targetP).toBe(0.7)
    expect(Math.abs(pAtPrior(item) - 0.7)).toBeLessThan(0.15)
  })

  test("post-lesson and review targets are easier", () => {
    expect(
      pick({ model: { ...initialModel(), easyRemaining: 2 } }).targetP
    ).toBe(0.8)
    expect(pick({ mode: "review" }).targetP).toBe(0.85)
  })

  test("a stronger student gets harder items", () => {
    const strong = { ...initialModel(), posterior: discreteNormal(2, 0.3) }
    expect(pick({ model: strong }).item.b).toBeGreaterThan(pick().item.b)
  })

  test("deterministic for a seed, and varies across seeds", () => {
    expect(pick({ seed: "x" })).toEqual(pick({ seed: "x" }))
    const ids = new Set(
      Array.from({ length: 30 }, (_, i) => pick({ seed: `s${i}` }).item.id)
    )
    expect(ids.size).toBeGreaterThan(1)
    expect(ids.size).toBeLessThanOrEqual(3)
  })

  test("skips items attempted in the last 30 days", () => {
    const recent = items.map((i) => ({ itemId: i.id, atMs: NOW - DAY_MS }))
    const keep = recent.filter((a) => a.itemId !== "item-24")
    expect(pick({ attempts: keep }).item.id).toBe("item-24")
  })

  test("falls back to items older than 3 days, then any item", () => {
    const attempts = items.map((i) => ({
      itemId: i.id,
      atMs: i.id === "item-0" ? NOW - 10 * DAY_MS : NOW - DAY_MS,
    }))
    expect(pick({ attempts }).item.id).toBe("item-0")
    const all = items.map((i) => ({ itemId: i.id, atMs: NOW - 60_000 }))
    expect(pick({ attempts: all })).toBeDefined()
  })

  test("avoids lesson-exposed items unless that leaves fewer than 3", () => {
    const exposed = new Set(items.slice(0, 23).map((i) => i.key))
    const few = pick({ exposedKeys: exposed })
    expect(few).toBeDefined()
    const some = new Set(["item-5", "item-6", "item-7", "item-8", "item-9"])
    for (let i = 0; i < 20; i++) {
      expect(
        some.has(pick({ exposedKeys: some, seed: `e${i}` }).item.key)
      ).toBe(false)
    }
  })

  test("empty KP returns null", () => {
    expect(pickItem({ ...({} as PickInput), items: [] })).toBeNull()
  })
})

describe("nextActivity", () => {
  const kp = (
    id: string,
    topicOrder: number,
    order: number,
    prereqs: string[] = []
  ): EngineKp => ({
    id,
    topicId: `t${topicOrder}`,
    prerequisiteIds: prereqs,
    entryB: -1,
    passB: 0,
    enabled: true,
    order,
    topicOrder,
  })
  const kps = [kp("a", 0, 0), kp("b", 0, 1, ["a"]), kp("c", 1, 0)]
  const base = {
    kps,
    states: new Map<string, KpModel>(),
    cards: new Map(),
    exams: [],
    nowMs: NOW,
    settings,
  }
  const state = (
    status: KpModel["status"],
    lastAttemptMs?: number
  ): KpModel => ({
    ...initialModel(),
    status,
    lastAttemptMs,
  })

  test("served item first", () => {
    expect(
      nextActivity({ ...base, served: { kpId: "c", itemId: "i" } })
    ).toEqual({
      kind: "served",
      kpId: "c",
      itemId: "i",
    })
  })

  test("due reviews before everything else; exam topics first", () => {
    const due = initCard(NOW - 30 * DAY_MS, settings.fsrsRequestRetention)
    const cards = new Map([
      ["a", due],
      ["c", { ...due, dueMs: NOW - 1 }],
    ])
    const states = new Map([
      ["a", state("passed")],
      ["c", state("passed")],
      ["b", state("relearning", NOW)],
    ])
    expect(nextActivity({ ...base, cards, states }).kind).toBe("review")
    const exams = [{ dateMs: NOW + 3 * DAY_MS, topicIds: ["t1"] }]
    expect(nextActivity({ ...base, cards, states, exams })).toEqual({
      kind: "review",
      kpId: "c",
    })
  })

  test("relearning, then recent learning, then the frontier", () => {
    const states = new Map([
      ["a", state("passed")],
      ["b", state("learning", NOW - DAY_MS)],
    ])
    expect(nextActivity({ ...base, states })).toMatchObject({
      kpId: "b",
      why: "learning",
    })

    states.set("c", state("relearning", NOW - 2 * DAY_MS))
    expect(nextActivity({ ...base, states })).toMatchObject({
      kpId: "c",
      why: "relearning",
    })

    const stale = new Map([["b", state("learning", NOW - 8 * DAY_MS)]])
    expect(nextActivity({ ...base, states: stale })).toMatchObject({
      kpId: "a",
      why: "frontier",
    })
  })

  test("frontier needs passed prerequisites and prefers exam topics", () => {
    expect(nextActivity(base)).toMatchObject({ kpId: "a", why: "frontier" })
    const exams = [{ dateMs: NOW + 30 * DAY_MS, topicIds: ["t1"] }]
    expect(nextActivity({ ...base, exams })).toMatchObject({ kpId: "c" })
  })

  test("disabled KPs are skipped; all done → caught up with next due", () => {
    const card = initCard(NOW, settings.fsrsRequestRetention)
    const states = new Map(kps.map((k) => [k.id, state("passed")]))
    const cards = new Map([["a", card]])
    expect(nextActivity({ ...base, states, cards })).toEqual({
      kind: "caught_up",
      nextReviewMs: card.dueMs,
    })
    const off = kps.map((k) => ({ ...k, enabled: false }))
    expect(nextActivity({ ...base, kps: off })).toEqual({ kind: "caught_up" })
  })
})
