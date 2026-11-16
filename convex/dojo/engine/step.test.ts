import { State } from "ts-fsrs"
import { describe, expect, test } from "vitest"

import { DEFAULT_COURSE_SETTINGS } from "../../../features/dojo/content/settings"

import { discreteNormal } from "./grid"
import { isPassed } from "./pass"
import {
  stepAttempt,
  stepLessonCompleted,
  stepOverride,
  type KpSnapshot,
} from "./step"
import { evaluateTriggers } from "./triggers"
import type { AttemptInput, KpModel } from "./types"
import { applyAttempt, initialModel } from "./update"

const settings = DEFAULT_COURSE_SETTINGS
const kp = { entryB: -1, passB: 0 }
const item = { b: 0, format: "input" as const }
const NOW = Date.UTC(2026, 9, 10, 9)
const DAY_MS = 24 * 60 * 60 * 1000

const answer = (correct: boolean, atMs = NOW): AttemptInput => ({
  atMs,
  mode: "practice",
  responseType: "answer",
  correct,
})
const dontKnow = (mode: "practice" | "review" = "practice"): AttemptInput => ({
  atMs: NOW,
  mode,
  responseType: "dont_know",
})

function run(snapshot: KpSnapshot, attempts: AttemptInput[]) {
  let s = snapshot
  let last
  for (const a of attempts) {
    last = stepAttempt(s, a, kp, item, settings)
    s = { model: last.model, card: last.card }
  }
  return last!
}

/** A strong student's model: passes on the next correct answer. */
const confident = (): KpModel => ({
  ...initialModel(),
  posterior: discreteNormal(1.5, 0.3),
  nAttempts: 5,
})

describe("applyAttempt", () => {
  test("skip doesn't update or count", () => {
    const m = applyAttempt(
      initialModel(),
      { atMs: NOW, mode: "practice", responseType: "skip" },
      item
    )
    expect(m.posterior).toEqual(initialModel().posterior)
    expect(m.nAttempts).toBe(0)
    expect(m.lastAttemptMs).toBe(NOW)
  })

  test("a skip after a break doesn't reset the drift clock", () => {
    const back = NOW + 30 * DAY_MS
    const before = applyAttempt(confident(), answer(true), item)
    const skipped = applyAttempt(
      before,
      { atMs: back, mode: "practice", responseType: "skip" },
      item
    )
    expect(skipped.lastAttemptMs).toBe(back)
    expect(skipped.lastGradedMs).toBe(NOW)
    const direct = applyAttempt(before, answer(false, back + 60_000), item)
    const viaSkip = applyAttempt(skipped, answer(false, back + 60_000), item)
    expect(viaSkip.posterior).toEqual(direct.posterior)
  })

  test("dont_know counts as incorrect and builds a streak; answer resets it", () => {
    const m1 = applyAttempt(initialModel(), dontKnow(), item)
    const wrong = applyAttempt(initialModel(), answer(false), item)
    expect(m1.posterior).toEqual(wrong.posterior)
    expect(m1.consecutiveDontKnow).toBe(1)
    expect(applyAttempt(m1, dontKnow(), item).consecutiveDontKnow).toBe(2)
    expect(applyAttempt(m1, answer(true), item).consecutiveDontKnow).toBe(0)
  })

  test("answer without correct is a programming error", () => {
    expect(() =>
      applyAttempt(
        initialModel(),
        { atMs: NOW, mode: "practice", responseType: "answer" },
        item
      )
    ).toThrow()
  })
})

describe("lesson trigger on a correct answer", () => {
  test("a correct practice answer doesn't offer a lesson, even if the model is still low", () => {
    // 8 misses keep the posterior low enough that rule C fires on the next answer.
    const misses = Array.from({ length: 8 }, () => answer(false))
    const r = run({ model: initialModel() }, [...misses, answer(true)])
    expect(r.model.nAttempts).toBe(9)
    expect(r.trigger).toBeNull()
    const miss = run({ model: initialModel() }, [...misses, answer(false)])
    expect(miss.trigger).not.toBeNull()
  })
})

describe("pass rule", () => {
  test("needs min attempts, P(θ ≥ passB) and a correct latest answer", () => {
    const m = confident()
    expect(isPassed(m, kp, true, settings)).toBe(true)
    expect(isPassed(m, kp, false, settings)).toBe(false)
    expect(isPassed({ ...m, nAttempts: 4 }, kp, true, settings)).toBe(false)
    expect(isPassed(initialModel(), kp, true, settings)).toBe(false)
  })

  test("the card is born at the first graded answer; skips don't make one", () => {
    const skip = run({ model: initialModel() }, [
      { atMs: NOW, mode: "practice", responseType: "skip" },
    ])
    expect(skip.card).toBeUndefined()
    const miss = run({ model: initialModel() }, [answer(false)])
    expect(miss.card!.reps).toBe(1)
    expect(miss.card!.lastReviewMs).toBe(NOW)
    // FSRS's own interval for a first Again: hours, not a fixed 1-minute step.
    expect(miss.card!.dueMs - NOW).toBeGreaterThan(60 * 60 * 1000)
    expect(miss.card!.dueMs - NOW).toBeLessThan(DAY_MS)
  })

  test("passing leaves the card to FSRS: struggling first means an earlier review", () => {
    const aced = run({ model: confident() }, [answer(true)])
    expect(aced.passedNow).toBe(true)
    expect(aced.model.status).toBe("passed")
    expect(aced.model.passedAtMs).toBe(NOW)
    expect(aced.card!.dueMs - NOW).toBeGreaterThanOrEqual(DAY_MS)

    const struggled = run({ model: initialModel() }, [
      answer(false, NOW - 3000),
      answer(false, NOW - 2000),
      answer(true, NOW - 1000),
    ])
    const passed = run(
      { model: confident(), card: struggled.card },
      [answer(true)]
    )
    expect(passed.passedNow).toBe(true)
    expect(passed.card!.dueMs).toBeLessThan(aced.card!.dueMs)
  })

  test("a relearning pass grades the kept card; no fixed due", () => {
    const card = run({ model: confident() }, [answer(true)]).card!
    const lapsed = { ...card, lapses: 1 }
    const r = run(
      { model: { ...confident(), status: "relearning" }, card: lapsed },
      [answer(true, NOW + DAY_MS)]
    )
    expect(r.model.status).toBe("passed")
    expect(r.card!.lapses).toBe(1)
    expect(r.card!.reps).toBe(lapsed.reps + 1)
    expect(r.card!.lastReviewMs).toBe(NOW + DAY_MS)
  })

  test("practice answers on a passed KP still feed FSRS", () => {
    const passed = run({ model: confident() }, [answer(true)])
    const r = run(passed, [answer(false, NOW + DAY_MS)])
    expect(r.card!.reps).toBe(passed.card!.reps + 1)
    expect(r.card!.stability).toBeLessThan(passed.card!.stability)
  })

  test("a wrong practice answer doesn't unpass", () => {
    const passed = run({ model: confident() }, [answer(true)])
    const r = run(passed, [answer(false), dontKnow(), dontKnow()])
    expect(r.model.status).toBe("passed")
    expect(r.trigger).toBeNull()
  })
})

describe("triggers", () => {
  test("A: Don't know on the first attempt with no lesson", () => {
    const r = run({ model: initialModel() }, [dontKnow()])
    expect(r.trigger).toEqual({ reason: "new_topic" })
    expect(r.model.status).toBe("needs_lesson")
  })

  test("A doesn't fire after a completed lesson", () => {
    const after = stepLessonCompleted({ model: initialModel() }, NOW, settings)
    expect(run(after, [dontKnow()]).trigger).toBeNull()
  })

  test("B: two Don't knows in a row (and A wins on the first)", () => {
    const r = run({ model: initialModel() }, [answer(true), dontKnow()])
    expect(r.trigger).toBeNull()
    expect(run(r, [dontKnow()]).trigger).toEqual({
      reason: "repeated_dont_know",
    })
  })

  test("C: from attempt 3 when P(θ < entryB) ≥ 0.8", () => {
    const hard = { b: -2, format: "input" as const }
    let s: KpSnapshot = { model: initialModel() }
    const reasons: (string | undefined)[] = []
    for (let i = 0; i < 6; i++) {
      const r = stepAttempt(s, answer(false), kp, hard, settings)
      reasons.push(r.trigger?.reason)
      s = r
    }
    expect(reasons.slice(0, 2)).toEqual([undefined, undefined])
    expect(reasons).toContain("model")
  })

  test("C needs the minimum attempts even when the posterior is low", () => {
    const low = { ...initialModel(), posterior: discreteNormal(-3, 0.3) }
    const input = {
      mode: "practice" as const,
      responseType: "answer" as const,
      before: low,
      kp,
      settings,
    }
    expect(
      evaluateTriggers({ ...input, after: { ...low, nAttempts: 2 } })
    ).toBeNull()
    expect(
      evaluateTriggers({ ...input, after: { ...low, nAttempts: 3 } })
    ).toEqual({ reason: "model" })
  })

  test("a missed foundation question is the gap; a right one triggers nothing", () => {
    const probe = (a: AttemptInput): AttemptInput => ({ ...a, probe: true })
    const wrong = run({ model: initialModel() }, [probe(answer(false))])
    expect(wrong.trigger).toEqual({ reason: "routed_prereq" })
    expect(wrong.model.status).toBe("needs_lesson")
    expect(
      run({ model: initialModel() }, [probe(dontKnow())]).trigger
    ).toEqual({ reason: "routed_prereq" })
    const right = run({ model: initialModel() }, [probe(answer(true))])
    expect(right.trigger).toBeNull()
    expect(right.card).toBeDefined()
  })

  test("skips never trigger", () => {
    const r = run({ model: initialModel() }, [
      { atMs: NOW, mode: "practice", responseType: "skip" },
    ])
    expect(r.trigger).toBeNull()
  })

  test("relearning stays relearning when a practice trigger fires", () => {
    const r = run({ model: { ...initialModel(), status: "relearning" } }, [
      dontKnow(),
    ])
    expect(r.trigger).toEqual({ reason: "new_topic" })
    expect(r.model.status).toBe("relearning")
  })
})

describe("review mode (rule R)", () => {
  const passed = () => run({ model: confident() }, [answer(true)])
  const review = (correct: boolean, atMs: number): AttemptInput => ({
    atMs,
    mode: "review",
    responseType: "answer",
    correct,
  })

  test("correct reviews grade the card Good", () => {
    const p = passed()
    const r = run(p, [review(true, p.card!.dueMs)])
    expect(r.card!.reps).toBe(p.card!.reps + 1)
    expect(r.model.status).toBe("passed")
  })

  test("one wrong review lapses the card but not the KP", () => {
    const p = passed()
    const r = run(p, [review(true, p.card!.dueMs)])
    const lapse = run(r, [review(false, r.card!.dueMs)])
    expect(lapse.card!.lapses).toBe(r.card!.lapses + 1)
    expect(lapse.card!.stability).toBeLessThan(r.card!.stability)
    // No relearning step: FSRS schedules it from the post-lapse stability.
    expect(lapse.card!.state).toBe(State.Review)
    expect(lapse.trigger).toBeNull()
    expect(lapse.model.status).toBe("passed")
  })

  test("two wrong reviews in a row fire R", () => {
    const p = passed()
    const r = run(p, [review(false, NOW + 1), review(false, NOW + 2)])
    expect(r.trigger).toEqual({ reason: "review_lapse" })
    expect(r.model.status).toBe("relearning")
    expect(r.model.consecutiveReviewIncorrect).toBe(0)
  })

  test("Don't know in review fires R at once", () => {
    const r = run(passed(), [dontKnow("review")])
    expect(r.trigger).toEqual({ reason: "review_lapse" })
    expect(r.model.status).toBe("relearning")
  })
})

describe("exam-prep practice on a passed KP (engine.md §11a)", () => {
  const passed = () => run({ model: confident() }, [answer(true)])

  test("a correct answer early in the interval leaves the card alone", () => {
    const p = passed()
    const early = p.card!.lastReviewMs! + (p.card!.dueMs - p.card!.lastReviewMs!) / 4
    const r = run(p, [answer(true, early)])
    expect(r.card).toEqual(p.card)
    expect(r.model.status).toBe("passed")
    expect(r.passedNow).toBe(false)
  })

  test("a correct answer past half the interval grades the card", () => {
    const p = passed()
    const late = p.card!.dueMs - 1000
    const r = run(p, [answer(true, late)])
    expect(r.card!.reps).toBe(p.card!.reps + 1)
  })

  test("a wrong answer always grades Again but never un-passes the KP", () => {
    const p = passed()
    const early = p.card!.lastReviewMs! + 1000
    const r = run(p, [answer(false, early)])
    expect(r.card!.lapses).toBe(p.card!.lapses + 1)
    expect(r.model.status).toBe("passed")
    expect(r.trigger).toBeNull()
  })

  test("the posterior still learns from a skipped-grade answer", () => {
    const p = passed()
    const early = p.card!.lastReviewMs! + 1000
    const r = run(p, [answer(true, early)])
    expect(r.model.nAttempts).toBe(p.model.nAttempts + 1)
  })
})

describe("lesson completion and overrides", () => {
  test("completion widens, queues easy items and clears needs_lesson", () => {
    const needs = run({ model: initialModel() }, [dontKnow()])
    const done = stepLessonCompleted(needs, NOW, settings)
    expect(done.model.status).toBe("learning")
    expect(done.model.easyRemaining).toBe(settings.postLessonEasyCount)
    expect(done.model.consecutiveDontKnow).toBe(0)
    expect(done.model.lastLessonCompletedMs).toBe(NOW)
  })

  test("each attempt uses one easy item", () => {
    const done = stepLessonCompleted({ model: initialModel() }, NOW, settings)
    const r = run(done, [
      answer(true),
      { atMs: NOW, mode: "practice", responseType: "skip" },
    ])
    expect(r.model.easyRemaining).toBe(settings.postLessonEasyCount - 2)
  })

  test("mark_passed, reset, dismiss_lesson", () => {
    const passed = stepOverride(
      { model: initialModel() },
      "mark_passed",
      NOW,
      settings
    )
    expect(passed.model.status).toBe("passed")
    expect(passed.card).toBeDefined()

    const reset = stepOverride(passed, "reset", NOW, settings)
    expect(reset.card).toBeUndefined()
    expect(reset.model.posterior).toEqual(initialModel().posterior)
    expect(reset.model.status).toBe("learning")

    const needs = run({ model: initialModel() }, [dontKnow()])
    expect(
      stepOverride(needs, "dismiss_lesson", NOW, settings).model.status
    ).toBe("learning")
  })
})

describe("implicit credit (engine.md §4a)", () => {
  const inferred = () =>
    stepOverride({ model: initialModel() }, "inferred_pass", NOW, settings)

  test("inferred_pass passes the KP; FSRS sets the first review", () => {
    const s = inferred()
    expect(s.model.status).toBe("passed")
    expect(s.model.inferred).toBe(true)
    expect(s.card!.reps).toBe(1)
    expect(s.card!.dueMs - NOW).toBeGreaterThanOrEqual(DAY_MS)
  })

  test("inferred_pass leaves needs_lesson, relearning and passed alone", () => {
    const needs = run({ model: initialModel() }, [dontKnow()])
    expect(stepOverride(needs, "inferred_pass", NOW, settings)).toBe(needs)
    const passed = run({ model: confident() }, [answer(true)])
    expect(stepOverride(passed, "inferred_pass", NOW, settings)).toBe(passed)
  })

  test("a direct answer clears the inferred flag", () => {
    const r = run(inferred(), [
      { atMs: NOW + DAY_MS, mode: "review", responseType: "answer", correct: true },
    ])
    expect(r.model.inferred).toBeUndefined()
    expect(r.model.status).toBe("passed")
  })

  test("a lapse on an inferred KP still fires rule R", () => {
    const r = run(inferred(), [dontKnow("review")])
    expect(r.trigger).toEqual({ reason: "review_lapse" })
    expect(r.model.status).toBe("relearning")
  })

  test("implicit_review grades a passed KP's card Good", () => {
    const s = inferred()
    const at = s.card!.dueMs
    const r = stepOverride(s, "implicit_review", at, settings)
    expect(r.card!.reps).toBe(s.card!.reps + 1)
    expect(r.card!.dueMs).toBeGreaterThan(at)
    expect(r.model).toBe(s.model)
    // Not passed: nothing to review.
    const fresh = { model: initialModel() }
    expect(stepOverride(fresh, "implicit_review", NOW, settings)).toBe(fresh)
  })
})
