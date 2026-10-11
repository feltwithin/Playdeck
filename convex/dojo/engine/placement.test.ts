import { describe, expect, test } from "vitest"

import { ancestorsOf, descendantsOf, implicitReviews, inferredCredit } from "./credit"
import {
  nextProbe,
  PLACEMENT_MAX_ITEMS,
  pickPlacementItem,
  resolvePlacement,
  type PlacementAnswer,
} from "./placement"
import type { EngineItem, EngineKp } from "./types"

/** A chain k0 → k1 → … → k(n-1), each building on the one before. */
function chain(n: number): Map<string, EngineKp> {
  const kps = new Map<string, EngineKp>()
  for (let i = 0; i < n; i++) {
    kps.set(`k${i}`, {
      id: `k${i}`,
      topicId: "t",
      prerequisiteIds: i === 0 ? [] : [`k${i - 1}`],
      entryB: -1,
      passB: 0,
      enabled: true,
      order: i,
      topicOrder: 0,
    })
  }
  return kps
}

/** Two roots a, b; c builds on both; d builds on c. */
function diamond(): Map<string, EngineKp> {
  const kp = (id: string, prerequisiteIds: string[], order: number): EngineKp => ({
    id,
    topicId: "t",
    prerequisiteIds,
    entryB: -1,
    passB: 0,
    enabled: true,
    order,
    topicOrder: 0,
  })
  return new Map([
    ["a", kp("a", [], 0)],
    ["b", kp("b", [], 1)],
    ["c", kp("c", ["a", "b"], 2)],
    ["d", kp("d", ["c"], 3)],
  ])
}

describe("graph", () => {
  test("ancestors and descendants are transitive", () => {
    const kps = diamond()
    expect([...ancestorsOf("d", kps)].sort()).toEqual(["a", "b", "c"])
    expect([...descendantsOf("a", kps)].sort()).toEqual(["c", "d"])
    expect(ancestorsOf("a", kps).size).toBe(0)
  })

  test("inferred credit skips KPs with real evidence of a gap", () => {
    const kps = diamond()
    const states = new Map([
      ["a", { status: "needs_lesson" as const }],
      ["b", { status: "learning" as const }],
    ])
    expect(inferredCredit(["d"], kps, states).sort()).toEqual(["b", "c"])
    expect(inferredCredit(["c"], kps, states, true).sort()).toEqual(["b", "c"])
  })

  test("implicit reviews are the due, passed ancestors", () => {
    const kps = diamond()
    const states = new Map([
      ["a", { status: "passed" as const }],
      ["b", { status: "passed" as const }],
      ["c", { status: "learning" as const }],
    ])
    const cards = new Map([
      ["a", { dueMs: 100 }],
      ["b", { dueMs: 300 }],
    ])
    expect(implicitReviews("d", kps, states, cards, 200)).toEqual(["a"])
  })
})

describe("placement", () => {
  test("a correct answer places the KP and everything below it", () => {
    const { known, unknown } = resolvePlacement(chain(5), [
      { kpId: "k2", correct: true },
    ])
    expect([...known].sort()).toEqual(["k0", "k1", "k2"])
    expect(unknown.size).toBe(0)
  })

  test("a direct wrong answer beats what a later correct one implies", () => {
    const { known, unknown } = resolvePlacement(chain(5), [
      { kpId: "k1", correct: false },
      { kpId: "k3", correct: true },
    ])
    expect(known.has("k3")).toBe(true)
    expect(known.has("k1")).toBe(false)
    expect(unknown.has("k1")).toBe(true)
    // k2 is implied both ways: unknown.
    expect(unknown.has("k2")).toBe(true)
  })

  test("the first probe splits a chain near the middle", () => {
    const kps = chain(15)
    const first = nextProbe(kps, new Set(kps.keys()), [])
    expect(first).toBe("k7")
  })

  test("binary search finds a chain boundary in a few questions", () => {
    const kps = chain(40)
    const all = new Set(kps.keys())
    for (const boundary of [0, 1, 13, 27, 39, 40]) {
      // The student knows k0 … k(boundary-1).
      const answers: PlacementAnswer[] = []
      let probe = nextProbe(kps, all, answers)
      while (probe !== null) {
        answers.push({ kpId: probe, correct: Number(probe.slice(1)) < boundary })
        probe = nextProbe(kps, all, answers)
      }
      expect(answers.length).toBeLessThanOrEqual(7)
      const { known, unknown } = resolvePlacement(kps, answers)
      expect(known.size).toBe(boundary)
      expect(unknown.size).toBe(40 - boundary)
    }
  })

  test("stops at the item cap and only probes probeable KPs", () => {
    const kps = new Map<string, EngineKp>()
    // Many unrelated roots: every answer resolves just one.
    for (let i = 0; i < 30; i++) {
      kps.set(`r${i}`, { ...chain(1).get("k0")!, id: `r${i}`, order: i })
    }
    const probeable = new Set(["r3", "r4"])
    const answers: PlacementAnswer[] = []
    let probe = nextProbe(kps, probeable, answers)
    while (probe !== null) {
      expect(probeable.has(probe)).toBe(true)
      answers.push({ kpId: probe, correct: true })
      probe = nextProbe(kps, probeable, answers)
    }
    expect(answers.length).toBe(2)

    const many: PlacementAnswer[] = Array.from(
      { length: PLACEMENT_MAX_ITEMS },
      (_, i) => ({ kpId: `r${i}`, correct: true })
    )
    expect(nextProbe(kps, new Set(kps.keys()), many)).toBeNull()
  })

  test("placement items sit near passB; test-out items are the hardest", () => {
    const items: EngineItem[] = [-2, -1, 0, 0.2, 1, 2, 3].map((b, i) => ({
      id: `i${i}`,
      key: `i${i}`,
      kpId: "k",
      b,
      format: "input",
    }))
    for (let s = 0; s < 10; s++) {
      const near = pickPlacementItem(items, 0, new Set(), false, `s${s}`)!
      expect(Math.abs(near.b)).toBeLessThanOrEqual(1)
      const hard = pickPlacementItem(items, 0, new Set(["i6"]), true, `s${s}`)!
      expect(hard.b).toBeGreaterThanOrEqual(0.2)
      expect(hard.id).not.toBe("i6")
    }
  })
})
