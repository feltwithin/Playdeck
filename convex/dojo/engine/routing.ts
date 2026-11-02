/** Prerequisite routing and lesson choice (engine.md §7). */

import type { CourseSettings } from "../../../features/dojo/content/settings"

import { retrievability } from "./fsrs"
import type {
  EngineKp,
  EngineLesson,
  KpStatus,
  StoredCard,
  TriggerReason,
} from "./types"

const DAY_MS = 24 * 60 * 60 * 1000

/** Foundation questions asked for one trigger before routing falls back to lessons. */
export const MAX_PREREQ_PROBES = 3

export type Offer =
  | { kind: "lesson"; lessonId: string; kpId: string; reason: TriggerReason }
  /**
   * Ask one question on an unpassed prerequisite before offering a lesson.
   * `reason` is the trigger on `thenKpId`, kept for its lesson offer.
   */
  | { kind: "probe"; kpId: string; thenKpId: string; reason: TriggerReason }
  /** Recall a passed prerequisite first; the caller sets its card due now. */
  | { kind: "review_first"; kpId: string; thenKpId: string }
  /** "The lesson didn't help": show the solution, maybe an alternative, flag. */
  | { kind: "didnt_help"; kpId: string; alternativeLessonId?: string }

export type CompletedSlice = { lessonId: string; kpId: string; atMs: number }

export type RoutingInput = {
  kps: ReadonlyMap<string, EngineKp>
  /** Undefined = not started. */
  status: (kpId: string) => KpStatus | undefined
  card: (kpId: string) => StoredCard | undefined
  /** All lessons of the course (disabled ones flagged). */
  lessons: readonly EngineLesson[]
  /** This student's completed slices (any KP), newest or oldest first. */
  completed: readonly CompletedSlice[]
  nowMs: number
  settings: Pick<
    CourseSettings,
    "recallThreshold" | "fsrsRequestRetention" | "lessonRepeatWindowDays"
  >
  /** KPs a foundation question can be asked on (enabled, with items). */
  probeable?: (kpId: string) => boolean
  /** Foundation answers so far for this trigger: KP → answered correctly. */
  probed?: ReadonlyMap<string, boolean>
  /** Foundation questions still allowed for this trigger. */
  probesLeft?: number
  /**
   * Untouched KPs taken as known when no question can be asked on them (a
   * focus group's earlier chapters, engine.md §4b): skipped, not followed down.
   */
  assumed?: (kpId: string) => boolean
}

/**
 * Where a trigger on `targetKpId` sends the student. An unpassed
 * prerequisite is first checked with one question (closest first); one the
 * student got right is skipped, one they missed is followed down. Without a
 * question to ask, unpassed prerequisites are followed deepest first
 * (disabled KPs included: correctness beats configuration). A passed one
 * below the recall cutoff gets a review first.
 */
export function routeLesson(
  targetKpId: string,
  reason: TriggerReason,
  input: RoutingInput
): Offer {
  const checked = new Set<string>()
  const visiting = new Set<string>()
  const probed = input.probed ?? new Map<string, boolean>()
  // A KP already waiting on a lesson, or relearning, is a known gap: no question.
  const canProbe = (kpId: string) => {
    const status = input.status(kpId)
    return (
      (status === undefined || status === "learning") &&
      (input.probesLeft ?? 0) > 0 &&
      (input.probeable?.(kpId) ?? false)
    )
  }

  const route = (kpId: string, why: TriggerReason): Offer => {
    visiting.add(kpId)
    const kp = input.kps.get(kpId)
    for (const p of kp?.prerequisiteIds ?? []) {
      if (checked.has(p) || visiting.has(p) || !input.kps.has(p)) continue
      if (input.status(p) !== "passed") {
        const answer = probed.get(p)
        if (answer === true) {
          checked.add(p)
          continue
        }
        if (answer === undefined && canProbe(p)) {
          return { kind: "probe", kpId: p, thenKpId: targetKpId, reason }
        }
        if (answer === undefined && input.status(p) === undefined && input.assumed?.(p)) {
          checked.add(p)
          continue
        }
        return route(p, "routed_prereq")
      }
      const r = retrievability(
        input.card(p),
        input.nowMs,
        input.settings.fsrsRequestRetention
      )
      if (input.card(p) && r < input.settings.recallThreshold) {
        return { kind: "review_first", kpId: p, thenKpId: targetKpId }
      }
      checked.add(p)
    }
    return lessonOffer(kpId, why, input)
  }

  return route(targetKpId, reason)
}

function lessonOffer(
  kpId: string,
  reason: TriggerReason,
  input: RoutingInput
): Offer {
  const kp = input.kps.get(kpId)
  const windowStart =
    input.nowMs - input.settings.lessonRepeatWindowDays * DAY_MS
  const recent = input.completed.filter((c) => c.atMs >= windowStart)
  const topicLessons = input.lessons.filter(
    (l) => l.topicId === kp?.topicId && l.enabled
  )
  const ofKind = (kind: EngineLesson["kind"]) =>
    topicLessons.find((l) => l.kind === kind)

  const alternative = ofKind("alternative")
  const freshAlternative =
    alternative &&
    !recent.some((c) => c.lessonId === alternative.id && c.kpId === kpId)
      ? alternative
      : undefined

  if (recent.some((c) => c.kpId === kpId)) {
    return {
      kind: "didnt_help",
      kpId,
      ...(freshAlternative ? { alternativeLessonId: freshAlternative.id } : {}),
    }
  }

  const relearning = input.status(kpId) === "relearning"
  const lesson =
    (relearning ? ofKind("recap") : undefined) ?? ofKind("full") ?? alternative
  if (!lesson) return { kind: "didnt_help", kpId }
  return { kind: "lesson", lessonId: lesson.id, kpId, reason }
}

/**
 * The blocks of a lesson served for one KP, in source order: the KP's own
 * tutorials, examples and checks, plus the untagged (general) tutorials on the
 * first slice of this lesson only.
 */
export function lessonSlice<B extends { role: string; kpId?: string }>(
  blocks: readonly B[],
  kpId: string,
  hasCompletedAnySlice: boolean
): B[] {
  return blocks.filter((b) =>
    b.role === "tutorial" && b.kpId === undefined
      ? !hasCompletedAnySlice
      : b.kpId === kpId
  )
}

/**
 * The section of a KP slice that teaches one worked example: everything the
 * KP teaches since the previous example's checks (tutorials, and any check
 * between them), the example, and the checks after it. The first section
 * starts at the KP's first block, so a general intro is left out. Empty when
 * the slice has no example with that key (a recap, an old item).
 */
export function lessonSection<
  B extends { role: string; kpId?: string; exampleKey?: string },
>(slice: readonly B[], exampleKey: string): B[] {
  const at = slice.findIndex(
    (b) => b.role === "example" && b.exampleKey === exampleKey
  )
  if (at < 0) return []
  const kpId = slice[at].kpId
  let start = at
  while (start > 0 && slice[start - 1].role !== "example") start--
  if (start > 0) {
    // Past the previous example's own checks: those belong to its section.
    while (start < at && slice[start].role === "check") start++
  }
  while (start < at && slice[start].kpId !== kpId) start++
  let end = at + 1
  while (end < slice.length && slice[end].role === "check") end++
  return slice.slice(start, end)
}
