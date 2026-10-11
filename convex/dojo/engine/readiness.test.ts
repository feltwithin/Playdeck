import { describe, expect, test } from "vitest"

import { DEFAULT_COURSE_SETTINGS } from "../../../features/dojo/content/settings"

import { initCard, retrievability } from "./fsrs"
import { discreteNormal, pAtLeast } from "./grid"
import {
  courseReadiness,
  dailyPlan,
  estAttemptsToPass,
  examConfidence,
  examReadiness,
  kpReadiness,
  reviewsUntil,
  topicReadiness,
} from "./readiness"
import type { KpModel } from "./types"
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

describe("courseReadiness", () => {
  const card = initCard(NOW, settings.fsrsRequestRetention)
  const kps = [
    { id: "a", topicId: "t1", passB: 0, enabled: true, itemCount: 30 },
    { id: "b", topicId: "t1", passB: 0, enabled: true, itemCount: 10 },
    { id: "c", topicId: "t2", passB: 0, enabled: true, itemCount: 10 },
    { id: "off", topicId: "t1", passB: 0, enabled: false, itemCount: 10 },
  ]
  const exam = {
    title: "Midterm",
    dateMs: NOW + 5 * DAY_MS,
    topics: [{ topicId: "t1", weight: 1 }],
    aggregation: "min" as const,
  }
  const passed: KpModel = { ...initialModel(), status: "passed" }
  const base = {
    kps,
    states: new Map<string, KpModel>([
      ["a", passed],
      ["b", { ...initialModel(), status: "needs_lesson" }],
    ]),
    cards: new Map([["a", card]]),
    lessonMinutes: new Map([["b", 8]]),
    nowMs: NOW,
    settings,
  }

  test("min aggregation, weakest KPs, and disabled KPs ignored", () => {
    const [r] = courseReadiness({ ...base, exams: [exam] })
    // `b` needs a lesson (0) so the topic is 0; `off` is never counted.
    expect(r.readiness).toBe(0)
    expect(r.weakest.map((w) => w.kpId)).toEqual(["b", "a"])
    expect(r.weakest[1].readiness).toBeCloseTo(
      retrievability(card, exam.dateMs, settings.fsrsRequestRetention)
    )
    expect(r.daysLeft).toBe(5)
    // `b` is unpassed: its practice estimate plus the 8-minute lesson, over 5 days.
    const est = estAttemptsToPass(base.states.get("b"), kp, settings)
    const reviews =
      reviewsUntil(card, exam.dateMs, settings.fsrsRequestRetention) * 2
    expect(r.minutesPerDay).toBeCloseTo((est * 2.5 + 8 + reviews) / 5)
  })

  test("weighted aggregation uses item counts", () => {
    const states = new Map<string, KpModel>([
      ["a", passed],
      ["b", passed],
    ])
    const cards = new Map([
      ["a", card],
      ["b", { ...card, stability: 0.5 }],
    ])
    const [r] = courseReadiness({
      ...base,
      states,
      cards,
      exams: [{ ...exam, aggregation: "weighted" }],
    })
    const ra = retrievability(card, exam.dateMs, settings.fsrsRequestRetention)
    const rb = retrievability(
      cards.get("b"),
      exam.dateMs,
      settings.fsrsRequestRetention
    )
    expect(r.readiness).toBeCloseTo((ra * 30 + rb * 10) / 40)
  })

  test("past exams are dropped and the rest are sorted by date", () => {
    const later = { ...exam, title: "Final", dateMs: NOW + 30 * DAY_MS }
    const past = { ...exam, title: "Quiz", dateMs: NOW - DAY_MS }
    const out = courseReadiness({ ...base, exams: [later, past, exam] })
    expect(out.map((e) => e.title)).toEqual(["Midterm", "Final"])
  })
})

describe("examConfidence", () => {
  const withAttempts = (n: number): KpModel => ({ ...initialModel(), nAttempts: n })

  test("unsure with no KPs or no attempts", () => {
    expect(examConfidence([])).toBe(false)
    expect(examConfidence([undefined, undefined])).toBe(false)
  })

  test("unsure when fewer than half the KPs are started", () => {
    expect(examConfidence([withAttempts(30), undefined, undefined])).toBe(false)
  })

  test("unsure under 20 attempts in total", () => {
    expect(examConfidence([withAttempts(9), withAttempts(10)])).toBe(false)
  })

  test("confident with half started and 20 attempts", () => {
    expect(examConfidence([withAttempts(12), withAttempts(8), undefined, undefined])).toBe(true)
  })

  test("a credited pass counts as started and as one attempt", () => {
    const credited: KpModel = { ...initialModel(), status: "passed", inferred: true }
    expect(examConfidence([withAttempts(14), ...Array(17).fill(credited)])).toBe(true)
    expect(examConfidence([withAttempts(14), ...Array(5).fill(credited)])).toBe(false)
  })
})
