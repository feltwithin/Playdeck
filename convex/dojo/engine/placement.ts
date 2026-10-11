/**
 * "I know this" test-out and foundation-probe item picking (engine.md §4a).
 * There is no first-visit placement: the engine finds a student's level from
 * practice, reviews and routing.
 */

import { mulberry32, pickOne, seedFrom } from "./random"
import type { EngineItem } from "./types"

/** "I know this": correct answers in a row on the KP's harder items. */
export const TEST_OUT_ITEMS = 2

/**
 * A probe item: one near the KP's pass difficulty, or (for "I know this")
 * among its hardest. Avoids items already asked.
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
