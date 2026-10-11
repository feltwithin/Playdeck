/**
 * Foundation-probe item picking (engine.md §4a). There is no placement: the
 * engine finds a student's level from practice, reviews and routing.
 */

import { mulberry32, pickOne, seedFrom } from "./random"
import type { EngineItem } from "./types"

/**
 * A probe item: one near the KP's pass difficulty. Avoids items already asked.
 */
export function pickProbeItem(
  items: readonly EngineItem[],
  passB: number,
  askedItemIds: ReadonlySet<string>,
  seed: string
): EngineItem | null {
  const fresh = items.filter((i) => !askedItemIds.has(i.id))
  const pool = fresh.length > 0 ? fresh : items
  if (pool.length === 0) return null
  const sorted = [...pool].sort(
    (a, b) =>
      Math.abs(a.b - passB) - Math.abs(b.b - passB) || (a.id < b.id ? -1 : 1)
  )
  return pickOne(mulberry32(seedFrom(seed)), sorted.slice(0, 3))
}
