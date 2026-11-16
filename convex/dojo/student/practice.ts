import { MINUTE, RateLimiter } from "@convex-dev/rate-limiter"
import { v } from "convex/values"

import type { Doc, Id } from "../../_generated/dataModel"
import { components } from "../../_generated/api"
import {
  type MutationCtx,
  type QueryCtx,
  mutation,
  query,
} from "../../_generated/server"
import { fail } from "../../lib/identity"
import { effectiveCourseView, requireDojoStudent } from "../lib/access"
import type { CourseView } from "../lib/access"
import {
  isServable,
  lessonBlocks,
  loadActiveItems,
  loadCourseModel,
  modelToFields,
  rowToCard,
  rowToModel,
  toEngineItem,
  writeCard,
} from "../lib/courseModel"
import type { CourseModel } from "../lib/courseModel"
import { applyCredit } from "../lib/credit"
import { groupProgress, resolveFocus } from "../lib/focusGroups"
import { addDaily } from "../lib/daily"
import { implicitReviews, inferredCredit } from "../engine/credit"
import { pPass } from "../engine/pass"
import { pickProbeItem } from "../engine/probe"
import { lessonSlice, MAX_PREREQ_PROBES, routeLesson } from "../engine/routing"
import type { Offer } from "../engine/routing"
import {
  EXAM_PREP_TARGET,
  type ExamReady,
  examPrepProgress,
  examReadyOf,
  examsInPrep,
  nextActivity,
  pickItem,
} from "../engine/select"
import { stepAttempt } from "../engine/step"
import { attemptXp, passXp, trustedDay } from "../engine/xp"
import type {
  KpModel,
  Mode,
  TriggerReason,
} from "../engine/types"
import { attemptResponseValidator, responseTypeValidator } from "../validators"

import { hasCompletedAnySlice } from "./lessons"
import {
  loadExamExposure,
  loadLearnFirst,
  loadStreak,
  loadStudentState,
  reviewDueFn,
  touchEnrollment,
} from "./state"

/** engine.md §14: one submit per 2 s per student, with room for a short burst. */
const rateLimiter = new RateLimiter(components.rateLimiter, {
  dojoSubmit: { kind: "token bucket", rate: 1, period: 2000, capacity: 3 },
  dojoServe: { kind: "token bucket", rate: 30, period: MINUTE, capacity: 10 },
})

const MAX_ATTEMPTS_FOR_PICK = 100
const MAX_EXPOSURES = 500
/** engine.md §9: a review may be skipped twice, then it must be answered. */
const MAX_REVIEW_SKIPS = 2

/** What the client needs to show and grade one item (the key ships; SPEC decision 6). */
export type ServedItemPayload = {
  itemId: Id<"dojoItems">
  kpId: Id<"dojoKps">
  mode: Mode
  servedAtMs: number
  /** 1..5; the client predicts the XP an answer earns from it (engine/xp.ts). */
  difficulty: number
  format: "input" | "mcq"
  title?: string
  prompt: string
  /** Canonical order; the client shuffles. */
  options?: { markdown: string; mistake?: string; mistakeMessage?: string }[]
  correctIndex?: number
  /** A "select all that apply" item: every correct option. */
  correctIndices?: number[]
  answerSpec?: Doc<"dojoItems">["answerSpec"]
  explanation: string
  solutionSteps?: string[]
  answerHash: string
  /** Review mode only: the "Review · N left" header and the skip cap. */
  review?: { left: number; skipsLeft: number }
  /** A foundation question for `forKpId`, which builds on this item's KP. */
  probe?: { forKpId: Id<"dojoKps"> }
  /** Exam prep on a passed KP (engine.md §11a). */
  examPrep?: true
}

export function payload(
  item: Doc<"dojoItems">,
  served: Pick<Doc<"dojoServed">, "mode" | "servedAtMs" | "probe" | "examPrep">,
  review?: ServedItemPayload["review"]
): ServedItemPayload {
  return {
    itemId: item._id,
    kpId: item.kpId,
    mode: served.mode,
    servedAtMs: served.servedAtMs,
    difficulty: item.difficulty,
    format: item.format,
    title: item.title,
    prompt: item.prompt,
    options: item.options,
    correctIndex: item.correctIndex,
    ...(item.correctIndices ? { correctIndices: item.correctIndices } : {}),
    answerSpec: item.answerSpec,
    explanation: item.explanation,
    solutionSteps: item.solutionSteps,
    answerHash: item.answerHash,
    ...(review ? { review } : {}),
    ...(served.probe ? { probe: { forKpId: served.probe.targetKpId } } : {}),
    ...(served.examPrep ? { examPrep: true as const } : {}),
  }
}

/** Consecutive review skips at the end of this KP's log (voided rows count). */
async function trailingReviewSkips(
  ctx: QueryCtx | MutationCtx,
  uid: string,
  kpId: Id<"dojoKps">
): Promise<number> {
  const rows = await ctx.db
    .query("dojoAttempts")
    .withIndex("by_uid_and_kpId_and_answeredAtMs", (q) =>
      q.eq("uid", uid).eq("kpId", kpId)
    )
    .order("desc")
    .take(MAX_REVIEW_SKIPS + 1)
  let n = 0
  for (const r of rows) {
    if (r.mode === "review" && r.responseType === "skip") n++
    else break
  }
  return n
}

/**
 * The review header: KPs waiting for a review (due, or just missed and owed a
 * follow-up) including the one being served, and the skips left on it.
 */
async function reviewInfo(
  ctx: QueryCtx | MutationCtx,
  uid: string,
  view: CourseView,
  kpId: Id<"dojoKps">,
  model: CourseModel,
  states: Map<Id<"dojoKps">, Doc<"dojoKpStates">>,
  cards: Map<Id<"dojoKps">, Doc<"dojoCards">>,
  nowMs: number
): Promise<NonNullable<ServedItemPayload["review"]>> {
  const reviewDue = reviewDueFn(view, model.engineKpById, states, cards, nowMs)
  const waiting = new Set<string>([kpId])
  for (const kp of model.engineKps) {
    if (!kp.enabled) continue
    const state = states.get(kp.id as Id<"dojoKps">)
    if (
      (reviewDue(kp.id) ?? Infinity) <= nowMs ||
      (state?.status === "passed" && state.consecutiveReviewIncorrect >= 1)
    ) {
      waiting.add(kp.id)
    }
  }
  return {
    left: waiting.size,
    skipsLeft: Math.max(
      MAX_REVIEW_SKIPS - (await trailingReviewSkips(ctx, uid, kpId)),
      0
    ),
  }
}

export type ServeResult =
  | { kind: "item"; item: ServedItemPayload }
  | { kind: "caught_up"; nextReviewMs?: number; examReady?: ExamReady }
  | { kind: "no_items"; kpId: Id<"dojoKps"> }
  /** Every KP of the student's focus group is passed; they choose what's next. */
  | { kind: "focus_done"; groupKey: string; title: string }
  /** Learn First (engine.md §4c): a new KP opens with its lesson slice. */
  | {
      kind: "lesson"
      kpId: Id<"dojoKps">
      kpTitle: string
      lessonKey: string
      estMinutes: number
      examples: number
      checks: number
    }

async function requireView(
  ctx: MutationCtx,
  uid: string,
  courseId: Id<"dojoCourses">
): Promise<CourseView> {
  const view = await effectiveCourseView(ctx, uid, courseId)
  if (!view) fail("Course not found.")
  return view
}

export type ServedAnswer = NonNullable<Doc<"dojoServed">["answered"]>

/** What the practice screen shows: the served item and, once answered, its result. */
export type CurrentItem = { item: ServedItemPayload; answered: ServedAnswer | null }

async function servedRowOf(
  ctx: QueryCtx | MutationCtx,
  uid: string,
  courseId: Id<"dojoCourses">
): Promise<Doc<"dojoServed"> | null> {
  return await ctx.db
    .query("dojoServed")
    .withIndex("by_uid_and_courseId", (q) =>
      q.eq("uid", uid).eq("courseId", courseId)
    )
    .first()
}

/** The served row is for `kpId`'s focus (a foundation question belongs to the KP it was asked for). */
function onFocus(
  row: Pick<Doc<"dojoServed">, "kpId" | "probe">,
  kpId: Id<"dojoKps"> | undefined
): boolean {
  return kpId == null || kpId === row.kpId || kpId === row.probe?.targetKpId
}

/**
 * The item on the student's screen. The practice screen renders only this:
 * it changes when the student moves on (`advance`, a focus change), never
 * because a query reloaded. No clock argument, so it never resubscribes.
 */
export const getCurrent = query({
  args: { courseId: v.id("dojoCourses") },
  handler: async (ctx, args): Promise<CurrentItem | null> => {
    const user = await requireDojoStudent(ctx)
    const view = await effectiveCourseView(ctx, user.uid, args.courseId)
    if (!view) return null
    const row = await servedRowOf(ctx, user.uid, args.courseId)
    if (!row) return null
    const item = await ctx.db.get("dojoItems", row.itemId)
    if (!item) return null
    // A retired item that's still unanswered: `serveNext` replaces it.
    if (!row.answered && !isServable(item, view)) return null
    return {
      item: payload(item, row, row.review),
      answered: row.answered ?? null,
    }
  },
})

/**
 * Makes sure an item is served (engine.md §4–5). The served row is kept,
 * answered or not, unless `kpId` changes the focus (an unanswered item of
 * another KP is dropped; it never became an attempt) or its unanswered item
 * was retired. Only then is a new item picked. Safe to call again: moving
 * past an answered item is `advance`, never this.
 * `review` with `kpId` reviews that KP now if it's passed (the `review_first`
 * offer, engine.md §7): an early review, which FSRS handles natively.
 * `extraPrep` ("Keep practising") serves exam prep past its target.
 * `reviewsFirst` (the fading-topics quest) serves every due review before
 * anything else.
 */
export const serveNext = mutation({
  args: {
    courseId: v.id("dojoCourses"),
    kpId: v.optional(v.id("dojoKps")),
    review: v.optional(v.boolean()),
    extraPrep: v.optional(v.boolean()),
    reviewsFirst: v.optional(v.boolean()),
  },
  handler: async (ctx, args): Promise<ServeResult> => {
    const user = await requireDojoStudent(ctx)
    const view = await requireView(ctx, user.uid, args.courseId)
    const limited = await rateLimiter.limit(ctx, "dojoServe", { key: user.uid })
    if (!limited.ok) fail("Too many requests. Wait a moment.")
    const nowMs = Date.now()

    const servedRow = await servedRowOf(ctx, user.uid, args.courseId)
    if (servedRow) {
      const item = await ctx.db.get("dojoItems", servedRow.itemId)
      const keep =
        item != null &&
        (servedRow.answered != null || isServable(item, view)) &&
        onFocus(servedRow, args.kpId) &&
        !(args.review && servedRow.answered) &&
        // The fading-topics quest drops an unanswered practice item for a review.
        !(args.reviewsFirst && !servedRow.answered && servedRow.mode !== "review")
      if (keep) {
        await touchEnrollment(ctx, user.uid, view, nowMs)
        return { kind: "item", item: payload(item, servedRow, servedRow.review) }
      }
      await ctx.db.delete("dojoServed", servedRow._id)
    }
    return await pickAndServe(ctx, user.uid, view, args, nowMs)
  },
})

/**
 * Moves past the answered item the student is reading: serves the queued
 * foundation question, or picks the next item for `kpId`'s focus.
 * `servedAtMs` names the item being left, so a double click or a stale tab
 * can't skip the one after it. Returns null when that item isn't current.
 */
export const advance = mutation({
  args: {
    courseId: v.id("dojoCourses"),
    servedAtMs: v.number(),
    kpId: v.optional(v.id("dojoKps")),
    extraPrep: v.optional(v.boolean()),
    reviewsFirst: v.optional(v.boolean()),
  },
  handler: async (ctx, args): Promise<ServeResult | null> => {
    const user = await requireDojoStudent(ctx)
    const view = await requireView(ctx, user.uid, args.courseId)
    const row = await servedRowOf(ctx, user.uid, args.courseId)
    if (!row || row.servedAtMs !== args.servedAtMs || !row.answered) return null
    const limited = await rateLimiter.limit(ctx, "dojoServe", { key: user.uid })
    if (!limited.ok) fail("Too many requests. Wait a moment.")
    const nowMs = Date.now()
    await ctx.db.delete("dojoServed", row._id)

    const queued = row.next
    if (queued && onFocus({ kpId: queued.kpId, probe: queued.probe }, args.kpId)) {
      const item = await ctx.db.get("dojoItems", queued.itemId)
      if (item && isServable(item, view)) {
        const served = {
          mode: "practice" as const,
          servedAtMs: nowMs,
          probe: queued.probe,
        }
        await ctx.db.insert("dojoServed", {
          uid: user.uid,
          courseId: args.courseId,
          kpId: queued.kpId,
          itemId: queued.itemId,
          targetP: 0.5,
          ...served,
        })
        await touchEnrollment(ctx, user.uid, view, nowMs)
        return { kind: "item", item: payload(item, served) }
      }
    }
    return await pickAndServe(
      ctx,
      user.uid,
      view,
      {
        courseId: args.courseId,
        kpId: args.kpId,
        extraPrep: args.extraPrep,
        reviewsFirst: args.reviewsFirst,
      },
      nowMs
    )
  },
})

/** Picks a new item and records it as the served row. There must be none. */
async function pickAndServe(
  ctx: MutationCtx,
  uid: string,
  view: CourseView,
  args: {
    courseId: Id<"dojoCourses">
    kpId?: Id<"dojoKps">
    review?: boolean
    extraPrep?: boolean
    reviewsFirst?: boolean
  },
  nowMs: number
): Promise<ServeResult> {
  const model = await loadCourseModel(ctx, view)
  const { states, cards } = await loadStudentState(ctx, uid, view.progressCourseId)

  let kpId: Id<"dojoKps">
  let mode: Mode = "practice"
  let examPrep = false
  if (args.kpId) {
    const kp = model.engineKpById.get(args.kpId)
    if (!kp || !kp.enabled) fail("That topic isn't available.")
    kpId = args.kpId
    const passed = states.get(kpId)?.status === "passed"
    if (args.review && passed) mode = "review"
    // A passed focus in an exam's prep window is exam prep, as from Continue.
    else if (
      passed &&
      examsInPrep(view.exams, nowMs).some((e) => e.topicIds.includes(kp.topicId))
    ) {
      examPrep = true
    }
  } else {
    const focus = await resolveFocus(ctx, uid, view, model)
    if (focus) {
      const { passed, total } = groupProgress(focus, states)
      if (passed >= total) {
        return { kind: "focus_done", groupKey: focus.key, title: focus.title }
      }
    }
    const engineStates = new Map(
      [...states].map(([id, row]) => [id as string, rowToModel(row)])
    )
    const examExposure = await loadExamExposure(
      ctx,
      uid,
      view,
      model.engineKps,
      states,
      nowMs
    )
    const activity = nextActivity({
      kps: model.engineKps,
      states: engineStates,
      cards: new Map(
        [...cards].map(([id, row]) => [id, rowToCard(row)!] as const)
      ),
      exams: view.exams,
      nowMs,
      settings: view.settings,
      examExposure,
      extraPrep: args.extraPrep === true,
      reviewsFirst: args.reviewsFirst === true,
      ...(focus ? { focus } : {}),
      ...(await loadLearnFirst(ctx, uid, view, model)),
      ...(await loadStreak(ctx, uid, states)),
    })
    if (activity.kind === "caught_up") {
      const examReady = examReadyOf(
        examPrepProgress(model.engineKps, engineStates, view.exams, examExposure, nowMs)
      )
      return {
        kind: "caught_up",
        ...(activity.nextReviewMs != null
          ? { nextReviewMs: activity.nextReviewMs }
          : {}),
        ...(examReady ? { examReady } : {}),
      }
    }
    if (activity.kind === "served") fail("Unexpected served activity.")
    kpId = activity.kpId as Id<"dojoKps">
    if (activity.kind === "lesson") {
      // Nothing is served: the lesson card is recomputed until the student
      // takes the lesson or picks "Questions first" (`?start=`).
      const card = await learnFirstCard(ctx, uid, model, kpId)
      if (card) return card
    }
    if (activity.kind === "review") mode = "review"
    if (activity.kind === "consolidate") examPrep = true
  }

  const items = await loadActiveItems(ctx, kpId, view)
  if (items.length === 0) return { kind: "no_items", kpId }

  const attempts = await ctx.db
    .query("dojoAttempts")
    .withIndex("by_uid_and_kpId_and_answeredAtMs", (q) =>
      q.eq("uid", uid).eq("kpId", kpId)
    )
    .order("desc")
    .take(MAX_ATTEMPTS_FOR_PICK)
  const exposures = await ctx.db
    .query("dojoExposures")
    .withIndex("by_uid_and_courseId", (q) =>
      q.eq("uid", uid).eq("courseId", view.progressCourseId)
    )
    .take(MAX_EXPOSURES)

  const stateRow = states.get(kpId) ?? null
  const picked = pickItem({
    items: items.map(toEngineItem),
    model: rowToModel(stateRow),
    mode,
    settings: view.settings,
    attempts: attempts.map((a) => ({ itemId: a.itemId, atMs: a.answeredAtMs })),
    exposedKeys: new Set(exposures.map((e) => e.itemOrCheckKey)),
    nowMs,
    seed: `${uid}:${nowMs}`,
    ...(examPrep ? { targetOverride: EXAM_PREP_TARGET } : {}),
    // Learning: rank on-target items by what they'd settle. Reviews, exam
    // prep and practice on a passed KP just want an on-target, varied item.
    ...(mode === "practice" && !examPrep && stateRow?.status !== "passed"
      ? { kp: model.engineKpById.get(kpId) }
      : {}),
  })
  if (!picked) return { kind: "no_items", kpId }
  const item = items.find((i) => i._id === picked.item.id)!

  const served = {
    mode,
    servedAtMs: nowMs,
    ...(mode === "review"
      ? { review: await reviewInfo(ctx, uid, view, kpId, model, states, cards, nowMs) }
      : {}),
    ...(examPrep ? { examPrep: true } : {}),
  }
  await ctx.db.insert("dojoServed", {
    uid,
    courseId: args.courseId,
    kpId,
    itemId: item._id,
    targetP: picked.targetP,
    ...served,
  })
  await touchEnrollment(ctx, uid, view, nowMs)
  return { kind: "item", item: payload(item, served, served.review) }
}

/**
 * The Learn First card for a new KP: its topic's full lesson, cut to the KP's
 * slice. Null when the slice is empty, and the KP is practised instead.
 */
async function learnFirstCard(
  ctx: MutationCtx,
  uid: string,
  model: CourseModel,
  kpId: Id<"dojoKps">
): Promise<ServeResult | null> {
  const kp = model.kps.find((k) => k._id === kpId)
  const entry = model.lessons.find(
    (l) => l.topicId === kp?.topicId && l.kind === "full" && l.enabled
  )
  const lesson = entry ? await ctx.db.get("dojoLessons", entry.id as Id<"dojoLessons">) : null
  if (!kp || !lesson) return null
  const all = await lessonBlocks(ctx, lesson)
  const part = lessonSlice(
    all.map((b, index) => ({ ...b, index, kpId: b.kpId as string | undefined })),
    kpId,
    await hasCompletedAnySlice(ctx, uid, lesson._id)
  )
  if (part.length === 0) return null
  return {
    kind: "lesson",
    kpId,
    kpTitle: kp.title,
    lessonKey: lesson.key,
    estMinutes: Math.max(1, Math.round((lesson.estMinutes * part.length) / all.length)),
    examples: part.filter((b) => b.role === "example").length,
    checks: part.filter((b) => b.checkKey).length,
  }
}

export type SubmitResult = {
  /** For "Report a problem" on the answer just given. */
  attemptId: Id<"dojoAttempts">
  kpId: Id<"dojoKps">
  status: KpModel["status"]
  pPass: number
  nAttempts: number
  /** This attempt passed the KP: play the pass moment. */
  passedNow: boolean
  offer: SubmitOffer | null
  /** Earned by this answer (engine/xp.ts). */
  xp?: number
}

export type SubmitOffer =
  | {
      kind: "lesson"
      lessonId: Id<"dojoLessons">
      lessonKey: string
      kpId: Id<"dojoKps">
      reason: TriggerReason
      /** The missed item's worked example: the lesson opens on that section. */
      sectionKey?: string
    }
  | { kind: "review_first"; kpId: Id<"dojoKps">; thenKpId: Id<"dojoKps"> }
  /** The next item is already served: one question on `kpId`, which `thenKpId` builds on. */
  | { kind: "probe"; kpId: Id<"dojoKps">; thenKpId: Id<"dojoKps"> }
  | {
      kind: "didnt_help"
      kpId: Id<"dojoKps">
      alternativeLessonId?: Id<"dojoLessons">
      alternativeLessonKey?: string
      /** Belongs to a class: the "your teacher has been let know" line shows. */
      hasClass: boolean
    }

/**
 * engine.md §14. The student's browser already graded the answer
 * (features/dojo/grade.ts), so feedback never waits for this; the server
 * stores the raw response, runs the one engine transition and returns the
 * progress and any lesson offer.
 */
export const submitAttempt = mutation({
  args: {
    courseId: v.id("dojoCourses"),
    itemId: v.id("dojoItems"),
    responseType: responseTypeValidator,
    response: v.optional(attemptResponseValidator),
    correct: v.optional(v.boolean()),
    answerHash: v.string(),
    /** Student-local "YYYY-MM-DD", for the daily goal. */
    day: v.optional(v.string()),
  },
  handler: async (ctx, args): Promise<SubmitResult> => {
    const user = await requireDojoStudent(ctx)
    const view = await requireView(ctx, user.uid, args.courseId)
    const limited = await rateLimiter.limit(ctx, "dojoSubmit", { key: user.uid })
    if (!limited.ok) fail("Slow down a little.")
    const nowMs = Date.now()

    const served = await servedRowOf(ctx, user.uid, args.courseId)
    if (!served || served.itemId !== args.itemId) {
      fail("That question is no longer current.")
    }
    if (served.answered) fail("That question is already answered.")
    const item = await ctx.db.get("dojoItems", served.itemId)
    if (!item) fail("Question not found.")
    if (
      args.responseType === "skip" &&
      served.mode === "review" &&
      (await trailingReviewSkips(ctx, user.uid, item.kpId)) >= MAX_REVIEW_SKIPS
    ) {
      fail("This review can't be skipped again.")
    }

    // ── Validate what the client sent against the item ──
    let correct: boolean | undefined
    let mistake: string | undefined
    if (args.responseType === "answer") {
      if (!args.response || args.correct === undefined) {
        fail("An answer needs a response.")
      }
      if (args.response.kind === "option") {
        const options = item.options ?? []
        if (
          item.format !== "mcq" ||
          item.correctIndices ||
          !Number.isInteger(args.response.index) ||
          args.response.index < 0 ||
          args.response.index >= options.length
        ) {
          fail("Invalid option.")
        }
        mistake = options[args.response.index].mistake
      } else if (args.response.kind === "options") {
        // A multi-select: distinct, in-range picks on a multi-select item. No mistake tag.
        const options = item.options ?? []
        const picks = args.response.indices
        if (
          item.format !== "mcq" ||
          !item.correctIndices ||
          picks.length === 0 ||
          new Set(picks).size !== picks.length ||
          picks.some((i) => !Number.isInteger(i) || i < 0 || i >= options.length)
        ) {
          fail("Invalid options.")
        }
      } else if (item.format !== "input") {
        fail("Invalid response for this question.")
      }
      correct = args.correct
    } else {
      if (args.response !== undefined) fail("Only answers carry a response.")
      correct = args.responseType === "dont_know" ? false : undefined
    }

    const kp = await ctx.db.get("dojoKps", item.kpId)
    if (!kp) fail("Knowledge point not found.")

    const model = await loadCourseModel(ctx, view)
    const { states, cards } = await loadStudentState(ctx, user.uid, view.progressCourseId)
    const stateRow = states.get(kp._id) ?? null
    const cardRow = cards.get(kp._id) ?? null

    // ── The one engine transition (engine/step.ts) ──
    const result = stepAttempt(
      { model: rowToModel(stateRow), card: rowToCard(cardRow) },
      {
        atMs: nowMs,
        mode: served.mode,
        responseType: args.responseType,
        correct,
        ...(served.probe ? { probe: true } : {}),
      },
      kp,
      toEngineItem(item),
      view.settings
    )

    // ── Writes ──
    const xp =
      attemptXp({ responseType: args.responseType, correct }) +
      passXp(result.passedNow, stateRow?.passedAtMs !== undefined)
    await addDaily(ctx, {
      uid: user.uid,
      day: trustedDay(args.day, nowMs),
      courseId: view.progressCourseId,
      xp,
      review: served.mode === "review" && correct === true,
      passed: result.passedNow,
    })
    const afterLessonId = await afterLessonFor(
      ctx,
      user.uid,
      kp._id,
      stateRow?.easyRemaining ?? 0
    )
    const attemptId = await ctx.db.insert("dojoAttempts", {
      uid: user.uid,
      courseId: view.progressCourseId,
      kpId: kp._id,
      itemId: item._id,
      mode: served.mode,
      responseType: args.responseType,
      response: args.response,
      correct,
      mistake,
      answerHash: args.answerHash,
      ...(afterLessonId ? { afterLessonId } : {}),
      ...(served.probe ? { probe: true } : {}),
      servedAtMs: served.servedAtMs,
      answeredAtMs: nowMs,
      disputed: false,
      voided: false,
      xp,
    })
    await bumpItemStats(ctx, item, args.responseType, args.response, correct, mistake)

    // A trigger routes from the KP answered; a foundation question routes
    // again from the KP it was asked for, with this answer added.
    const routing =
      served.probe && correct !== undefined
        ? {
            targetKpId: served.probe.targetKpId,
            reason: served.probe.reason,
            results: [...served.probe.results, { kpId: kp._id, correct }],
            sectionKey: served.probe.sectionKey,
          }
        : result.trigger
          ? {
              targetKpId: kp._id,
              reason: result.trigger.reason,
              results: [],
              sectionKey: item.sectionKey,
            }
          : null
    // The section a lesson offer opens on: this item's worked example for a
    // lesson on its own KP (a missed foundation question included), the
    // triggering item's for one on the KP the questions were asked for.
    const sectionFor = (offerKpId: string) =>
      offerKpId === kp._id
        ? item.sectionKey
        : offerKpId === routing?.targetKpId
          ? routing.sectionKey
          : undefined
    let offer: Offer | null = null
    let next: Doc<"dojoServed">["next"]
    let pending: Pick<
      Doc<"dojoKpStates">,
      "pendingLessonId" | "pendingTriggerReason" | "pendingSectionKey"
    > = {
      pendingLessonId: stateRow?.pendingLessonId,
      pendingTriggerReason: stateRow?.pendingTriggerReason,
      pendingSectionKey: stateRow?.pendingSectionKey,
    }
    if (routing) {
      const routed = await routeAndOffer(ctx, {
        uid: user.uid,
        view,
        model,
        states,
        cards,
        ...routing,
        answered: { kpId: kp._id, status: result.model.status },
        nowMs,
      })
      offer = routed.offer
      next = routed.next
      const lesson =
        offer.kind === "lesson"
          ? { lessonId: offer.lessonId, reason: offer.reason }
          : offer.kind === "didnt_help" && offer.alternativeLessonId
            ? { lessonId: offer.alternativeLessonId, reason: routing.reason }
            : null
      if (lesson && offer.kpId === kp._id) {
        pending = {
          pendingLessonId: lesson.lessonId as Id<"dojoLessons">,
          pendingTriggerReason: lesson.reason,
          pendingSectionKey: sectionFor(offer.kpId),
        }
      } else if (lesson) {
        // The lesson is for another KP (a prerequisite, or the KP a
        // foundation question was asked for): it waits there.
        await setPendingLesson(ctx, {
          uid: user.uid,
          courseId: view.progressCourseId,
          kpId: offer.kpId as Id<"dojoKps">,
          row: states.get(offer.kpId as Id<"dojoKps">) ?? null,
          lessonId: lesson.lessonId as Id<"dojoLessons">,
          reason: lesson.reason,
          sectionKey: sectionFor(offer.kpId),
        })
      }
    }

    const fields = {
      ...modelToFields(result.model),
      pendingLessonId: result.passedNow ? undefined : pending.pendingLessonId,
      pendingTriggerReason: result.passedNow
        ? undefined
        : pending.pendingTriggerReason,
      pendingSectionKey: result.passedNow ? undefined : pending.pendingSectionKey,
    }
    if (stateRow) {
      await ctx.db.patch("dojoKpStates", stateRow._id, fields)
    } else {
      await ctx.db.insert("dojoKpStates", {
        uid: user.uid,
        courseId: view.progressCourseId,
        kpId: kp._id,
        replayVersion: 0,
        ...fields,
      })
    }
    if (result.card) {
      await writeCard(ctx, user.uid, view.progressCourseId, kp._id, cardRow, result.card)
    }

    // ── Implicit credit down the graph (engine.md §4a) ──
    const credit = {
      uid: user.uid,
      courseId: view.progressCourseId,
      nowMs,
      settings: view.settings,
      states,
      cards,
    }
    if (correct) {
      await applyCredit(ctx, {
        ...credit,
        kind: "implicit_review",
        kpIds: implicitReviews(
          kp._id,
          model.engineKpById,
          reviewDueFn(view, model.engineKpById, states, cards, nowMs),
          nowMs
        ),
      })
    }
    if (result.passedNow) {
      await applyCredit(ctx, {
        ...credit,
        kind: "inferred_pass",
        kpIds: inferredCredit([kp._id], model.engineKpById, states),
      })
    }

    const submitResult: SubmitResult = {
      attemptId,
      kpId: kp._id,
      status: result.model.status,
      pPass: pPass(result.model, kp),
      nAttempts: result.model.nAttempts,
      passedNow: result.passedNow,
      offer: offer
        ? await toSubmitOffer(ctx, offer, view, sectionFor(offer.kpId))
        : null,
      xp,
    }
    // The item stays on screen, answered, until the student moves on (`advance`).
    await ctx.db.patch("dojoServed", served._id, {
      answered: {
        responseType: args.responseType,
        ...(args.response ? { response: args.response } : {}),
        ...(correct !== undefined ? { correct } : {}),
        result: submitResult,
      },
      ...(next ? { next } : {}),
    })
    return submitResult
  },
})

export type NotReadyResult =
  /** A foundation question is served now; the practice screen shows it. */
  | { kind: "probe"; kpId: Id<"dojoKps">; thenKpId: Id<"dojoKps"> }
  /** A prerequisite needs its lesson first. */
  | { kind: "lesson"; lessonKey: string; kpId: Id<"dojoKps"> }
  | { kind: "review_first"; kpId: Id<"dojoKps">; thenKpId: Id<"dojoKps"> }
  /** Nothing below is missing: go on with the KP's own lesson. */
  | { kind: "ready" }

/**
 * "I'm not ready" (engine.md §6) on a KP's lesson card or inside its lesson:
 * prerequisite routing from that KP, as a trigger would run it. The
 * foundation questions are on its direct prerequisites, and routing goes
 * deeper only under one the student misses.
 */
export const notReady = mutation({
  args: { courseId: v.id("dojoCourses"), kpId: v.id("dojoKps") },
  handler: async (ctx, args): Promise<NotReadyResult> => {
    const user = await requireDojoStudent(ctx)
    const view = await requireView(ctx, user.uid, args.courseId)
    const limited = await rateLimiter.limit(ctx, "dojoServe", { key: user.uid })
    if (!limited.ok) fail("Too many requests. Wait a moment.")
    const nowMs = Date.now()
    const model = await loadCourseModel(ctx, view)
    if (!model.engineKpById.has(args.kpId)) fail("That topic isn't available.")
    const { states, cards } = await loadStudentState(ctx, user.uid, view.progressCourseId)

    const { offer, next } = await routeAndOffer(ctx, {
      uid: user.uid,
      view,
      model,
      states,
      cards,
      targetKpId: args.kpId,
      reason: "not_ready",
      results: [],
      answered: { kpId: args.kpId, status: rowToModel(states.get(args.kpId) ?? null).status },
      nowMs,
    })

    if (next) {
      // The question replaces whatever was on screen (it was never answered
      // for this KP, or the student has moved past it).
      const served = await servedRowOf(ctx, user.uid, args.courseId)
      if (served) await ctx.db.delete("dojoServed", served._id)
      await ctx.db.insert("dojoServed", {
        uid: user.uid,
        courseId: args.courseId,
        kpId: next.kpId,
        itemId: next.itemId,
        targetP: 0.5,
        mode: "practice",
        servedAtMs: nowMs,
        probe: next.probe,
      })
      await touchEnrollment(ctx, user.uid, view, nowMs)
      return { kind: "probe", kpId: next.kpId, thenKpId: args.kpId }
    }
    if (offer.kpId === args.kpId) return { kind: "ready" }
    if (offer.kind === "review_first") {
      return {
        kind: "review_first",
        kpId: offer.kpId as Id<"dojoKps">,
        thenKpId: args.kpId,
      }
    }
    const lessonId =
      offer.kind === "lesson"
        ? offer.lessonId
        : offer.kind === "didnt_help"
          ? offer.alternativeLessonId
          : undefined
    // A prerequisite whose lesson was just taken: practise it instead.
    if (!lessonId) return { kind: "review_first", kpId: offer.kpId as Id<"dojoKps">, thenKpId: args.kpId }
    await setPendingLesson(ctx, {
      uid: user.uid,
      courseId: view.progressCourseId,
      kpId: offer.kpId as Id<"dojoKps">,
      row: states.get(offer.kpId as Id<"dojoKps">) ?? null,
      lessonId: lessonId as Id<"dojoLessons">,
      reason: offer.kind === "lesson" ? offer.reason : "not_ready",
      sectionKey: undefined,
    })
    return {
      kind: "lesson",
      lessonKey: await lessonKeyOf(ctx, lessonId),
      kpId: offer.kpId as Id<"dojoKps">,
    }
  },
})

async function lessonKeyOf(
  ctx: MutationCtx,
  lessonId: string
): Promise<string> {
  const lesson = await ctx.db.get("dojoLessons", lessonId as Id<"dojoLessons">)
  if (!lesson) fail("Lesson not found.")
  return lesson.key
}

async function toSubmitOffer(
  ctx: MutationCtx,
  offer: Offer,
  view: CourseView,
  sectionKey: string | undefined
): Promise<SubmitOffer> {
  switch (offer.kind) {
    case "lesson":
      return {
        kind: "lesson",
        lessonId: offer.lessonId as Id<"dojoLessons">,
        lessonKey: await lessonKeyOf(ctx, offer.lessonId),
        kpId: offer.kpId as Id<"dojoKps">,
        reason: offer.reason,
        ...(sectionKey ? { sectionKey } : {}),
      }
    case "review_first":
    case "probe":
      return {
        kind: offer.kind,
        kpId: offer.kpId as Id<"dojoKps">,
        thenKpId: offer.thenKpId as Id<"dojoKps">,
      }
    case "didnt_help":
      return {
        kind: "didnt_help",
        kpId: offer.kpId as Id<"dojoKps">,
        hasClass: view.classIds.length > 0,
        ...(offer.alternativeLessonId
          ? {
              alternativeLessonId: offer.alternativeLessonId as Id<"dojoLessons">,
              alternativeLessonKey: await lessonKeyOf(
                ctx,
                offer.alternativeLessonId
              ),
            }
          : {}),
      }
  }
}

const POST_LESSON_TAGGED_ATTEMPTS = 5

/**
 * engine.md §5: tag attempts that follow a completed slice, while the easier
 * items last and for at least the first few, so lesson analytics can compare.
 */
async function afterLessonFor(
  ctx: MutationCtx,
  uid: string,
  kpId: Id<"dojoKps">,
  easyRemaining: number
): Promise<Id<"dojoLessons"> | undefined> {
  const progress = await ctx.db
    .query("dojoLessonProgress")
    .withIndex("by_uid_and_kpId_and_offeredAtMs", (q) =>
      q.eq("uid", uid).eq("kpId", kpId)
    )
    .order("desc")
    .take(20)
  const completed = progress
    .filter((p) => p.status === "completed" && p.completedAtMs !== undefined)
    .sort((a, b) => b.completedAtMs! - a.completedAtMs!)[0]
  if (!completed) return undefined
  if (easyRemaining > 0) return completed.lessonId
  const since = await ctx.db
    .query("dojoAttempts")
    .withIndex("by_uid_and_kpId_and_answeredAtMs", (q) =>
      q.eq("uid", uid).eq("kpId", kpId).gte("answeredAtMs", completed.completedAtMs!)
    )
    .take(POST_LESSON_TAGGED_ATTEMPTS)
  return since.length < POST_LESSON_TAGGED_ATTEMPTS
    ? completed.lessonId
    : undefined
}

async function bumpItemStats(
  ctx: MutationCtx,
  item: Doc<"dojoItems">,
  responseType: "answer" | "skip" | "dont_know",
  response:
    | { kind: "option"; index: number }
    | { kind: "options"; indices: number[] }
    | { kind: "math"; value: unknown }
    | undefined,
  correct: boolean | undefined,
  mistake: string | undefined
) {
  const row = await ctx.db
    .query("dojoItemStats")
    .withIndex("by_itemId", (q) => q.eq("itemId", item._id))
    .first()
  const optionCounts =
    item.format === "mcq" ? (row?.optionCounts ?? item.options?.map(() => 0) ?? []) : undefined
  if (optionCounts && response?.kind === "option") {
    optionCounts[response.index] = (optionCounts[response.index] ?? 0) + 1
  }
  // A multi-select counts every option ticked.
  if (optionCounts && response?.kind === "options") {
    for (const i of response.indices) optionCounts[i] = (optionCounts[i] ?? 0) + 1
  }
  const mistakeCounts = { ...(row?.mistakeCounts ?? {}) }
  if (mistake) mistakeCounts[mistake] = (mistakeCounts[mistake] ?? 0) + 1
  const next = {
    attempts: (row?.attempts ?? 0) + (responseType === "skip" ? 0 : 1),
    correct: (row?.correct ?? 0) + (correct === true ? 1 : 0),
    dontKnow: (row?.dontKnow ?? 0) + (responseType === "dont_know" ? 1 : 0),
    skips: (row?.skips ?? 0) + (responseType === "skip" ? 1 : 0),
    optionCounts,
    mistakeCounts,
  }
  if (row) await ctx.db.patch("dojoItemStats", row._id, next)
  else await ctx.db.insert("dojoItemStats", { itemId: item._id, ...next })
}

/**
 * engine.md §6–7: where a trigger sends the student. Stores the offer (a
 * `dojoLessonProgress` row, once). A foundation question is picked now and
 * returned as `next`, which `advance` serves. "Lesson didn't help" upserts
 * the inbox flag (engine.md §7).
 */
async function routeAndOffer(
  ctx: MutationCtx,
  input: {
    uid: string
    view: CourseView
    model: CourseModel
    states: Map<string, Doc<"dojoKpStates">>
    cards: Map<string, Doc<"dojoCards">>
    targetKpId: Id<"dojoKps">
    reason: TriggerReason
    /** Foundation questions already answered for this trigger. */
    results: { kpId: Id<"dojoKps">; correct: boolean }[]
    /** The triggering item's worked example (a section of `targetKpId`). */
    sectionKey?: string
    /** The KP just answered, with its status after the attempt. */
    answered: { kpId: Id<"dojoKps">; status: KpModel["status"] }
    nowMs: number
  }
): Promise<{ offer: Offer; next?: Doc<"dojoServed">["next"] }> {
  const { uid, view, model, states, cards, targetKpId, answered, nowMs } = input

  const progress = await ctx.db
    .query("dojoLessonProgress")
    .withIndex("by_uid_and_kpId_and_offeredAtMs", (q) => q.eq("uid", uid))
    .order("desc")
    .take(300)
  const completed = progress
    .filter(
      (p) => p.status === "completed" && p.courseId === view.progressCourseId
    )
    .map((p) => ({
      lessonId: p.lessonId as string,
      kpId: p.kpId as string,
      atMs: p.completedAtMs ?? p.offeredAtMs,
    }))

  // In a focus group, earlier chapters the student hasn't touched are taken
  // as known once the foundation questions run out (engine.md §4b, §7).
  const focus = await resolveFocus(ctx, uid, view, model)
  const assumed = (id: string) => {
    const topicId = model.engineKpById.get(id)?.topicId
    return focus !== null && topicId !== undefined && !focus.topicIds.has(topicId)
  }

  // A KP picked for a question but without one to ask is routed past.
  const noItems = new Set<string>()
  const route = () =>
    routeLesson(targetKpId, input.reason, {
      kps: model.engineKpById,
      status: (id) =>
        id === answered.kpId
          ? answered.status
          : states.get(id as Id<"dojoKps">)?.status,
      card: (id) => rowToCard(cards.get(id as Id<"dojoKps">) ?? null),
      lessons: model.lessons,
      completed,
      nowMs,
      settings: view.settings,
      probeable: (id) =>
        !noItems.has(id) && (model.engineKpById.get(id)?.enabled ?? false),
      probed: new Map(input.results.map((r) => [r.kpId as string, r.correct])),
      probesLeft: MAX_PREREQ_PROBES - input.results.length,
      assumed,
    })
  let offer = route()
  while (offer.kind === "probe") {
    const probeKpId = offer.kpId as Id<"dojoKps">
    const probeKp = model.engineKpById.get(probeKpId)
    const items = await loadActiveItems(ctx, probeKpId, view)
    const recent = await ctx.db
      .query("dojoAttempts")
      .withIndex("by_uid_and_kpId_and_answeredAtMs", (q) =>
        q.eq("uid", uid).eq("kpId", probeKpId)
      )
      .order("desc")
      .take(MAX_ATTEMPTS_FOR_PICK)
    const picked = pickProbeItem(
      items.map(toEngineItem),
      probeKp?.passB ?? 0,
      new Set(recent.map((a) => a.itemId as string)),
      `${uid}:${nowMs}`
    )
    if (!picked) {
      noItems.add(probeKpId)
      offer = route()
      continue
    }
    return {
      offer,
      next: {
        kpId: probeKpId,
        itemId: picked.id as Id<"dojoItems">,
        probe: {
          targetKpId,
          reason: input.reason,
          results: input.results,
          ...(input.sectionKey ? { sectionKey: input.sectionKey } : {}),
        },
      },
    }
  }

  // "I'm not ready" with nothing missing below: the student goes on with the
  // target, so no offer row and no "lesson didn't help" flag.
  if (
    input.reason === "not_ready" &&
    input.results.length === 0 &&
    offer.kpId === targetKpId &&
    (offer.kind === "lesson" || offer.kind === "didnt_help")
  ) {
    return { offer }
  }

  if (offer.kind === "lesson") {
    const existing = progress.find(
      (p) =>
        p.kpId === offer.kpId &&
        p.lessonId === offer.lessonId &&
        p.status === "offered"
    )
    if (!existing) {
      await ctx.db.insert("dojoLessonProgress", {
        uid,
        courseId: view.progressCourseId,
        lessonId: offer.lessonId as Id<"dojoLessons">,
        kpId: offer.kpId as Id<"dojoKps">,
        status: "offered",
        triggerReason: offer.reason,
        offeredAtMs: nowMs,
      })
    }
  } else if (offer.kind === "review_first") {
    // Nothing to write: the offer serves an early review of the KP
    // (`serveNext` with `review`); FSRS alone keeps the card's due.
  } else {
    await upsertStuckFlag(ctx, uid, view.progressCourseId, offer.kpId as Id<"dojoKps">, nowMs)
    if (offer.alternativeLessonId) {
      const existing = progress.find(
        (p) =>
          p.kpId === offer.kpId &&
          p.lessonId === offer.alternativeLessonId &&
          (p.status === "offered" || p.status === "started")
      )
      if (!existing) {
        await ctx.db.insert("dojoLessonProgress", {
          uid,
          courseId: view.progressCourseId,
          lessonId: offer.alternativeLessonId as Id<"dojoLessons">,
          kpId: offer.kpId as Id<"dojoKps">,
          status: "offered",
          triggerReason: input.reason,
          offeredAtMs: nowMs,
        })
      }
    }
  }
  return { offer }
}

/**
 * A lesson routed to a KP other than the one answered waits on that KP, so
 * the map banner and lesson completion find it there. A KP still plainly
 * learning now needs the lesson.
 */
async function setPendingLesson(
  ctx: MutationCtx,
  input: {
    uid: string
    courseId: Id<"dojoCourses">
    kpId: Id<"dojoKps">
    row: Doc<"dojoKpStates"> | null
    lessonId: Id<"dojoLessons">
    reason: TriggerReason
    sectionKey: string | undefined
  }
) {
  const model = rowToModel(input.row)
  const fields = {
    ...modelToFields({
      ...model,
      status: model.status === "learning" ? "needs_lesson" : model.status,
    }),
    pendingLessonId: input.lessonId,
    pendingTriggerReason: input.reason,
    pendingSectionKey: input.sectionKey,
  }
  if (input.row) {
    await ctx.db.patch("dojoKpStates", input.row._id, fields)
  } else {
    await ctx.db.insert("dojoKpStates", {
      uid: input.uid,
      courseId: input.courseId,
      kpId: input.kpId,
      replayVersion: 0,
      ...fields,
    })
  }
}

/** At most one open flag per (uid, kpId): bump it instead of stacking. */
async function upsertStuckFlag(
  ctx: MutationCtx,
  uid: string,
  courseId: Id<"dojoCourses">,
  kpId: Id<"dojoKps">,
  nowMs: number
) {
  const open = await ctx.db
    .query("dojoFlags")
    .withIndex("by_uid_and_kpId_and_status", (q) =>
      q.eq("uid", uid).eq("kpId", kpId).eq("status", "open")
    )
    .first()
  if (open) {
    await ctx.db.patch("dojoFlags", open._id, {
      lastTriggerMs: nowMs,
      triggerCount: open.triggerCount + 1,
    })
    return
  }
  await ctx.db.insert("dojoFlags", {
    uid,
    courseId,
    kpId,
    reason: "stuck_after_lesson",
    status: "open",
    createdAtMs: nowMs,
    lastTriggerMs: nowMs,
    triggerCount: 1,
  })
}
