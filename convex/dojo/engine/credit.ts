/**
 * Implicit credit down the prerequisite graph (engine.md §4a). Passing a KP
 * says the student can do what it builds on; answering it correctly counts as
 * practice of those KPs too.
 */

import type { EngineKp, KpModel, StoredCard } from "./types"

/** Every KP `kpId` builds on, directly or not (not including itself). */
export function ancestorsOf(
  kpId: string,
  kps: ReadonlyMap<string, Pick<EngineKp, "prerequisiteIds">>
): Set<string> {
  const out = new Set<string>()
  const stack = [...(kps.get(kpId)?.prerequisiteIds ?? [])]
  while (stack.length > 0) {
    const id = stack.pop()!
    if (out.has(id) || id === kpId || !kps.has(id)) continue
    out.add(id)
    stack.push(...kps.get(id)!.prerequisiteIds)
  }
  return out
}

/** Every KP that builds on `kpId`, directly or not (not including itself). */
export function descendantsOf(
  kpId: string,
  kps: ReadonlyMap<string, Pick<EngineKp, "prerequisiteIds">>
): Set<string> {
  const dependents = new Map<string, string[]>()
  for (const [id, kp] of kps) {
    for (const p of kp.prerequisiteIds) {
      dependents.set(p, [...(dependents.get(p) ?? []), id])
    }
  }
  const out = new Set<string>()
  const stack = [...(dependents.get(kpId) ?? [])]
  while (stack.length > 0) {
    const id = stack.pop()!
    if (out.has(id) || id === kpId) continue
    out.add(id)
    stack.push(...(dependents.get(id) ?? []))
  }
  return out
}

/**
 * KPs that get an `inferred_pass` when the student passes (or places into)
 * `kpIds`: their ancestors that are not started or still plainly learning.
 * KPs with a pending lesson or a lapse keep their real state.
 */
export function inferredCredit(
  kpIds: Iterable<string>,
  kps: ReadonlyMap<string, Pick<EngineKp, "prerequisiteIds">>,
  states: ReadonlyMap<string, Pick<KpModel, "status">>,
  includeSelf = false
): string[] {
  const out = new Set<string>()
  for (const kpId of kpIds) {
    if (includeSelf) out.add(kpId)
    for (const a of ancestorsOf(kpId, kps)) out.add(a)
  }
  return [...out].filter((id) => {
    const status = states.get(id)?.status
    return status === undefined || status === "learning"
  })
}

/**
 * KPs whose review a correct answer on `kpId` stands in for: passed
 * ancestors whose card is due. They get an `implicit_review` instead of a
 * direct review item.
 */
export function implicitReviews(
  kpId: string,
  kps: ReadonlyMap<string, Pick<EngineKp, "prerequisiteIds">>,
  states: ReadonlyMap<string, Pick<KpModel, "status">>,
  cards: ReadonlyMap<string, Pick<StoredCard, "dueMs">>,
  nowMs: number
): string[] {
  return [...ancestorsOf(kpId, kps)].filter((id) => {
    const card = cards.get(id)
    return (
      states.get(id)?.status === "passed" &&
      card !== undefined &&
      card.dueMs <= nowMs
    )
  })
}
