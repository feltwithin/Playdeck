/** "Continue" ordering and item picking (engine.md §4–5). */

import type { CourseSettings } from "../../../features/dojo/content/settings"

import { ancestorsOf } from "./credit"
import { retrievability } from "./fsrs"
import { GRID, pAtLeast } from "./grid"
import { guessFloor, pCorrect } from "./irt"
import { mulberry32, pickOne, seedFrom } from "./random"
import { EXAM_FOCUS_MS, type ExamWindow, kpReviewDueMs } from "./retention"
import type { EngineItem, EngineKp, KpModel, Mode, StoredCard } from "./types"
import { updatePosterior } from "./update"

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
  /** Replaces the mode's target success (exam prep). */
  targetOverride?: number
  /**
   * The KP's pass and entry difficulty. With it, near-target items are
   * ranked by how much they'd tell about the pass / lesson decision.
   */
  kp?: Pick<EngineKp, "entryB" | "passB">
}

/** P(correct) averaged over the posterior, not at its mean (engine.md §5). */
export function predictCorrect(
  post: readonly number[],
  item: Pick<EngineItem, "b" | "format">
): number {
  const c = guessFloor(item.format)
  return post.reduce((s, p, i) => s + p * pCorrect(GRID[i], item.b, c), 0)
}

function entropy(q: number): number {
  if (q <= 0 || q >= 1) return 0
  return -(q * Math.log2(q) + (1 - q) * Math.log2(1 - q))
}

/**
 * Expected drop in uncertainty about "θ ≥ passB" and "θ < entryB" (the pass
 * and lesson decisions) from answering `item`.
 */
export function decisionInformation(
  post: readonly number[],
  item: Pick<EngineItem, "b" | "format">,
  kp: Pick<EngineKp, "entryB" | "passB">
): number {
  const pc = predictCorrect(post, item)
  const right = updatePosterior(post, item, true)
  const wrong = updatePosterior(post, item, false)
  let gain = 0
  for (const b of [kp.passB, kp.entryB]) {
    gain +=
      entropy(pAtLeast(post, b)) -
      pc * entropy(pAtLeast(right, b)) -
      (1 - pc) * entropy(pAtLeast(wrong, b))
  }
  return gain
}

/** Same worked example as the last item served in the KP: a small handicap. */
const SAME_SECTION_PENALTY = 0.05
/** Items this close to the best score count as on target. */
const TARGET_BAND = 0.05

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

  const targetP =
    input.targetOverride ??
    targetSuccess(input.model, input.mode, input.settings)
  const post = input.model.posterior
  const latest = [...input.attempts].sort((a, b) => b.atMs - a.atMs)[0]
  const lastSection = items.find((i) => i.id === latest?.itemId)?.sectionKey
  const score = (list: readonly EngineItem[]) =>
    list
      .map((item) => ({
        item,
        score:
          Math.abs(predictCorrect(post, item) - targetP) +
          (lastSection !== undefined && item.sectionKey === lastSection
            ? SAME_SECTION_PENALTY
            : 0),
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
  let best = scored.slice(0, TOP_K)
  const kp = input.kp
  if (kp) {
    // Among on-target items, the ones that best settle pass / lesson.
    const band = scored.filter((s) => s.score <= scored[0].score + TARGET_BAND)
    best = band
      .map((s) => ({ ...s, info: decisionInformation(post, s.item, kp) }))
      .sort((a, b) => b.info - a.info || a.score - b.score)
      .slice(0, TOP_K)
  }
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
  /** Exam prep on a passed KP: extra varied problems, no status at stake. */
  | { kind: "consolidate"; kpId: string; examMs: number }
  /** Learn First (engine.md §4c): a new KP's lesson before its questions. */
  | { kind: "lesson"; kpId: string }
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
  /**
   * Exam-prep work on each passed KP since it passed. A KP missing here
   * counts as none.
   */
  examExposure?: ReadonlyMap<string, ExamExposure>
  /** "Keep practising": exam prep past its target (no end). */
  extraPrep?: boolean
  /** The fading-topics quest: every due review before anything else. */
  reviewsFirst?: boolean
  /**
   * A focus group the student picked (engine.md §4b): new learning stays in
   * these topics plus their unpassed prerequisites. Reviews stay course-wide.
   */
  focus?: { topicIds: ReadonlySet<string> }
  /**
   * Learn First (engine.md §4c): new KPs open with their lesson, one fresh
   * KP at a time. `lessonKpIds`: KPs whose topic has an enabled full lesson.
   */
  learnFirst?: { lessonKpIds: ReadonlySet<string>; passMinAttempts: number }
  /** Breaks ties when rotating, e.g. `${uid}:${nowMs}`. */
  seed?: string
}

/** Exam-prep work on one passed KP since it passed (engine.md §11a). */
export type ExamExposure = {
  /** Distinct items answered correctly. */
  solved: number
  /** Graded attempts, right or wrong. */
  tried: number
}

/** Exam prep opens this far before the exam (wider than the retention ramp). */
export const EXAM_PREP_MS = 30 * DAY_MS
/** Distinct items solved per passed KP before an exam counts as prepared (engine.md §11a). */
export const EXAM_EXPOSURE_TARGET = 8
/** Attempts after which a KP leaves exam prep even short of its target. */
export const EXAM_PREP_MAX_TRIED = 2 * EXAM_EXPOSURE_TARGET
/** Exam prep aims a little harder than practice: exposure, not a pass bar. */
export const EXAM_PREP_TARGET = 0.65

/** Exams on or after `nowMs` and within `EXAM_PREP_MS`, nearest first. */
export function examsInPrep(
  exams: readonly ExamWindow[],
  nowMs: number
): ExamWindow[] {
  return exams
    .filter((e) => e.dateMs >= nowMs && e.dateMs <= nowMs + EXAM_PREP_MS)
    .sort((a, b) => a.dateMs - b.dateMs)
}

/** Passed KPs in an exam topic within `EXAM_PREP_MS`, with their nearest exam. */
function examPrepScope(
  kps: readonly EngineKp[],
  states: ReadonlyMap<string, KpModel>,
  exams: readonly ExamWindow[],
  nowMs: number
): { kp: EngineKp; exam: ExamWindow }[] {
  const window = examsInPrep(exams, nowMs)
  const out: { kp: EngineKp; exam: ExamWindow }[] = []
  for (const kp of kps) {
    if (!kp.enabled || states.get(kp.id)?.status !== "passed") continue
    const exam = window.find((e) => e.topicIds.includes(kp.topicId))
    if (exam) out.push({ kp, exam })
  }
  return out
}

/** A KP has had enough exam prep: its target solved, or enough tries. */
function prepDone(e: ExamExposure | undefined): boolean {
  return (
    (e?.solved ?? 0) >= EXAM_EXPOSURE_TARGET ||
    (e?.tried ?? 0) >= EXAM_PREP_MAX_TRIED
  )
}

/** Counts toward the progress bar: solved, or the full target once done. */
function prepCredit(e: ExamExposure | undefined): number {
  return prepDone(e) ? EXAM_EXPOSURE_TARGET : (e?.solved ?? 0)
}

/**
 * Passed KPs in the prep window still short of their target: the nearest
 * exam first, then the weakest on that exam's day, then the least solved.
 * `extra` ("Keep practising") ignores the target.
 */
export function examPrepKps(
  kps: readonly EngineKp[],
  states: ReadonlyMap<string, KpModel>,
  cards: ReadonlyMap<string, StoredCard>,
  exams: readonly ExamWindow[],
  exposure: ReadonlyMap<string, ExamExposure>,
  nowMs: number,
  baseRetention: number,
  extra = false
): { kp: EngineKp; examMs: number; solved: number }[] {
  return examPrepScope(kps, states, exams, nowMs)
    .filter(({ kp }) => extra || !prepDone(exposure.get(kp.id)))
    .map(({ kp, exam }) => ({
      kp,
      examMs: exam.dateMs,
      solved: exposure.get(kp.id)?.solved ?? 0,
      r: retrievability(cards.get(kp.id), exam.dateMs, baseRetention),
    }))
    .sort((a, b) => a.examMs - b.examMs || a.r - b.r || a.solved - b.solved)
    .map(({ kp, examMs, solved }) => ({ kp, examMs, solved }))
}

export type ExamPrepProgress = {
  /** The nearest exam in the prep window. */
  examMs: number
  examTitle: string | null
  /** Problems solved toward the target, over every KP in scope. */
  done: number
  total: number
  /** KPs in scope (passed, in an exam topic). */
  kpIds: string[]
  /** KPs still short of their target. */
  remainingKps: number
  /** Every enabled KP in the exam's topics is passed. */
  allPassed: boolean
}

/**
 * Exam-prep progress for the nearest exam in the prep window. Null when no
 * exam is in the window or none of its KPs is passed yet.
 */
export function examPrepProgress(
  kps: readonly EngineKp[],
  states: ReadonlyMap<string, KpModel>,
  exams: readonly ExamWindow[],
  exposure: ReadonlyMap<string, ExamExposure>,
  nowMs: number
): ExamPrepProgress | null {
  const nearest = examsInPrep(exams, nowMs)[0]
  if (!nearest) return null
  const scope = examPrepScope(kps, states, exams, nowMs).filter(
    (s) => s.exam.dateMs === nearest.dateMs
  )
  if (scope.length === 0) return null
  return {
    examMs: nearest.dateMs,
    examTitle: nearest.title ?? null,
    done: scope.reduce((sum, s) => sum + prepCredit(exposure.get(s.kp.id)), 0),
    total: scope.length * EXAM_EXPOSURE_TARGET,
    kpIds: scope.map((s) => s.kp.id),
    remainingKps: scope.filter((s) => !prepDone(exposure.get(s.kp.id))).length,
    allPassed: kps.every(
      (kp) =>
        !kp.enabled ||
        !nearest.topicIds.includes(kp.topicId) ||
        states.get(kp.id)?.status === "passed"
    ),
  }
}

export type ExamReady = { examMs: number; title: string | null; solved: number }

/**
 * The nearest exam, when everything in it is passed and its exam prep is
 * done: the "Ready for <exam>" ending instead of a plain "caught up".
 */
export function examReadyOf(progress: ExamPrepProgress | null): ExamReady | null {
  if (!progress || !progress.allPassed || progress.remainingKps > 0) return null
  return { examMs: progress.examMs, title: progress.examTitle, solved: progress.done }
}

const RECENT_LEARNING_MS = 7 * DAY_MS
/** Items in a row on one KP before practice rotates to another (engine.md §4). */
export const INTERLEAVE_RUN = 2
/** Unpassed KPs practised side by side; frontier KPs open until this many. */
export const MAX_OPEN_KPS = 3
/** Non-urgent reviews in a row before a practice item (engine.md §4). */
export const REVIEW_RUN = 2
/**
 * Practice standing in for reviews (engine.md §4): a due, non-urgent review
 * of a KP that open practice builds on waits while its R ≥ `minR`. Off: in
 * the course simulation it cuts reviews ~55% and finishes the course sooner,
 * but costs ~3 points of retention (spikes/simulation.md, course runs).
 */
export const REVIEW_COMPRESSION = { practiceCovers: false, minR: 0.8 }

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
  // Review compression (engine.md §4): a correct review also counts for the
  // due KPs it builds on, so among equally pressing reviews the one that
  // covers the most other due KPs goes first.
  const kpById = new Map(input.kps.map((k) => [k.id, k]))
  const dueKps = enabled.filter((kp) => (reviewDue(kp) ?? Infinity) <= nowMs)
  const dueIds = new Set(dueKps.map((k) => k.id))
  const due = dueKps
    .map((kp) => {
      const r = retrievability(cards.get(kp.id), nowMs, base)
      const soon = inExamSoon(kp)
      const covers = [...ancestorsOf(kp.id, kpById)].filter((a) => dueIds.has(a)).length
      return { kp, r, soon, covers, urgent: soon || r < input.settings.recallThreshold }
    })
    .sort(
      (a, b) =>
        Number(b.urgent) - Number(a.urgent) ||
        Number(b.soon) - Number(a.soon) ||
        b.covers - a.covers ||
        a.r - b.r
    )
  // The fading-topics quest asks for every due review first.
  if (due.length > 0 && (due[0].urgent || input.reviewsFirst)) {
    return { kind: "review", kpId: due[0].kp.id }
  }

  // A focus group narrows practice to its KPs and their unpassed
  // prerequisites (engine.md §4b); reviews above stay course-wide.
  const scope = input.focus ? focusScope(input.focus, enabled, states, kpById, nowMs) : null
  const practicable = scope ? enabled.filter((kp) => scope.has(kp.id)) : enabled

  // A lesson finished on a KP not yet answered counts as touching it, so
  // the KP isn't lost between the lesson and its first item.
  const touchedMs = (s: KpModel) => s.lastAttemptMs ?? s.lastLessonCompletedMs
  const byRecent = (status: (s: KpModel) => boolean, withinMs = Infinity) =>
    practicable
      .map((kp) => ({ kp, s: states.get(kp.id) }))
      .filter(
        ({ s }) =>
          s !== undefined &&
          status(s) &&
          (touchedMs(s) ?? -Infinity) > nowMs - withinMs
      )
      .sort((a, b) => (touchedMs(b.s!) ?? 0) - (touchedMs(a.s!) ?? 0))

  // With an exam in the prep window, new topics outside it wait behind exam
  // prep (engine.md §11a); "Change focus" still opens them, and a picked
  // focus group never waits.
  const prepTopics = new Set(
    examsInPrep(input.exams, nowMs).flatMap((e) => e.topicIds)
  )
  const deferred = (kp: EngineKp) =>
    !scope && prepTopics.size > 0 && !prepTopics.has(kp.topicId)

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
  // Started KPs left alone for a week come back before new ones open: they
  // aren't frontier (they have a state), and their subtree waits on them.
  const stale = byRecent(
    (s) => s.status === "learning" || s.status === "needs_lesson"
  ).filter(({ s }) => (touchedMs(s!) ?? -Infinity) <= nowMs - RECENT_LEARNING_MS)
  const frontier = practicable
    .filter(
      (kp) =>
        !states.has(kp.id) &&
        // In a focus, a prerequisite outside the scope (untouched, earlier
        // chapter) is assumed known; routing checks it if the student struggles.
        kp.prerequisiteIds.every(
          (p) => states.get(p)?.status === "passed" || (scope !== null && !scope.has(p))
        )
    )
    .sort(
      (a, b) =>
        examRank(a) - examRank(b) ||
        a.topicOrder - b.topicOrder ||
        a.order - b.order
    )
  // Learn First: each new KP costs a lesson, so one opens at a time, and none
  // while a KP learned from its lesson has fewer than passMinAttempts answers.
  const learnFirst = input.learnFirst
  const fresh =
    learnFirst !== undefined &&
    practicable.some((kp) => {
      const s = states.get(kp.id)
      return (
        s?.status === "learning" &&
        s.lastLessonCompletedMs !== undefined &&
        s.nAttempts < learnFirst.passMinAttempts
      )
    })
  const opening = learnFirst ? (fresh ? [] : frontier.slice(0, 1)) : frontier
  const later: { kp: EngineKp; why: Why }[] = []
  const open: { kp: EngineKp; why: Why }[] = [
    ...stale.map(({ kp }) => ({ kp, why: "learning" as const })),
    ...opening.map((kp) => ({ kp, why: "frontier" as const })),
  ]
  for (const entry of open) {
    if (deferred(entry.kp)) {
      if (later.length < MAX_OPEN_KPS) later.push(entry)
      continue
    }
    if (pool.length >= MAX_OPEN_KPS) break
    pool.push(entry)
  }

  // Exam prep: varied problems on KPs already passed (engine.md §11a). After
  // learning and reviews, before new topics outside the exam.
  const prep = examPrepKps(
    practicable,
    states,
    cards,
    input.exams,
    input.examExposure ?? new Map(),
    nowMs,
    base,
    input.extraPrep
  )

  const recent = input.recentModes ?? []
  const reviewRun =
    recent.length >= REVIEW_RUN &&
    recent.slice(0, REVIEW_RUN).every((m) => m === "review")
  const anyPractice = pool.length + prep.length + later.length > 0
  // Optionally, a non-urgent review of a KP that open practice builds on
  // waits: a correct practice answer counts as its review (§4a).
  let waiting = due
  if (REVIEW_COMPRESSION.practiceCovers) {
    const practised = new Set(pool.flatMap(({ kp }) => [...ancestorsOf(kp.id, kpById)]))
    waiting = due.filter((d) => !practised.has(d.kp.id) || d.r < REVIEW_COMPRESSION.minR)
  }
  if (waiting.length > 0 && (!anyPractice || !reviewRun)) {
    return { kind: "review", kpId: waiting[0].kp.id }
  }

  const streakTopicId = enabled.find((k) => k.id === input.streak?.kpId)?.topicId
  const seed = input.seed ?? `${nowMs}`
  // Learn First: a new KP with a lesson starts with it, once due reviews are
  // done (old material before a long block of new).
  const practiceOrLesson = (pick: { kp: EngineKp; why: Why }): Activity => {
    if (pick.why !== "frontier" || !learnFirst?.lessonKpIds.has(pick.kp.id)) {
      return { kind: "practice", kpId: pick.kp.id, why: pick.why }
    }
    return due.length > 0
      ? { kind: "review", kpId: due[0].kp.id }
      : { kind: "lesson", kpId: pick.kp.id }
  }
  if (pool.length > 0) {
    // Learn First: the easier items right after a lesson come in a row.
    const afterLesson = learnFirst
      ? pool.find((p) => (states.get(p.kp.id)?.easyRemaining ?? 0) > 0)
      : undefined
    if (afterLesson) {
      return { kind: "practice", kpId: afterLesson.kp.id, why: afterLesson.why }
    }
    return practiceOrLesson(choosePracticeKp(pool, input.streak, streakTopicId, seed))
  }
  if (prep.length > 0) {
    // Mixed every item: an exam asks which method, not just how.
    // The nearest exam's KPs first; a later exam's wait until those are done.
    const pick = choosePracticeKp(
      prep
        .filter((p) => p.examMs === prep[0].examMs)
        .map((p) => ({ ...p, why: "consolidate" })),
      input.streak,
      streakTopicId,
      seed,
      1
    )
    return { kind: "consolidate", kpId: pick.kp.id, examMs: pick.examMs }
  }
  if (later.length > 0) {
    return practiceOrLesson(choosePracticeKp(later, input.streak, streakTopicId, seed))
  }

  const nextDue = enabled
    .map(reviewDue)
    .filter((d): d is number => d !== undefined)
  return nextDue.length > 0
    ? { kind: "caught_up", nextReviewMs: Math.min(...nextDue) }
    : { kind: "caught_up" }
}

/**
 * A focus group's practice scope (engine.md §4b): its enabled KPs plus the
 * prerequisites of theirs that have shown a gap: waiting on a lesson,
 * relearning, or being learned this week (a routed prerequisite). Untouched
 * earlier KPs stay out, so a late chapter opens at once instead of at its
 * roots; routing checks them when the student struggles or isn't ready.
 */
export function focusScope(
  focus: { topicIds: ReadonlySet<string> },
  enabled: readonly EngineKp[],
  states: ReadonlyMap<string, KpModel>,
  kpById: ReadonlyMap<string, EngineKp>,
  nowMs: number
): Set<string> {
  const gap = (s: KpModel | undefined) =>
    s !== undefined &&
    (s.status === "needs_lesson" ||
      s.status === "relearning" ||
      (s.status === "learning" &&
        (s.lastAttemptMs ?? s.lastLessonCompletedMs ?? -Infinity) >
          nowMs - RECENT_LEARNING_MS))
  const scope = new Set<string>()
  for (const kp of enabled) {
    if (!focus.topicIds.has(kp.topicId)) continue
    scope.add(kp.id)
    for (const id of ancestorsOf(kp.id, kpById)) {
      if (gap(states.get(id))) scope.add(id)
    }
  }
  return scope
}

/**
 * Interleaving (engine.md §4): stay on the streak KP for `run` items, then
 * rotate. Relearning comes first, then a KP from another topic, then any
 * other open KP, chosen at random.
 */
function choosePracticeKp<T extends { kp: EngineKp; why: string }>(
  pool: readonly T[],
  streak: NextActivityInput["streak"],
  streakTopicId: string | undefined,
  seed: string,
  run = INTERLEAVE_RUN
): T {
  const current = streak && pool.find((p) => p.kp.id === streak.kpId)
  if (current && streak.count < run) return current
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
