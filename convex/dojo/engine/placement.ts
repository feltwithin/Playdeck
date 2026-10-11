/**
 * Placement (engine.md §4a): a short probe that finds where a new student
 * stands in the course graph, so Continue starts at their frontier instead of
 * the roots. A correct answer places the KP and everything it builds on as
 * known; a wrong one places the KP and everything built on it as unknown.
 */

import { ancestorsOf, descendantsOf } from "./credit"
import { mulberry32, pickOne, seedFrom } from "./random"
import type { EngineItem, EngineKp } from "./types"

export const PLACEMENT_MAX_ITEMS = 12
/** "I know this": correct answers in a row on the KP's harder items. */
export const TEST_OUT_ITEMS = 2

export type PlacementAnswer = { kpId: string; correct: boolean }

type GraphKp = Pick<EngineKp, "id" | "prerequisiteIds" | "order" | "topicOrder">

/**
 * Known and unknown KPs from the answers so far. A direct answer beats what
 * other answers imply; a KP implied both ways counts as unknown.
 */
export function resolvePlacement(
  kps: ReadonlyMap<string, GraphKp>,
  answers: readonly PlacementAnswer[]
): { known: Set<string>; unknown: Set<string> } {
  const known = new Set<string>()
  const unknown = new Set<string>()
  for (const a of answers) {
    if (a.correct) {
      known.add(a.kpId)
      for (const id of ancestorsOf(a.kpId, kps)) known.add(id)
    } else {
      unknown.add(a.kpId)
      for (const id of descendantsOf(a.kpId, kps)) unknown.add(id)
    }
  }
  for (const id of unknown) known.delete(id)
  for (const a of answers) {
    if (a.correct) {
      unknown.delete(a.kpId)
      known.add(a.kpId)
    } else {
      known.delete(a.kpId)
      unknown.add(a.kpId)
    }
  }
  return { known, unknown }
}

/**
 * The next KP to probe, or null when placement is done. Picks the unresolved
 * KP that splits the unresolved graph most evenly (a binary search over the
 * DAG), preferring KPs later in the course on ties.
 *
 * `probeable` = the KPs that may be asked (enabled, with servable items);
 * resolution still flows through every KP of `kps`.
 */
export function nextProbe(
  kps: ReadonlyMap<string, GraphKp>,
  probeable: ReadonlySet<string>,
  answers: readonly PlacementAnswer[]
): string | null {
  if (answers.length >= PLACEMENT_MAX_ITEMS) return null
  const { known, unknown } = resolvePlacement(kps, answers)
  const unresolved = new Set(
    [...kps.keys()].filter((id) => !known.has(id) && !unknown.has(id))
  )
  const scored = [...unresolved]
    .filter((id) => probeable.has(id))
    .map((id) => {
      const up = [...ancestorsOf(id, kps)].filter((a) => unresolved.has(a))
      const down = [...descendantsOf(id, kps)].filter((d) => unresolved.has(d))
      // A correct answer resolves `up`, a wrong one `down`: balance the two.
      return { kp: kps.get(id)!, score: Math.min(up.length, down.length) + 1 }
    })
    .sort(
      (a, b) =>
        b.score - a.score ||
        b.kp.topicOrder - a.kp.topicOrder ||
        b.kp.order - a.kp.order ||
        (a.kp.id < b.kp.id ? -1 : 1)
    )
  return scored[0]?.kp.id ?? null
}

/**
 * A placement item: one near the KP's pass difficulty, or (for "I know
 * this") among its hardest. Avoids items already asked in this placement.
 */
export function pickPlacementItem(
  items: readonly EngineItem[],
  passB: number,
  askedItemIds: ReadonlySet<string>,
  testOut: boolean,
  seed: string
): EngineItem | null {
  const fresh = items.filter((i) => !askedItemIds.has(i.id))
  const pool = fresh.length > 0 ? fresh : items
  if (pool.length === 0) return null
  const sorted = [...pool].sort((a, b) =>
    testOut
      ? b.b - a.b || (a.id < b.id ? -1 : 1)
      : Math.abs(a.b - passB) - Math.abs(b.b - passB) || (a.id < b.id ? -1 : 1)
  )
  return pickOne(mulberry32(seedFrom(seed)), sorted.slice(0, 3))
}
