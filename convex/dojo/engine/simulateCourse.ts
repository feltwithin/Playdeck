/**
 * Course-level simulation (engine.md §13a). Where `simulate.ts` drives one KP,
 * this drives whole courses through the same engine calls the app makes:
 * `nextActivity` → `pickItem` → `stepAttempt` → routing, lessons and implicit
 * credit. The synthetic students learn while they practise, forget between
 * sessions, and take breaks. Pure and seeded, so runs are comparable.
 */

import {
  difficultyToB,
  type CourseSettings,
} from "../../../features/dojo/content/settings"

import { implicitReviews, inferredCredit } from "./credit"
import { retrievability } from "./fsrs"
import { guessFloor, pCorrect } from "./irt"
import { mulberry32, normal } from "./random"
import { kpReviewDueMs } from "./retention"
import { routeLesson, type CompletedSlice } from "./routing"
import { nextActivity, pickItem } from "./select"
import { stepAttempt, stepLessonCompleted, stepOverride, type KpSnapshot } from "./step"
import { initialModel } from "./update"
import type { EngineItem, EngineKp, EngineLesson, KpModel, Mode, StoredCard } from "./types"

const DAY_MS = 24 * 60 * 60 * 1000
const MINUTE_MS = 60_000
const START_MS = Date.UTC(2026, 0, 5)
/** Minutes one item takes (readiness.ts uses the same 2.5 for practice). */
const ITEM_MINUTES = 2

export type SimCourse = {
  kps: EngineKp[]
  items: ReadonlyMap<string, readonly EngineItem[]>
  lessons: EngineLesson[]
}

export type CourseSimConfig = {
  course: SimCourse
  settings: CourseSettings
  students: number
  days: number
  /** Items per study day. */
  itemsPerDay: number
  seed: number
}

/** The synthetic student's truth (never shown to the engine). */
type Truth = {
  /** Skill per KP before forgetting; grows with practice and lessons. */
  theta: Map<string, number>
  /** Memory stability in days per KP (how slowly the skill fades). */
  stability: Map<string, number>
  /** Last time the skill was used, directly or inside a dependent KP. */
  lastUsedMs: Map<string, number>
  lessonsTaken: Map<string, number>
}

/** Most a fully faded skill drops below its practised level. */
const MAX_FADE = 1.5
const LEARN_PER_ITEM = 0.06
const START_STABILITY_DAYS = 2

export type StudentResult = {
  /** Day index on which every KP was passed (undefined: never). */
  finishedDay?: number
  gradedItems: number
  reviewItems: number
  studyDays: number
  passes: number
  /** Passes with the true skill below passB − 0.5 at the pass. */
  falsePasses: number
  lessons: number
  /** Lessons offered when the true skill was already at passB. */
  unneededLessons: number
  /** Study sessions ended by `caught_up` with an unpassed KP left. */
  orphanedSessions: number
  /** Reviews served while the true skill was still at passB (Anki's "true retention"). */
  reviewsAtBar: number
  reviewsCorrect: number
  /** Sum of FSRS-predicted R over served reviews. */
  reviewsPredictedR: number
  /** Per predicted-R bucket (0.05 wide): reviews served, and those still at the bar. */
  calibrationServed: number[]
  calibrationAtBar: number[]
  /** Passed-KP samples (one per passed KP per study day) and those still at passB. */
  masterySamples: number
  masteryKept: number
  /** Mean P(correct on a passB item) over passed KPs, on the last day. */
  barScorePassed: number
  /** The same over every KP, passed or not: what the student can do. */
  barScoreAll: number
  /** Mean true skill above passB at the pass moment. */
  marginAtPass: number
}

export type CourseSimReport = {
  students: number
  /** Share of students who passed every KP within `days`. */
  finishedShare: number
  /** Median day the course was finished (finishers only). */
  medianFinishDay: number
  /** Graded items per KP passed, over all students. */
  itemsPerPass: number
  /** Review items per study day. */
  reviewsPerDay: number
  falsePassShare: number
  unneededLessonShare: number
  /** Share of students with at least one orphaned session. */
  orphanedShare: number
  /** Share of reviews served while the true skill was still at passB. */
  recallAtReview: number
  /** Share of review answers that were correct. */
  reviewAccuracy: number
  /** Mean FSRS-predicted R at the reviews served. */
  predictedRecall: number
  /** Share of passed KPs still at passB, sampled every study day. */
  masteryKept: number
  /** Predicted-R buckets with at least 50 reviews: the true at-bar share in each. */
  calibration: { predicted: number; reviews: number; atBar: number }[]
  barScorePassed: number
  barScoreAll: number
  marginAtPass: number
}

const CALIBRATION_BUCKETS = 20

/** Hops from `kpId` down to each KP it builds on (a direct prerequisite is 1). */
function ancestorHops(
  kpId: string,
  kps: ReadonlyMap<string, Pick<EngineKp, "prerequisiteIds">>
): Map<string, number> {
  const hops = new Map<string, number>()
  let layer = kps.get(kpId)?.prerequisiteIds ?? []
  for (let depth = 1; layer.length > 0; depth++) {
    const next: string[] = []
    for (const id of layer) {
      if (hops.has(id) || id === kpId || !kps.has(id)) continue
      hops.set(id, depth)
      next.push(...kps.get(id)!.prerequisiteIds)
    }
    layer = next
  }
  return hops
}

function truthFade(truth: Truth, kpId: string, atMs: number): number {
  const last = truth.lastUsedMs.get(kpId)
  if (last === undefined) return 0
  const days = Math.max(atMs - last, 0) / DAY_MS
  const s = truth.stability.get(kpId) ?? START_STABILITY_DAYS
  return MAX_FADE * (1 - Math.exp(-days / s))
}

function effectiveTheta(truth: Truth, kpId: string, atMs: number): number {
  return (truth.theta.get(kpId) ?? 0) - truthFade(truth, kpId, atMs)
}

/**
 * Using a skill refreshes it: a successful use grows its stability (more for
 * a direct retrieval than for use inside a dependent KP), and the fade resets.
 */
function exerciseSkill(
  truth: Truth,
  kpId: string,
  atMs: number,
  success: boolean,
  weight: number
) {
  const fade = truthFade(truth, kpId, atMs)
  // Recover what had faded: the student re-derives it while working.
  truth.theta.set(kpId, (truth.theta.get(kpId) ?? 0) - fade * (1 - weight))
  const s = truth.stability.get(kpId) ?? START_STABILITY_DAYS
  // Spacing effect: a retrieval after more fading grows stability more.
  const gain = success ? 1 + weight * (0.5 + 2 * (fade / MAX_FADE)) : 1
  truth.stability.set(kpId, Math.min(s * gain, 365))
  truth.lastUsedMs.set(kpId, atMs)
}

export function simulateCourseStudent(
  config: CourseSimConfig,
  rng: () => number,
  studentKey: string
): StudentResult {
  const { course, settings } = config
  const kpById = new Map(course.kps.map((k) => [k.id, k]))
  const ability = normal(rng, 0, 1)
  const truth: Truth = {
    theta: new Map(
      course.kps.map((k) => [k.id, k.passB - 1 + ability + normal(rng, 0, 0.6)])
    ),
    stability: new Map(),
    lastUsedMs: new Map(),
    lessonsTaken: new Map(),
  }
  // A typical student: misses some days, sometimes takes a longer break.
  const breakStart = rng() < 0.4 ? Math.floor(rng() * config.days) : -1
  const breakDays = 7 + Math.floor(rng() * 10)

  const states = new Map<string, KpModel>()
  const cards = new Map<string, StoredCard>()
  const attemptsByKp = new Map<string, { itemId: string; atMs: number }[]>()
  const completed: CompletedSlice[] = []
  const recentModes: Mode[] = []
  let streak: { kpId: string; count: number } | undefined
  const result: StudentResult = {
    gradedItems: 0,
    reviewItems: 0,
    studyDays: 0,
    passes: 0,
    falsePasses: 0,
    lessons: 0,
    unneededLessons: 0,
    orphanedSessions: 0,
    reviewsAtBar: 0,
    reviewsCorrect: 0,
    reviewsPredictedR: 0,
    calibrationServed: Array<number>(CALIBRATION_BUCKETS).fill(0),
    calibrationAtBar: Array<number>(CALIBRATION_BUCKETS).fill(0),
    masterySamples: 0,
    masteryKept: 0,
    barScorePassed: 0,
    barScoreAll: 0,
    marginAtPass: 0,
  }
  let marginSum = 0

  const snapshotOf = (kpId: string): KpSnapshot => ({
    model: states.get(kpId) ?? initialModel(),
    card: cards.get(kpId),
  })
  const save = (kpId: string, s: KpSnapshot) => {
    states.set(kpId, s.model)
    if (s.card) cards.set(kpId, s.card)
    else cards.delete(kpId)
  }
  const reviewDue = (nowMs: number) => (kpId: string) =>
    kpReviewDueMs(
      kpById.get(kpId)!,
      states.get(kpId)?.status,
      cards.get(kpId),
      [],
      nowMs,
      settings.fsrsRequestRetention
    )

  const completeLesson = (kpId: string, nowMs: number) => {
    const kp = kpById.get(kpId)!
    result.lessons++
    if (effectiveTheta(truth, kpId, nowMs) >= kp.passB) result.unneededLessons++
    const taken = truth.lessonsTaken.get(kpId) ?? 0
    // The first lesson teaches most; repeats help less.
    const effect = (0.3 + 0.9 * rng()) / (1 + taken)
    truth.lessonsTaken.set(kpId, taken + 1)
    truth.theta.set(kpId, effectiveTheta(truth, kpId, nowMs) + effect)
    truth.lastUsedMs.set(kpId, nowMs)
    save(kpId, stepLessonCompleted(snapshotOf(kpId), nowMs, settings))
    const lesson = course.lessons.find((l) => l.topicId === kp.topicId)
    if (lesson) completed.push({ lessonId: lesson.id, kpId, atMs: nowMs })
    streak = undefined
  }

  for (let day = 0; day < config.days; day++) {
    if (breakStart >= 0 && day >= breakStart && day < breakStart + breakDays) continue
    if (rng() < 0.15) continue
    result.studyDays++
    let t = START_MS + day * DAY_MS + 17 * 60 * MINUTE_MS
    for (const k of course.kps) {
      if (states.get(k.id)?.status !== "passed") continue
      result.masterySamples++
      if (effectiveTheta(truth, k.id, t) >= k.passB) result.masteryKept++
    }

    for (let n = 0; n < config.itemsPerDay; n++, t += ITEM_MINUTES * MINUTE_MS) {
      const activity = nextActivity({
        kps: course.kps,
        states,
        cards,
        exams: [],
        nowMs: t,
        settings,
        streak,
        recentModes,
        seed: `${studentKey}:${t}`,
      })
      if (activity.kind === "caught_up") {
        if (course.kps.some((k) => k.enabled && states.get(k.id)?.status !== "passed")) {
          result.orphanedSessions++
        }
        break
      }
      if (activity.kind === "served") break
      const kpId = activity.kpId
      const kp = kpById.get(kpId)!
      const mode: Mode = activity.kind === "review" ? "review" : "practice"
      const before = snapshotOf(kpId)
      const kpAttempts = attemptsByKp.get(kpId) ?? []
      const pick = pickItem({
        items: course.items.get(kpId) ?? [],
        model: before.model,
        mode,
        settings,
        attempts: kpAttempts,
        exposedKeys: new Set(),
        nowMs: t,
        seed: `${studentKey}:${t}`,
        ...(mode === "practice" && before.model.status !== "passed" ? { kp } : {}),
      })
      if (!pick) break
      const { item } = pick

      const theta = effectiveTheta(truth, kpId, t)
      const p = pCorrect(theta, item.b, guessFloor(item.format))
      const dontKnow = p < 0.25
      const correct = dontKnow ? false : rng() < p
      if (mode === "review") {
        const predicted = retrievability(before.card, t, settings.fsrsRequestRetention)
        const bucket = Math.min(Math.floor(predicted * CALIBRATION_BUCKETS), CALIBRATION_BUCKETS - 1)
        const atBar = theta >= kp.passB
        result.reviewsPredictedR += predicted
        result.calibrationServed[bucket]++
        if (atBar) {
          result.reviewsAtBar++
          result.calibrationAtBar[bucket]++
        }
        if (correct) result.reviewsCorrect++
      }
      const step = stepAttempt(
        before,
        {
          atMs: t,
          mode,
          responseType: dontKnow ? "dont_know" : "answer",
          ...(dontKnow ? {} : { correct }),
        },
        kp,
        item,
        settings
      )
      save(kpId, step)
      kpAttempts.push({ itemId: item.id, atMs: t })
      attemptsByKp.set(kpId, kpAttempts)
      result.gradedItems++
      if (mode === "review") result.reviewItems++
      recentModes.unshift(mode)
      recentModes.length = Math.min(recentModes.length, 4)
      streak =
        streak?.kpId === kpId ? { kpId, count: streak.count + 1 } : { kpId, count: 1 }

      // Truth: practising teaches a little; the skill and what it builds on are used.
      truth.theta.set(kpId, (truth.theta.get(kpId) ?? 0) + LEARN_PER_ITEM)
      exerciseSkill(truth, kpId, t, correct, 1)
      // A dependent exercises its direct prerequisites a lot, deeper ones less.
      for (const [a, hops] of ancestorHops(kpId, kpById)) {
        exerciseSkill(truth, a, t, correct, 0.6 * 0.6 ** (hops - 1))
      }

      // Implicit credit, as submitAttempt applies it.
      if (correct) {
        for (const id of implicitReviews(kpId, kpById, reviewDue(t), t)) {
          save(id, stepOverride(snapshotOf(id), "implicit_review", t, settings))
        }
      }
      if (step.passedNow) {
        result.passes++
        marginSum += theta - kp.passB
        if (theta < kp.passB - 0.5) result.falsePasses++
        for (const id of inferredCredit([kpId], kpById, states)) {
          save(id, stepOverride(snapshotOf(id), "inferred_pass", t, settings))
        }
      }

      if (step.trigger) {
        const offer = routeLesson(kpId, step.trigger.reason, {
          kps: kpById,
          status: (id) => states.get(id)?.status,
          card: (id) => cards.get(id),
          lessons: course.lessons,
          completed,
          nowMs: t,
          settings,
        })
        // Students take the lesson they're offered straight away.
        if (offer.kind === "lesson") {
          t += 5 * MINUTE_MS
          completeLesson(offer.kpId, t)
        }
      }
    }

    if (
      result.finishedDay === undefined &&
      course.kps.every((k) => !k.enabled || states.get(k.id)?.status === "passed")
    ) {
      result.finishedDay = day
    }
  }

  const endMs = START_MS + config.days * DAY_MS
  const passed = course.kps.filter((k) => states.get(k.id)?.status === "passed")
  result.barScorePassed =
    passed.length === 0
      ? 0
      : passed.reduce(
          (s, k) => s + pCorrect(effectiveTheta(truth, k.id, endMs), k.passB, 0),
          0
        ) / passed.length
  result.barScoreAll =
    course.kps.reduce(
      (s, k) => s + pCorrect(effectiveTheta(truth, k.id, endMs), k.passB, 0),
      0
    ) / course.kps.length
  result.marginAtPass = result.passes === 0 ? 0 : marginSum / result.passes
  return result
}

function median(values: number[]): number {
  if (values.length === 0) return NaN
  const sorted = [...values].sort((a, b) => a - b)
  const mid = Math.floor(sorted.length / 2)
  return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2
}

export function runCourseSimulation(config: CourseSimConfig): CourseSimReport {
  const rng = mulberry32(config.seed)
  const results = Array.from({ length: config.students }, (_, i) =>
    simulateCourseStudent(config, rng, `s${i}`)
  )
  const sum = (f: (r: StudentResult) => number) =>
    results.reduce((s, r) => s + f(r), 0)
  const finishers = results.filter((r) => r.finishedDay !== undefined)
  const passes = sum((r) => r.passes)
  const lessons = sum((r) => r.lessons)
  const reviews = sum((r) => r.reviewItems)
  return {
    students: config.students,
    finishedShare: finishers.length / results.length,
    medianFinishDay: median(finishers.map((r) => r.finishedDay!)),
    itemsPerPass: passes === 0 ? NaN : sum((r) => r.gradedItems) / passes,
    reviewsPerDay: sum((r) => r.reviewItems) / Math.max(sum((r) => r.studyDays), 1),
    falsePassShare: passes === 0 ? 0 : sum((r) => r.falsePasses) / passes,
    unneededLessonShare: lessons === 0 ? 0 : sum((r) => r.unneededLessons) / lessons,
    orphanedShare: results.filter((r) => r.orphanedSessions > 0).length / results.length,
    recallAtReview: reviews === 0 ? 0 : sum((r) => r.reviewsAtBar) / reviews,
    reviewAccuracy: reviews === 0 ? 0 : sum((r) => r.reviewsCorrect) / reviews,
    predictedRecall: reviews === 0 ? 0 : sum((r) => r.reviewsPredictedR) / reviews,
    masteryKept:
      sum((r) => r.masteryKept) / Math.max(sum((r) => r.masterySamples), 1),
    calibration: Array.from({ length: CALIBRATION_BUCKETS }, (_, b) => ({
      predicted: (b + 0.5) / CALIBRATION_BUCKETS,
      reviews: sum((r) => r.calibrationServed[b]),
      atBar: sum((r) => r.calibrationAtBar[b]),
    }))
      .filter((c) => c.reviews >= 50)
      .map((c) => ({ ...c, atBar: c.atBar / c.reviews })),
    barScorePassed: sum((r) => r.barScorePassed) / results.length,
    barScoreAll: sum((r) => r.barScoreAll) / results.length,
    marginAtPass: passes === 0 ? 0 : sum((r) => r.marginAtPass * r.passes) / passes,
  }
}

/**
 * A synthetic course: `topics` topics of `kpsPerTopic` KPs. Each KP builds on
 * the previous KP of its topic, and the first KP of a topic on the last KP of
 * the topic before, plus one more earlier KP now and then. 25 items per KP as
 * in `syntheticBank`, and one full lesson per topic.
 */
export function syntheticCourse(
  topics = 6,
  kpsPerTopic = 4,
  seed = 7
): SimCourse {
  const rng = mulberry32(seed)
  const kps: EngineKp[] = []
  for (let t = 0; t < topics; t++) {
    for (let k = 0; k < kpsPerTopic; k++) {
      const prerequisiteIds: string[] = []
      if (k > 0) prerequisiteIds.push(`kp-${t}-${k - 1}`)
      else if (t > 0) prerequisiteIds.push(`kp-${t - 1}-${kpsPerTopic - 1}`)
      if (kps.length > 2 && rng() < 0.3) {
        const extra = kps[Math.floor(rng() * (kps.length - 1))].id
        if (!prerequisiteIds.includes(extra)) prerequisiteIds.push(extra)
      }
      kps.push({
        id: `kp-${t}-${k}`,
        topicId: `topic-${t}`,
        prerequisiteIds,
        entryB: -1,
        passB: 0,
        enabled: true,
        order: k,
        topicOrder: t,
      })
    }
  }
  const items = new Map(
    kps.map((kp) => [
      kp.id,
      Array.from({ length: 25 }, (_, i): EngineItem => ({
        id: `${kp.id}:item-${i}`,
        key: `${kp.id}:item-${i}`,
        kpId: kp.id,
        b: difficultyToB(Math.floor(i / 5) + 1),
        format: i % 5 < 2 ? "mcq" : "input",
      })),
    ])
  )
  const lessons: EngineLesson[] = Array.from({ length: topics }, (_, t) => ({
    id: `lesson-${t}`,
    topicId: `topic-${t}`,
    kind: "full",
    enabled: true,
  }))
  return { kps, items, lessons }
}
