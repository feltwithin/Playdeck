import { v } from "convex/values"

/**
 * Validators that mirror shared TS types (docs/dojo/data-model.md §1).
 * `validators.test.ts` asserts they stay in sync.
 */

const mathAnswerValidator = v.union(
  v.object({ kind: v.literal("expression"), latex: v.string() }),
  v.object({ kind: v.literal("matrix"), rows: v.array(v.array(v.string())) })
)

const plotAxisValidator = v.object({
  min: v.number(),
  max: v.number(),
  step: v.number(),
  label: v.optional(v.string()),
})

/** Mirrors `MathAnswerSpec` (features/math-input/answer.ts). */
export const mathAnswerSpecValidator = v.object({
  fields: v.array(
    v.object({ label: v.optional(v.string()), answers: v.array(mathAnswerValidator) })
  ),
  tolerance: v.optional(v.number()),
  anyOrder: v.optional(v.boolean()),
  template: v.optional(v.string()),
  boxplot: v.optional(
    v.object({
      axis: v.object({ min: v.number(), max: v.number(), step: v.number() }),
      fences: v.boolean(),
      outliers: v.boolean(),
    })
  ),
  plot: v.optional(
    v.object({
      x: plotAxisValidator,
      y: plotAxisValidator,
      given: v.array(v.array(v.number())),
      steps: v.optional(v.boolean()),
    })
  ),
  venn: v.optional(v.object({ sets: v.array(v.string()) })),
  tree: v.optional(
    v.object({
      root: v.optional(v.string()),
      nodes: v.array(v.object({ parent: v.number(), edge: v.string(), node: v.string() })),
    })
  ),
  choose: v.optional(v.object({ body: v.string(), options: v.array(v.array(v.string())) })),
  logic: v.optional(
    v.object({
      mode: v.union(v.literal("expr"), v.literal("table"), v.literal("kmap"), v.literal("group")),
      vars: v.array(v.string()),
      outputs: v.optional(v.array(v.string())),
      rows: v.optional(v.array(v.string())),
      cols: v.optional(v.array(v.string())),
      dontcare: v.optional(v.boolean()),
      minimal: v.optional(v.union(v.literal("sop"), v.literal("pos"))),
    })
  ),
})

/** Mirrors `LessonBlock` (features/takeaway/parse-lesson-blocks.ts). */
export const lessonBlockValidator = v.union(
  v.object({ type: v.literal("content"), title: v.optional(v.string()), markdown: v.string() }),
  v.object({
    type: v.literal("mcq"),
    title: v.optional(v.string()),
    prompt: v.string(),
    // A 5-tuple in TS; Convex has no tuple validator.
    options: v.array(v.string()),
    correctIndex: v.number(),
    correctIndices: v.optional(v.array(v.number())),
    explanation: v.string(),
  }),
  v.object({
    type: v.literal("reveal"),
    title: v.optional(v.string()),
    prompt: v.string(),
    steps: v.array(v.string()),
    answer: v.optional(v.string()),
  }),
  v.object({
    type: v.literal("input"),
    title: v.optional(v.string()),
    prompt: v.string(),
    explanation: v.string(),
    ...mathAnswerSpecValidator.fields,
  })
)

/** Mirrors `CourseSettings` (features/dojo/content/settings.ts). */
export const courseSettingsValidator = v.object({
  targetSuccess: v.number(),
  postLessonTargetSuccess: v.number(),
  postLessonEasyCount: v.number(),
  passProbability: v.number(),
  passMinAttempts: v.number(),
  triggerC: v.object({ minAttempts: v.number(), pBelow: v.number() }),
  recallThreshold: v.number(),
  fsrsRequestRetention: v.number(),
  lessonRepeatWindowDays: v.number(),
  reportAutoPauseCount: v.number(),
})

/**
 * Focus groups (student-experience.md §2): author-made sets of topics, such
 * as textbook chapters or lectures, a student can pick in "Change focus".
 * Topics are named by key, so a group survives republishing.
 */
export const focusGroupsValidator = v.object({
  enabled: v.boolean(),
  groups: v.array(
    v.object({
      /** Stable across renames: a student's saved choice points here. */
      key: v.string(),
      title: v.string(),
      topicKeys: v.array(v.string()),
    })
  ),
})

export const itemOptionValidator = v.object({
  markdown: v.string(),
  mistake: v.optional(v.string()),
  mistakeMessage: v.optional(v.string()),
})

export const courseStatusValidator = v.union(
  v.literal("draft"),
  v.literal("published"),
  v.literal("archived")
)

/** Mirrors `TriggerReason` (convex/dojo/engine/types.ts). */
export const triggerReasonValidator = v.union(
  v.literal("new_topic"),
  v.literal("repeated_dont_know"),
  v.literal("model"),
  v.literal("review_lapse"),
  v.literal("routed_prereq"),
  v.literal("manual"),
  /** Learn First (engine.md §4c): a new KP's lesson before its questions. */
  v.literal("learn_first"),
  /** "I'm not ready" on a lesson card or in a lesson (engine.md §6). */
  v.literal("not_ready")
)

/** Mirrors `InputResponse` (features/math-input/math-equivalence.ts): one per answer field. */
export const inputResponseValidator = mathAnswerValidator

export const attemptResponseValidator = v.union(
  v.object({ kind: v.literal("option"), index: v.number() }),
  /** A multi-select: every option ticked, canonical indices. */
  v.object({ kind: v.literal("options"), indices: v.array(v.number()) }),
  v.object({ kind: v.literal("math"), value: v.array(inputResponseValidator) })
)

export const responseTypeValidator = v.union(
  v.literal("answer"),
  v.literal("skip"),
  v.literal("dont_know")
)

/** Mirrors `KpModel["status"]` (convex/dojo/engine/types.ts). */
export const kpStatusValidator = v.union(
  v.literal("learning"),
  v.literal("needs_lesson"),
  v.literal("passed"),
  v.literal("relearning")
)

/** Mirrors `SubmitOffer` (convex/dojo/student/practice.ts). */
export const submitOfferValidator = v.union(
  v.object({
    kind: v.literal("lesson"),
    lessonId: v.id("dojoLessons"),
    lessonKey: v.string(),
    kpId: v.id("dojoKps"),
    reason: triggerReasonValidator,
    sectionKey: v.optional(v.string()),
  }),
  v.object({
    kind: v.literal("review_first"),
    kpId: v.id("dojoKps"),
    thenKpId: v.id("dojoKps"),
  }),
  v.object({
    kind: v.literal("probe"),
    kpId: v.id("dojoKps"),
    thenKpId: v.id("dojoKps"),
  }),
  v.object({
    kind: v.literal("didnt_help"),
    kpId: v.id("dojoKps"),
    alternativeLessonId: v.optional(v.id("dojoLessons")),
    alternativeLessonKey: v.optional(v.string()),
    hasClass: v.boolean(),
  })
)

/** Mirrors `SubmitResult` (convex/dojo/student/practice.ts). */
export const submitResultValidator = v.object({
  attemptId: v.id("dojoAttempts"),
  kpId: v.id("dojoKps"),
  status: kpStatusValidator,
  pPass: v.number(),
  nAttempts: v.number(),
  passedNow: v.boolean(),
  offer: v.union(submitOfferValidator, v.null()),
  /** Earned by this answer (engine/xp.ts). */
  xp: v.optional(v.number()),
})

/**
 * A foundation question (engine.md §7): the served KP is a prerequisite of
 * `targetKpId`, which fired `reason`; `results` are the questions already
 * answered for that trigger.
 */
export const servedProbeValidator = v.object({
  targetKpId: v.id("dojoKps"),
  reason: triggerReasonValidator,
  results: v.array(v.object({ kpId: v.id("dojoKps"), correct: v.boolean() })),
  /** The triggering item's worked example, for a lesson on `targetKpId`. */
  sectionKey: v.optional(v.string()),
})

// ── Reports (docs/dojo/data-model.md §4) ──

export const reportCategoryValidator = v.union(
  v.literal("wrong_answer_key"),
  v.literal("typo"),
  v.literal("unclear"),
  v.literal("broken_display"),
  v.literal("other")
)

export const reportStatusValidator = v.union(
  v.literal("open"),
  v.literal("accepted"),
  v.literal("rejected"),
  v.literal("duplicate")
)

/**
 * What a report is about. `kp` is the teacher's "Tell the course admin" on a
 * hot spot (a skill, not one block); students only file `item` / `lessonBlock`.
 */
export const reportTargetValidator = v.union(
  v.object({
    kind: v.literal("item"),
    itemId: v.id("dojoItems"),
    attemptId: v.optional(v.id("dojoAttempts")),
  }),
  v.object({
    kind: v.literal("lessonBlock"),
    lessonId: v.id("dojoLessons"),
    blockIndex: v.number(),
  }),
  v.object({ kind: v.literal("kp"), kpId: v.id("dojoKps") })
)
