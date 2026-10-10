/** "Continue" ordering and item picking (engine.md §4–5). */

import type { CourseSettings } from "../../../features/dojo/content/settings"

import { retrievability } from "./fsrs"
import { mean } from "./grid"
import { guessFloor, pCorrect } from "./irt"
import { mulberry32, pickOne, seedFrom } from "./random"
import type { EngineItem, EngineKp, KpModel, Mode, StoredCard } from "./types"

const DAY_MS = 24 * 60 * 60 * 1000
const REVIEW_TARGET = 0.85
const NO_REPEAT_MS = 30 * DAY_MS
const FALLBACK_REPEAT_MS = 3 * DAY_MS
const MIN_UNEXPOSED = 3
const TOP_K = 3
const MAX_MISS = 0.15
const RECENT_EXCLUDE = 5

export function targetSuccess(
  model: KpModel,
  mode: Mode,
  settings: Pick<CourseSettings, "targetSuccess" | "postLessonTargetSuccess">
): number {
  if (model.easyRemaining > 0) return settings.postLessonTargetSuccess
  if (mode === "review") return REVIEW_TARGET
  return settings.targetSuccess
}

export type PickInput = {
  /** Active items of the KP. */
  items: readonly EngineItem[]
  model: KpModel
  mode: Mode
  /** Effective (teacher override applied). */
  settings: Pick<CourseSettings, "targetSuccess" | "postLessonTargetSuccess">
  /** This student's attempts in the KP (any window; older ones are ignored). */
  attempts: readonly { itemId: string; atMs: number }[]
  /** Item/check keys the student saw in lessons (dojoExposures). */
  exposedKeys: ReadonlySet<string>
  nowMs: number
  /** e.g. `${uid}:${servedAtMs}`. */
  seed: string
}

export function pickItem(
  input: PickInput
): { item: EngineItem; targetP: number } | null {
  const { items, nowMs } = input
  if (items.length === 0) return null

  const lastSeen = new Map<string, number>()
  for (const a of input.attempts) {
    lastSeen.set(
      a.itemId,
      Math.max(lastSeen.get(a.itemId) ?? -Infinity, a.atMs)
    )
  }
  const seenWithin = (item: EngineItem, ms: number) =>
    (lastSeen.get(item.id) ?? -Infinity) > nowMs - ms

  let candidates = items.filter((i) => !seenWithin(i, NO_REPEAT_MS))
  const unexposed = candidates.filter((i) => !input.exposedKeys.has(i.key))
  if (unexposed.length >= MIN_UNEXPOSED) candidates = unexposed
  if (candidates.length === 0) {
    candidates = items.filter((i) => !seenWithin(i, FALLBACK_REPEAT_MS))
  }
  if (candidates.length === 0) candidates = [...items]

  const targetP = targetSuccess(input.model, input.mode, input.settings)
  const theta = mean(input.model.posterior)
  const score = (list: readonly EngineItem[]) =>
    list
      .map((item) => ({
        item,
        score: Math.abs(
          pCorrect(theta, item.b, guessFloor(item.format)) - targetP
        ),
      }))
      .sort((a, b) => a.score - b.score || (a.item.id < b.item.id ? -1 : 1))
  let scored = score(candidates)
  if (scored[0].score > MAX_MISS) {
    // Every unseen item is far off target: repeat an on-target item instead,
    // avoiding the student's most recent ones (spikes/simulation.md, proposal A).
    const recent = new Set(
      [...input.attempts]
        .sort((a, b) => b.atMs - a.atMs)
        .map((a) => a.itemId)
        .filter((id, i, ids) => ids.indexOf(id) === i)
        .slice(0, RECENT_EXCLUDE)
    )
    const repeats = items.filter((i) => !recent.has(i.id))
    scored = score(repeats.length > 0 ? repeats : items)
  }
  const best = scored.slice(0, TOP_K)
  const rng = mulberry32(seedFrom(input.seed))
  return { item: pickOne(rng, best).item, targetP }
}

export type Activity =
  | { kind: "served"; kpId: string; itemId: string }
  | { kind: "review"; kpId: string }
  | {
      kind: "practice"
      kpId: string
      why: "relearning" | "learning" | "frontier"
    }
  | { kind: "caught_up"; nextReviewMs?: number }

export type NextActivityInput = {
  served?: { kpId: string; itemId: string }
  /** Every KP of the course view (disabled ones flagged). */
  kps: readonly EngineKp[]
  states: ReadonlyMap<string, KpModel>
  cards: ReadonlyMap<string, StoredCard>
  /** The student's exams (union over classes). */
  exams: readonly { dateMs: number; topicIds: readonly string[] }[]
  nowMs: number
  settings: Pick<CourseSettings, "fsrsRequestRetention">
}

const EXAM_FOCUS_MS = 14 * DAY_MS
const RECENT_LEARNING_MS = 7 * DAY_MS

/** engine.md §4: the first match wins. Pending lessons are never forced. */
export function nextActivity(input: NextActivityInput): Activity {
  const { nowMs, states, cards } = input
  if (input.served) return { kind: "served", ...input.served }

  const enabled = input.kps.filter((k) => k.enabled)
  const upcoming = [...input.exams]
    .filter((e) => e.dateMs >= nowMs)
    .sort((a, b) => a.dateMs - b.dateMs)
  const examRank = (kp: EngineKp) => {
    const i = upcoming.findIndex((e) => e.topicIds.includes(kp.topicId))
    return i === -1 ? Infinity : i
  }
  const inExamSoon = (kp: EngineKp) =>
    upcoming.some(
      (e) =>
        e.dateMs <= nowMs + EXAM_FOCUS_MS && e.topicIds.includes(kp.topicId)
    )

  // One more review item right after an incorrect review (engine.md §9). It
  // follows the model, not the card's due date: a short-term `Again` step
  // isn't due for a minute, and the second miss must fire rule R promptly.
  const followUp = enabled
    .map((kp) => ({ kp, s: states.get(kp.id) }))
    .filter(
      ({ s }) =>
        s !== undefined &&
        s.status === "passed" &&
        s.consecutiveReviewIncorrect >= 1
    )
    .sort((a, b) => (b.s!.lastAttemptMs ?? 0) - (a.s!.lastAttemptMs ?? 0))
  if (followUp.length > 0) return { kind: "review", kpId: followUp[0].kp.id }

  const due = enabled
    .filter((kp) => {
      const card = cards.get(kp.id)
      return card !== undefined && card.dueMs <= nowMs
    })
    .map((kp) => ({
      kp,
      soon: inExamSoon(kp) ? 0 : 1,
      r: retrievability(
        cards.get(kp.id),
        nowMs,
        input.settings.fsrsRequestRetention
      ),
    }))
    .sort((a, b) => a.soon - b.soon || a.r - b.r)
  if (due.length > 0) return { kind: "review", kpId: due[0].kp.id }

  const byRecent = (status: (s: KpModel) => boolean, withinMs = Infinity) =>
    enabled
      .map((kp) => ({ kp, s: states.get(kp.id) }))
      .filter(
        ({ s }) =>
          s !== undefined &&
          status(s) &&
          (s.lastAttemptMs ?? -Infinity) > nowMs - withinMs
      )
      .sort((a, b) => (b.s!.lastAttemptMs ?? 0) - (a.s!.lastAttemptMs ?? 0))

  const relearning = byRecent((s) => s.status === "relearning")
  if (relearning.length > 0) {
    return { kind: "practice", kpId: relearning[0].kp.id, why: "relearning" }
  }
  const learning = byRecent(
    (s) => s.status === "learning" || s.status === "needs_lesson",
    RECENT_LEARNING_MS
  )
  if (learning.length > 0) {
    return { kind: "practice", kpId: learning[0].kp.id, why: "learning" }
  }

  const frontier = enabled
    .filter(
      (kp) =>
        !states.has(kp.id) &&
        kp.prerequisiteIds.every((p) => states.get(p)?.status === "passed")
    )
    .sort(
      (a, b) =>
        examRank(a) - examRank(b) ||
        a.topicOrder - b.topicOrder ||
        a.order - b.order
    )
  if (frontier.length > 0) {
    return { kind: "practice", kpId: frontier[0].id, why: "frontier" }
  }

  const nextDue = enabled
    .map((kp) => cards.get(kp.id)?.dueMs)
    .filter((d): d is number => d !== undefined)
  return nextDue.length > 0
    ? { kind: "caught_up", nextReviewMs: Math.min(...nextDue) }
    : { kind: "caught_up" }
}
