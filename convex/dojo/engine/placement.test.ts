import { describe, expect, test } from "vitest"

import { ancestorsOf, descendantsOf, implicitReviews, inferredCredit } from "./credit"
import { pickPlacementItem } from "./placement"
import type { EngineItem, EngineKp } from "./types"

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

  test("implicit reviews are the ancestors whose review is due", () => {
    const kps = diamond()
    // c isn't reviewed (undefined: not passed); b isn't due yet.
    const due = new Map([
      ["a", 100],
      ["b", 300],
    ])
    expect(implicitReviews("d", kps, (id) => due.get(id), 200)).toEqual(["a"])
  })
})

describe("probe items", () => {
  test("probe items sit near passB; test-out items are the hardest", () => {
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
