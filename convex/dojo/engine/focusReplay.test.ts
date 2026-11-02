import { describe, expect, test } from "vitest"

import { DEFAULT_COURSE_SETTINGS } from "../../../features/dojo/content/settings"

import graph from "./fixtures/statistics-graph.json"
import { nextActivity } from "./select"
import type { EngineKp, KpModel } from "./types"
import { initialModel } from "./update"

/**
 * engine.md §4b on the real Statistics graph (prod outline, 2026-11-02): a
 * student who focuses on Lecture 7 with nothing passed starts in Lecture 7,
 * not at its roots up to nine levels down.
 */
const LECTURE_7 = new Set([
  "point-estimates", "sample-mean-unbiased", "sample-variance-unbiased", "iid-normals",
  "sample-mean-normal-population", "central-limit-theorem", "clt-applications",
  "clt-proportions", "difference-of-sample-means", "estimator-bias",
  "estimator-standard-error", "mean-squared-error", "relative-efficiency",
  "method-of-moments", "method-of-moments-two-parameter", "product-notation",
  "log-derivatives", "log-chain-rule", "likelihood-discrete", "log-likelihood-discrete",
  "likelihood-continuous", "log-likelihood-continuous", "maximum-likelihood",
  "mle-properties", "bayesian-estimation",
])

const NOW = Date.UTC(2026, 10, 2, 9)
const kps: EngineKp[] = graph.map((k) => ({
  id: k.id,
  topicId: k.topic,
  prerequisiteIds: k.prereqs,
  entryB: -1,
  passB: 0,
  enabled: true,
  order: k.order,
  topicOrder: k.topicOrder,
}))

/** Picks in a row, each practised KP passing before the next pick. */
function firstPicks(n: number, focus?: { topicIds: ReadonlySet<string> }): string[] {
  const states = new Map<string, KpModel>()
  const picks: string[] = []
  for (let i = 0; i < n; i++) {
    const a = nextActivity({
      kps,
      states,
      cards: new Map(),
      exams: [],
      nowMs: NOW,
      settings: DEFAULT_COURSE_SETTINGS,
      ...(focus ? { focus } : {}),
    })
    if (a.kind !== "practice") break
    picks.push(a.kpId)
    states.set(a.kpId, { ...initialModel(), status: "passed", lastAttemptMs: NOW })
  }
  return picks
}

describe("focus on Lecture 7, real graph", () => {
  test("Lecture 7 is in the fixture", () => {
    const topics = new Set(kps.map((k) => k.topicId))
    expect([...LECTURE_7].every((t) => topics.has(t))).toBe(true)
  })

  test("the first 10 picks are all Lecture 7 KPs", () => {
    const picks = firstPicks(10, { topicIds: LECTURE_7 })
    expect(picks).toHaveLength(10)
    const outside = picks.filter((id) => !LECTURE_7.has(kps.find((k) => k.id === id)!.topicId))
    expect(outside).toEqual([])
  })

  test("Auto still starts at the roots", () => {
    const [first] = firstPicks(1)
    expect(kps.find((k) => k.id === first)!.prerequisiteIds).toEqual([])
  })
})
