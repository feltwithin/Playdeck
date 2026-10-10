import { describe, expect, test } from "vitest"

import { DEFAULT_COURSE_SETTINGS } from "../../../features/dojo/content/settings"

import { initCard } from "./fsrs"
import { lessonSlice, routeLesson, type RoutingInput } from "./routing"
import type { EngineKp, EngineLesson, KpStatus, StoredCard } from "./types"

const NOW = Date.UTC(2026, 9, 10, 9)
const DAY_MS = 24 * 60 * 60 * 1000
const settings = DEFAULT_COURSE_SETTINGS

const kp = (
  id: string,
  prerequisiteIds: string[] = [],
  enabled = true
): EngineKp => ({
  id,
  topicId: `t-${id}`,
  prerequisiteIds,
  entryB: -1,
  passB: 0,
  enabled,
  order: 0,
  topicOrder: 0,
})
const lessonsFor = (kpId: string, kinds: EngineLesson["kind"][] = ["full"]) =>
  kinds.map((kind) => ({
    id: `${kind}-${kpId}`,
    topicId: `t-${kpId}`,
    kind,
    enabled: true,
  }))

function input(
  kps: EngineKp[],
  statuses: Record<string, KpStatus>,
  over: Partial<RoutingInput> = {},
  cards: Record<string, StoredCard> = {}
): RoutingInput {
  return {
    kps: new Map(kps.map((k) => [k.id, k])),
    status: (id) => statuses[id],
    card: (id) => cards[id],
    lessons: kps.flatMap((k) =>
      lessonsFor(k.id, ["full", "recap", "alternative"])
    ),
    completed: [],
    nowMs: NOW,
    settings,
    ...over,
  }
}

describe("routeLesson", () => {
  test("no prerequisites: the target's full lesson", () => {
    expect(routeLesson("a", "model", input([kp("a")], {}))).toEqual({
      kind: "lesson",
      lessonId: "full-a",
      kpId: "a",
      reason: "model",
    })
  })

  test("follows a deep chain of unpassed prerequisites to the deepest", () => {
    // d → c → b → a (a is the deepest)
    const kps = [kp("a"), kp("b", ["a"]), kp("c", ["b"]), kp("d", ["c"])]
    expect(routeLesson("d", "model", input(kps, {}))).toMatchObject({
      kind: "lesson",
      kpId: "a",
      reason: "routed_prereq",
    })
    expect(
      routeLesson("d", "model", input(kps, { a: "passed", b: "passed" }))
    ).toMatchObject({ kind: "lesson", kpId: "c", reason: "routed_prereq" })
  })

  test("a passed prerequisite below the recall cutoff gets a review first", () => {
    const card = initCard(NOW - 120 * DAY_MS, settings.fsrsRequestRetention)
    const kps = [kp("a"), kp("b", ["a"])]
    expect(
      routeLesson("b", "model", input(kps, { a: "passed" }, {}, { a: card }))
    ).toEqual({ kind: "review_first", kpId: "a", thenKpId: "b" })

    const fresh = initCard(NOW - 60_000, settings.fsrsRequestRetention)
    expect(
      routeLesson("b", "model", input(kps, { a: "passed" }, {}, { a: fresh }))
    ).toMatchObject({ kind: "lesson", kpId: "b" })
  })

  test("a disabled prerequisite is still a routing target", () => {
    const kps = [kp("a", [], false), kp("b", ["a"])]
    expect(routeLesson("b", "model", input(kps, {}))).toMatchObject({
      kind: "lesson",
      kpId: "a",
    })
  })

  test("relearning prefers the recap", () => {
    expect(
      routeLesson("a", "review_lapse", input([kp("a")], { a: "relearning" }))
    ).toMatchObject({ lessonId: "recap-a" })
  })

  test("disabled full lesson falls back to the alternative, then didn't-help", () => {
    const only = (lessons: EngineLesson[]) =>
      routeLesson("a", "model", input([kp("a")], {}, { lessons }))
    const [full, , alt] = lessonsFor("a", ["full", "recap", "alternative"])
    expect(only([{ ...full, enabled: false }, alt])).toMatchObject({
      lessonId: "alternative-a",
    })
    expect(only([{ ...full, enabled: false }])).toEqual({
      kind: "didnt_help",
      kpId: "a",
    })
  })

  test("a slice completed within the window: didn't help, offer the alternative once", () => {
    const recent = { lessonId: "full-a", kpId: "a", atMs: NOW - 2 * DAY_MS }
    expect(
      routeLesson("a", "model", input([kp("a")], {}, { completed: [recent] }))
    ).toEqual({
      kind: "didnt_help",
      kpId: "a",
      alternativeLessonId: "alternative-a",
    })

    const both = [
      recent,
      { lessonId: "alternative-a", kpId: "a", atMs: NOW - DAY_MS },
    ]
    expect(
      routeLesson("a", "model", input([kp("a")], {}, { completed: both }))
    ).toEqual({ kind: "didnt_help", kpId: "a" })

    const old = { ...recent, atMs: NOW - 8 * DAY_MS }
    expect(
      routeLesson("a", "model", input([kp("a")], {}, { completed: [old] }))
    ).toMatchObject({ kind: "lesson", lessonId: "full-a" })
  })

  test("survives a cycle in bad data", () => {
    const kps = [kp("a", ["b"]), kp("b", ["a"])]
    expect(routeLesson("a", "model", input(kps, {})).kind).toBe("lesson")
  })
})

describe("lessonSlice", () => {
  const blocks = [
    { role: "tutorial", n: 1 },
    { role: "example", kpId: "a", n: 2 },
    { role: "check", kpId: "b", n: 3 },
    { role: "check", kpId: "a", n: 4 },
  ]

  test("tutorials only on the first slice, then the KP's blocks in order", () => {
    expect(lessonSlice(blocks, "a", false).map((b) => b.n)).toEqual([1, 2, 4])
    expect(lessonSlice(blocks, "a", true).map((b) => b.n)).toEqual([2, 4])
    expect(lessonSlice(blocks, "b", true).map((b) => b.n)).toEqual([3])
  })
})
