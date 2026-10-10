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

export type Offer =
  | { kind: "lesson"; lessonId: string; kpId: string; reason: TriggerReason }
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
}

/**
 * Where a trigger on `targetKpId` sends the student. Unpassed prerequisites
 * are followed deepest first (disabled KPs included: correctness beats
 * configuration); a passed one below the recall cutoff gets a review first.
 */
export function routeLesson(
  targetKpId: string,
  reason: TriggerReason,
  input: RoutingInput
): Offer {
  const checked = new Set<string>()
  const visiting = new Set<string>()

  const route = (kpId: string, why: TriggerReason): Offer => {
    visiting.add(kpId)
    const kp = input.kps.get(kpId)
    for (const p of kp?.prerequisiteIds ?? []) {
      if (checked.has(p) || visiting.has(p) || !input.kps.has(p)) continue
      if (input.status(p) !== "passed") return route(p, "routed_prereq")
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
 * The blocks of a lesson served for one KP, in source order: tutorials only
 * on the first slice of this lesson, then the KP's examples and checks.
 */
export function lessonSlice<B extends { role: string; kpId?: string }>(
  blocks: readonly B[],
  kpId: string,
  hasCompletedAnySlice: boolean
): B[] {
  return blocks.filter((b) =>
    b.role === "tutorial" ? !hasCompletedAnySlice : b.kpId === kpId
  )
}
