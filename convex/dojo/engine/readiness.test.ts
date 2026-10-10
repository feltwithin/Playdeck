import { describe, expect, test } from "vitest"

import { DEFAULT_COURSE_SETTINGS } from "../../../features/dojo/content/settings"

import { initCard, retrievability } from "./fsrs"
import { discreteNormal, pAtLeast } from "./grid"
import {
  dailyPlan,
  estAttemptsToPass,
  examReadiness,
  kpReadiness,
  reviewsUntil,
  topicReadiness,
} from "./readiness"
import { initialModel } from "./update"

const NOW = Date.UTC(2026, 9, 10, 9)
const DAY_MS = 24 * 60 * 60 * 1000
const settings = DEFAULT_COURSE_SETTINGS
const kp = { passB: 0 }

describe("kpReadiness", () => {
  const card = initCard(NOW, settings.fsrsRequestRetention)

  test("by status", () => {
    const m = initialModel()
    expect(kpReadiness(undefined, undefined, kp, NOW, settings)).toBe(0)
    expect(
      kpReadiness(
        { ...m, status: "needs_lesson" },
        undefined,
        kp,
        NOW,
        settings
      )
    ).toBe(0)
    expect(kpReadiness(m, undefined, kp, NOW, settings)).toBe(
      0.5 * pAtLeast(m.posterior, kp.passB)
    )
    const exam = NOW + 10 * DAY_MS
    expect(
      kpReadiness({ ...m, status: "passed" }, card, kp, exam, settings)
    ).toBe(retrievability(card, exam, settings.fsrsRequestRetention))
  })

  test("partial credit rises with the posterior", () => {
    const strong = { ...initialModel(), posterior: discreteNormal(1.5, 0.4) }
    expect(kpReadiness(strong, undefined, kp, NOW, settings)).toBeGreaterThan(
      0.45
    )
  })
})

describe("aggregation", () => {
  const kps = [
    { readiness: 0.9, itemCount: 30 },
    { readiness: 0.3, itemCount: 10 },
  ]
  test("min and weighted topic readiness", () => {
    expect(topicReadiness(kps, "min")).toBe(0.3)
    expect(topicReadiness(kps, "weighted")).toBeCloseTo(0.75)
    expect(topicReadiness([], "min")).toBe(0)
  })

  test("exam readiness is the weighted mean of topics", () => {
    expect(
      examReadiness([
        { readiness: 1, weight: 3 },
        { readiness: 0, weight: 1 },
      ])
    ).toBe(0.75)
    expect(examReadiness([])).toBe(0)
  })
})

describe("daily plan", () => {
  test("estAttemptsToPass", () => {
    expect(estAttemptsToPass(undefined, kp, settings)).toBe(
      5 + 15 * (1 - pAtLeast(initialModel().posterior, 0))
    )
    const nearly = {
      ...initialModel(),
      nAttempts: 7,
      posterior: discreteNormal(3, 0.2),
    }
    expect(estAttemptsToPass(nearly, kp, settings)).toBeLessThan(0.5)
  })

  test("reviewsUntil counts projected Good reviews", () => {
    const card = initCard(NOW, settings.fsrsRequestRetention)
    expect(reviewsUntil(card, NOW, 0.9)).toBe(0)
    expect(reviewsUntil(card, NOW + 60 * DAY_MS, 0.9)).toBeGreaterThan(1)
  })

  test("sums practice, lessons and reviews over the days left", () => {
    const plan = dailyPlan({
      unpassed: [{ kp }],
      pendingLessonMinutes: [8],
      cards: [],
      nowMs: NOW,
      examMs: NOW + 4 * DAY_MS,
      settings,
    })
    const est = estAttemptsToPass(undefined, kp, settings)
    expect(plan.remainingMinutes).toBeCloseTo(est * 2.5 + 8)
    expect(plan.daysLeft).toBe(4)
    expect(plan.minutesPerDay).toBeCloseTo((est * 2.5 + 8) / 4)
  })

  test("an exam today or past uses one day", () => {
    const plan = dailyPlan({
      unpassed: [],
      pendingLessonMinutes: [10],
      cards: [],
      nowMs: NOW,
      examMs: NOW - DAY_MS,
      settings,
    })
    expect(plan.minutesPerDay).toBe(10)
  })
})
