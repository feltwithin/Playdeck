import { describe, expect, test } from "vitest"

import { DEFAULT_COURSE_SETTINGS } from "../../../features/dojo/content/settings"

import { initCard } from "./fsrs"
import { lessonSection, lessonSlice, routeLesson, type RoutingInput } from "./routing"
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

  describe("foundation questions", () => {
    // c builds on a and b; b builds on z.
    const kps = [kp("z"), kp("a"), kp("b", ["z"]), kp("c", ["a", "b"])]
    const probing = (
      probed: Record<string, boolean>,
      over: Partial<RoutingInput> = {},
      statuses: Record<string, KpStatus> = {}
    ) =>
      routeLesson(
        "c",
        "new_topic",
        input(kps, statuses, {
          probeable: () => true,
          probed: new Map(Object.entries(probed)),
          probesLeft: 3,
          ...over,
        })
      )

    test("an unpassed prerequisite is asked about, closest first", () => {
      expect(probing({})).toEqual({
        kind: "probe",
        kpId: "a",
        thenKpId: "c",
        reason: "new_topic",
      })
    })

    test("a right answer moves on, then the target's own lesson", () => {
      expect(probing({ a: true })).toMatchObject({ kind: "probe", kpId: "b" })
      expect(probing({ a: true, b: true })).toEqual({
        kind: "lesson",
        lessonId: "full-c",
        kpId: "c",
        reason: "new_topic",
      })
    })

    test("a missed one is followed down before its lesson is offered", () => {
      expect(probing({ a: true, b: false })).toMatchObject({
        kind: "probe",
        kpId: "z",
        thenKpId: "c",
      })
      expect(probing({ a: true, b: false, z: true })).toEqual({
        kind: "lesson",
        lessonId: "full-b",
        kpId: "b",
        reason: "routed_prereq",
      })
      expect(probing({ a: false })).toMatchObject({
        kind: "lesson",
        kpId: "a",
        reason: "routed_prereq",
      })
    })

    test("no questions left, none to ask, or a known gap: the routed lesson", () => {
      expect(probing({}, { probesLeft: 0 })).toMatchObject({
        kind: "lesson",
        kpId: "a",
      })
      expect(probing({}, { probeable: (id) => id !== "a" })).toMatchObject({
        kind: "lesson",
        kpId: "a",
      })
      expect(probing({}, {}, { a: "needs_lesson" })).toMatchObject({
        kind: "lesson",
        kpId: "a",
      })
    })

    test("an assumed foundation with no question left is skipped, not followed", () => {
      const assumed = () => true
      expect(probing({}, { probesLeft: 0, assumed })).toEqual({
        kind: "lesson",
        lessonId: "full-c",
        kpId: "c",
        reason: "new_topic",
      })
      // A miss still goes down one level, where z gets its own question...
      expect(probing({ a: true, b: false }, { probesLeft: 1, assumed })).toMatchObject({
        kind: "probe",
        kpId: "z",
      })
      // ...and with none left, z is assumed and b's lesson comes.
      expect(probing({ a: true, b: false }, { probesLeft: 0, assumed })).toMatchObject({
        kind: "lesson",
        kpId: "b",
      })
      // A known gap is never assumed.
      expect(probing({}, { probesLeft: 0, assumed }, { a: "needs_lesson" })).toMatchObject({
        kind: "lesson",
        kpId: "a",
      })
    })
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

  test("a KP-tagged tutorial is served in its own KP's slice, whenever it is opened", () => {
    const tagged = [
      { role: "tutorial", n: 1 },
      { role: "tutorial", kpId: "a", n: 2 },
      { role: "example", kpId: "a", n: 3 },
      { role: "tutorial", kpId: "b", n: 4 },
      { role: "check", kpId: "b", n: 5 },
    ]
    expect(lessonSlice(tagged, "a", false).map((b) => b.n)).toEqual([1, 2, 3])
    expect(lessonSlice(tagged, "b", false).map((b) => b.n)).toEqual([1, 4, 5])
    expect(lessonSlice(tagged, "b", true).map((b) => b.n)).toEqual([4, 5])
  })
})

describe("lessonSection", () => {
  const slice = [
    { role: "tutorial", n: 1 },
    { role: "tutorial", kpId: "a", n: 2 },
    { role: "example", kpId: "a", exampleKey: "ex1", n: 3 },
    { role: "check", kpId: "a", n: 4 },
    { role: "check", kpId: "a", n: 5 },
    { role: "tutorial", kpId: "a", n: 6 },
    { role: "check", kpId: "a", n: 7 },
    { role: "tutorial", kpId: "a", n: 8 },
    { role: "example", kpId: "a", exampleKey: "ex2", n: 9 },
    { role: "check", kpId: "a", n: 10 },
    { role: "example", kpId: "a", exampleKey: "ex3", n: 11 },
    { role: "check", kpId: "a", n: 12 },
  ]

  test("all the teaching since the previous example's checks, the example and its checks", () => {
    // The first section starts at the KP's first block, without the general intro.
    expect(lessonSection(slice, "ex1").map((b) => b.n)).toEqual([2, 3, 4, 5])
    // A check between two tutorials stays in: it belongs to this section's teaching.
    expect(lessonSection(slice, "ex2").map((b) => b.n)).toEqual([6, 7, 8, 9, 10])
    // An example right after another example's checks has no teaching of its own.
    expect(lessonSection(slice, "ex3").map((b) => b.n)).toEqual([11, 12])
  })

  test("empty when the slice has no such example", () => {
    expect(lessonSection(slice, "nope")).toEqual([])
  })
})
