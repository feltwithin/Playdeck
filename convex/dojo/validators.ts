import { v } from "convex/values"

/**
 * Validators that mirror shared TS types (docs/dojo/data-model.md §1).
 * `validators.test.ts` asserts they stay in sync.
 */

const mathAnswerValidator = v.union(
  v.object({ kind: v.literal("expression"), latex: v.string() }),
  v.object({ kind: v.literal("matrix"), rows: v.array(v.array(v.string())) })
)

/** Mirrors `MathAnswerSpec` (features/math-input/answer.ts). */
export const mathAnswerSpecValidator = v.object({
  fields: v.array(
    v.object({ label: v.optional(v.string()), answers: v.array(mathAnswerValidator) })
  ),
  tolerance: v.optional(v.number()),
  anyOrder: v.optional(v.boolean()),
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

export const itemOptionValidator = v.object({
  markdown: v.string(),
  mistake: v.optional(v.string()),
})

export const courseStatusValidator = v.union(
  v.literal("draft"),
  v.literal("published"),
  v.literal("archived")
)
