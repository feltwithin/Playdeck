/** "Continue" ordering and item picking (engine.md §4–5). */

import type { CourseSettings } from "../../../features/dojo/content/settings"

import { retrievability } from "./fsrs"
import { mean } from "./grid"
import { guessFloor, pCorrect } from "./irt"
import { mulberry32, pickOne, seedFrom } from "./random"
import { EXAM_FOCUS_MS, type ExamWindow, kpReviewDueMs } from "./retention"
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
  exams: readonly ExamWindow[]
  nowMs: number
  settings: Pick<CourseSettings, "fsrsRequestRetention" | "recallThreshold">
  /** The KP of the student's latest attempts and how many in a row (skips excluded). */
  streak?: { kpId: string; count: number }
  /** Modes of the latest graded attempts in the course, newest first. */
  recentModes?: readonly Mode[]
  /** Breaks ties when rotating, e.g. `${uid}:${nowMs}`. */
  seed?: string
}

const RECENT_LEARNING_MS = 7 * DAY_MS
/** Items in a row on one KP before practice rotates to another (engine.md §4). */
export const INTERLEAVE_RUN = 2
/** Unpassed KPs practised side by side; frontier KPs open until this many. */
export const MAX_OPEN_KPS = 3
/** Non-urgent reviews in a row before a practice item (engine.md §4). */
export const REVIEW_RUN = 2

/** engine.md §4: the first match wins. Pending lessons are never forced. */
export function nextActivity(input: NextActivityInput): Activity {
  const { nowMs, states, cards } = input
  if (input.served) return { kind: "served", ...input.served }
  const base = input.settings.fsrsRequestRetention
  const reviewDue = (kp: EngineKp) =>
    kpReviewDueMs(
      kp,
      states.get(kp.id)?.status,
      cards.get(kp.id),
      input.exams,
      nowMs,
      base
    )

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
  // decides rule R (two misses in a row), it doesn't schedule: FSRS puts the
  // card hours out after an `Again`, and the second miss must fire R promptly.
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

  // Due reviews (FSRS, exam-aware). Urgent ones (fading below the recall
  // cutoff, or in an exam soon) go first; the rest interleave with practice.
  const due = enabled
    .filter((kp) => (reviewDue(kp) ?? Infinity) <= nowMs)
    .map((kp) => {
      const r = retrievability(cards.get(kp.id), nowMs, base)
      const soon = inExamSoon(kp)
      return { kp, r, soon, urgent: soon || r < input.settings.recallThreshold }
    })
    .sort(
      (a, b) =>
        Number(b.urgent) - Number(a.urgent) ||
        Number(b.soon) - Number(a.soon) ||
        a.r - b.r
    )
  if (due.length > 0 && due[0].urgent) {
    return { kind: "review", kpId: due[0].kp.id }
  }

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

  type Why = "relearning" | "learning" | "frontier"
  const pool: { kp: EngineKp; why: Why }[] = [
    ...byRecent((s) => s.status === "relearning").map(({ kp }) => ({
      kp,
      why: "relearning" as const,
    })),
    ...byRecent(
      (s) => s.status === "learning" || s.status === "needs_lesson",
      RECENT_LEARNING_MS
    ).map(({ kp }) => ({ kp, why: "learning" as const })),
  ]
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
  for (const kp of frontier) {
    if (pool.length >= MAX_OPEN_KPS) break
    pool.push({ kp, why: "frontier" })
  }

  const recent = input.recentModes ?? []
  const reviewRun =
    recent.length >= REVIEW_RUN &&
    recent.slice(0, REVIEW_RUN).every((m) => m === "review")
  if (due.length > 0 && (pool.length === 0 || !reviewRun)) {
    return { kind: "review", kpId: due[0].kp.id }
  }

  if (pool.length > 0) {
    const pick = choosePracticeKp(
      pool,
      input.streak,
      enabled.find((k) => k.id === input.streak?.kpId)?.topicId,
      input.seed ?? `${nowMs}`
    )
    return { kind: "practice", kpId: pick.kp.id, why: pick.why }
  }

  const nextDue = enabled
    .map(reviewDue)
    .filter((d): d is number => d !== undefined)
  return nextDue.length > 0
    ? { kind: "caught_up", nextReviewMs: Math.min(...nextDue) }
    : { kind: "caught_up" }
}

/**
 * Interleaving (engine.md §4): stay on the streak KP for `INTERLEAVE_RUN`
 * items, then rotate. Relearning comes first, then a KP from another topic,
 * then any other open KP, chosen at random.
 */
function choosePracticeKp<T extends { kp: EngineKp; why: string }>(
  pool: readonly T[],
  streak: NextActivityInput["streak"],
  streakTopicId: string | undefined,
  seed: string
): T {
  const current = streak && pool.find((p) => p.kp.id === streak.kpId)
  if (current && streak.count < INTERLEAVE_RUN) return current
  if (!streak) return pool[0]
  const others = pool.filter((p) => p.kp.id !== streak.kpId)
  if (others.length === 0) return current ?? pool[0]
  const relearning = others.filter((p) => p.why === "relearning")
  if (relearning.length > 0) return relearning[0]
  const elsewhere = others.filter((p) => p.kp.topicId !== streakTopicId)
  return pickOne(
    mulberry32(seedFrom(seed)),
    elsewhere.length > 0 ? elsewhere : others
  )
}
