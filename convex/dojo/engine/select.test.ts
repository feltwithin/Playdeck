import { describe, expect, test } from "vitest"

import { DEFAULT_COURSE_SETTINGS } from "../../../features/dojo/content/settings"

import { initCard } from "./fsrs"
import { discreteNormal } from "./grid"
import { guessFloor, pCorrect } from "./irt"
import {
  EXAM_EXPOSURE_TARGET,
  EXAM_PREP_MAX_TRIED,
  EXAM_PREP_TARGET,
  decisionInformation,
  type ExamExposure,
  examPrepProgress,
  examReadyOf,
  focusScope,
  INTERLEAVE_RUN,
  nextActivity,
  pickItem,
  predictCorrect,
  REVIEW_RUN,
  type PickInput,
} from "./select"
import { syntheticBank } from "./simulate"
import type { EngineKp, KpModel } from "./types"
import { initialModel } from "./update"

const NOW = Date.UTC(2026, 9, 10, 9)
const DAY_MS = 24 * 60 * 60 * 1000
const settings = DEFAULT_COURSE_SETTINGS
const items = syntheticBank()

const pick = (over: Partial<PickInput> = {}) =>
  pickItem({
    items,
    model: initialModel(),
    mode: "practice",
    settings,
    attempts: [],
    exposedKeys: new Set(),
    nowMs: NOW,
    seed: "u:1",
    ...over,
  })!

/** P(correct) at the prior mean θ̂ = 0. */
const pAtPrior = (i: (typeof items)[number]) =>
  pCorrect(0, i.b, guessFloor(i.format))

describe("pickItem", () => {
  test("picks near the target success rate", () => {
    const { item, targetP } = pick()
    expect(targetP).toBe(0.7)
    expect(Math.abs(pAtPrior(item) - 0.7)).toBeLessThan(0.15)
  })

  test("post-lesson and review targets are easier", () => {
    expect(
      pick({ model: { ...initialModel(), easyRemaining: 2 } }).targetP
    ).toBe(0.8)
    expect(pick({ mode: "review" }).targetP).toBe(0.85)
  })

  test("a stronger student gets harder items", () => {
    const strong = { ...initialModel(), posterior: discreteNormal(2, 0.3) }
    expect(pick({ model: strong }).item.b).toBeGreaterThan(pick().item.b)
  })

  test("deterministic for a seed, and varies across seeds", () => {
    expect(pick({ seed: "x" })).toEqual(pick({ seed: "x" }))
    const ids = new Set(
      Array.from({ length: 30 }, (_, i) => pick({ seed: `s${i}` }).item.id)
    )
    expect(ids.size).toBeGreaterThan(1)
    expect(ids.size).toBeLessThanOrEqual(3)
  })

  test("skips items attempted in the last 30 days", () => {
    const onTarget = pick().item.id
    const recent = items.map((i) => ({ itemId: i.id, atMs: NOW - DAY_MS }))
    const keep = recent.filter((a) => a.itemId !== onTarget)
    expect(pick({ attempts: keep }).item.id).toBe(onTarget)
  })

  test("repeats an on-target item when every unseen one is far off", () => {
    const hardest = new Set(["item-20", "item-21", "item-22", "item-23", "item-24"])
    const attempts = items
      .filter((i) => !hardest.has(i.id))
      .map((i, n) => ({ itemId: i.id, atMs: NOW - DAY_MS + n }))
    for (let s = 0; s < 20; s++) {
      const { item } = pick({ attempts, seed: `r${s}` })
      expect(hardest.has(item.id)).toBe(false)
      expect(Math.abs(pAtPrior(item) - 0.7)).toBeLessThanOrEqual(0.15)
    }
  })

  test("the repeat fallback never serves the last 5 attempted items", () => {
    const hardest = new Set(["item-20", "item-21", "item-22", "item-23", "item-24"])
    // Attempt the on-target items last, so they are the most recent ones.
    const byDistance = items
      .filter((i) => !hardest.has(i.id))
      .sort((a, b) => Math.abs(pAtPrior(b) - 0.7) - Math.abs(pAtPrior(a) - 0.7))
    const attempts = byDistance.map((i, n) => ({
      itemId: i.id,
      atMs: NOW - DAY_MS + n,
    }))
    const lastFive = new Set(byDistance.slice(-5).map((i) => i.id))
    for (let s = 0; s < 20; s++) {
      expect(lastFive.has(pick({ attempts, seed: `l${s}` }).item.id)).toBe(false)
    }
  })

  test("falls back to items older than 3 days, then any item", () => {
    const onTarget = pick().item.id
    const attempts = items.map((i) => ({
      itemId: i.id,
      atMs: i.id === onTarget ? NOW - 10 * DAY_MS : NOW - DAY_MS,
    }))
    expect(pick({ attempts }).item.id).toBe(onTarget)
    const all = items.map((i) => ({ itemId: i.id, atMs: NOW - 60_000 }))
    expect(pick({ attempts: all })).toBeDefined()
  })

  test("avoids lesson-exposed items unless that leaves fewer than 3", () => {
    const exposed = new Set(items.slice(0, 23).map((i) => i.key))
    const few = pick({ exposedKeys: exposed })
    expect(few).toBeDefined()
    const some = new Set(["item-5", "item-6", "item-7", "item-8", "item-9"])
    for (let i = 0; i < 20; i++) {
      expect(
        some.has(pick({ exposedKeys: some, seed: `e${i}` }).item.key)
      ).toBe(false)
    }
  })

  test("empty KP returns null", () => {
    expect(pickItem({ ...({} as PickInput), items: [] })).toBeNull()
  })
})

describe("nextActivity", () => {
  const kp = (
    id: string,
    topicOrder: number,
    order: number,
    prereqs: string[] = []
  ): EngineKp => ({
    id,
    topicId: `t${topicOrder}`,
    prerequisiteIds: prereqs,
    entryB: -1,
    passB: 0,
    enabled: true,
    order,
    topicOrder,
  })
  const kps = [kp("a", 0, 0), kp("b", 0, 1, ["a"]), kp("c", 1, 0)]
  const base = {
    kps,
    states: new Map<string, KpModel>(),
    cards: new Map(),
    exams: [],
    nowMs: NOW,
    settings,
  }
  const state = (
    status: KpModel["status"],
    lastAttemptMs?: number
  ): KpModel => ({
    ...initialModel(),
    status,
    lastAttemptMs,
  })

  test("served item first", () => {
    expect(
      nextActivity({ ...base, served: { kpId: "c", itemId: "i" } })
    ).toEqual({
      kind: "served",
      kpId: "c",
      itemId: "i",
    })
  })

  test("due reviews before everything else; exam topics first", () => {
    const due = initCard(NOW - 30 * DAY_MS, settings.fsrsRequestRetention)
    const cards = new Map([
      ["a", due],
      ["c", { ...due, dueMs: NOW - 1 }],
    ])
    const states = new Map([
      ["a", state("passed")],
      ["c", state("passed")],
      ["b", state("relearning", NOW)],
    ])
    expect(nextActivity({ ...base, cards, states }).kind).toBe("review")
    const exams = [{ dateMs: NOW + 3 * DAY_MS, topicIds: ["t1"] }]
    expect(nextActivity({ ...base, cards, states, exams })).toEqual({
      kind: "review",
      kpId: "c",
    })
  })

  test("a missed review is followed by another item on the same KP, even if not due", () => {
    const card = {
      ...initCard(NOW - DAY_MS, settings.fsrsRequestRetention),
      dueMs: NOW + 60_000,
    }
    const states = new Map([
      ["a", { ...state("passed", NOW - 1000), consecutiveReviewIncorrect: 1 }],
      ["c", state("passed")],
    ])
    const cards = new Map([
      ["a", card],
      ["c", { ...card, dueMs: NOW - 1 }],
    ])
    // `c` is due, but `a` was just missed: it comes first.
    expect(nextActivity({ ...base, states, cards })).toEqual({
      kind: "review",
      kpId: "a",
    })
    // A disabled KP never follows up.
    const off = kps.map((k) => (k.id === "a" ? { ...k, enabled: false } : k))
    expect(nextActivity({ ...base, kps: off, states, cards })).toEqual({
      kind: "review",
      kpId: "c",
    })
  })

  test("relearning, then recent learning, then the frontier", () => {
    const states = new Map([
      ["a", state("passed")],
      ["b", state("learning", NOW - DAY_MS)],
    ])
    expect(nextActivity({ ...base, states })).toMatchObject({
      kpId: "b",
      why: "learning",
    })

    states.set("c", state("relearning", NOW - 2 * DAY_MS))
    expect(nextActivity({ ...base, states })).toMatchObject({
      kpId: "c",
      why: "relearning",
    })

    // Left alone for over a week: still comes back, before new KPs open
    // (it isn't frontier, and everything above it waits on it).
    const stale = new Map([["b", state("learning", NOW - 8 * DAY_MS)]])
    expect(nextActivity({ ...base, states: stale })).toMatchObject({
      kpId: "b",
      why: "learning",
    })
  })

  test("stale learning KPs share the open-KP budget with the frontier", () => {
    const many = [
      kp("s1", 0, 0),
      kp("s2", 0, 1),
      kp("s3", 0, 2),
      kp("s4", 0, 3),
      kp("f", 1, 0),
    ]
    const states = new Map(
      ["s1", "s2", "s3", "s4"].map((id, i) => [
        id,
        state("learning", NOW - (8 + i) * DAY_MS),
      ])
    )
    const seen = new Set<string>()
    for (let i = 0; i < 40; i++) {
      const next = nextActivity({
        ...base,
        kps: many,
        states,
        streak: { kpId: "s1", count: 5 },
        seed: `${i}`,
      })
      if (next.kind === "practice") seen.add(next.kpId)
    }
    // The 3 most recent stale KPs fill the pool; the frontier waits.
    expect([...seen].sort()).toEqual(["s2", "s3"])
  })

  test("frontier needs passed prerequisites and prefers exam topics", () => {
    expect(nextActivity(base)).toMatchObject({ kpId: "a", why: "frontier" })
    const exams = [{ dateMs: NOW + 30 * DAY_MS, topicIds: ["t1"] }]
    expect(nextActivity({ ...base, exams })).toMatchObject({ kpId: "c" })
  })

  describe("focus group", () => {
    const focus = { topicIds: new Set(["t1"]) }

    test("new learning stays in the group's topics", () => {
      expect(nextActivity(base)).toMatchObject({ kind: "practice", kpId: "a" })
      expect(nextActivity({ ...base, focus })).toMatchObject({
        kind: "practice",
        kpId: "c",
        why: "frontier",
      })
    })

    test("an untouched prerequisite outside the group is assumed known", () => {
      const chain = [kp("a", 0, 0), kp("b", 0, 1), kp("c", 1, 0, ["a"])]
      expect(nextActivity({ ...base, kps: chain, focus })).toMatchObject({
        kind: "practice",
        kpId: "c",
        why: "frontier",
      })
    })

    test("a prerequisite with a gap comes in and blocks", () => {
      const chain = [kp("a", 0, 0), kp("b", 0, 1), kp("c", 1, 0, ["a"])]
      const states = new Map([["a", state("needs_lesson", NOW - DAY_MS)]])
      expect(nextActivity({ ...base, kps: chain, states, focus })).toMatchObject({
        kind: "practice",
        kpId: "a",
      })
      // Passed, it drops out of scope; `b` (outside, not a prerequisite) never opens.
      const passed = new Map([["a", state("passed", NOW - DAY_MS)]])
      expect(nextActivity({ ...base, kps: chain, states: passed, focus })).toMatchObject({
        kind: "practice",
        kpId: "c",
      })
    })

    test("a prerequisite inside the group still blocks", () => {
      const chain = [kp("a", 1, 0), kp("c", 1, 1, ["a"])]
      expect(nextActivity({ ...base, kps: chain, focus })).toMatchObject({ kpId: "a" })
    })

    test("due reviews outside the group still come", () => {
      const due = initCard(NOW - 30 * DAY_MS, settings.fsrsRequestRetention)
      const states = new Map([["a", state("passed")]])
      const cards = new Map([["a", { ...due, dueMs: NOW - 1 }]])
      expect(nextActivity({ ...base, states, cards, focus })).toEqual({
        kind: "review",
        kpId: "a",
      })
    })

    test("focusScope adds only ancestors with a gap", () => {
      const chain = [
        kp("a", 0, 0),
        kp("b", 0, 1, ["a"]),
        kp("s", 0, 2, ["b"]),
        kp("r", 0, 3, ["s"]),
        kp("u", 0, 4, ["r"]),
        kp("c", 1, 0, ["u"]),
      ]
      const byId = new Map(chain.map((k) => [k.id, k]))
      const states = new Map([
        ["a", state("passed")],
        ["b", state("learning", NOW - DAY_MS)],
        ["s", state("learning", NOW - 30 * DAY_MS)],
        ["r", state("relearning", NOW - 30 * DAY_MS)],
      ])
      // b: learning this week; r: relearning; s: stale learning; u: untouched.
      expect([...focusScope(focus, chain, states, byId, NOW)].sort()).toEqual([
        "b",
        "c",
        "r",
      ])
    })
  })

  describe("learn first", () => {
    // a, b in t0 have a lesson; c in t1 doesn't. Nothing has prerequisites.
    const lkps = [kp("a", 0, 0), kp("b", 0, 1), kp("c", 1, 0)]
    const learnFirst = {
      lessonKpIds: new Set(["a", "b"]),
      passMinAttempts: settings.passMinAttempts,
    }
    const lbase = { ...base, kps: lkps, learnFirst }
    const learned = (nAttempts: number, easyRemaining = 0): KpModel => ({
      ...state("learning", NOW - 1000),
      lastLessonCompletedMs: NOW - 60_000,
      nAttempts,
      easyRemaining,
    })

    test("a new KP with a lesson opens with it; off, it opens with practice", () => {
      expect(nextActivity(lbase)).toEqual({ kind: "lesson", kpId: "a" })
      expect(nextActivity({ ...lbase, learnFirst: undefined })).toMatchObject({
        kind: "practice",
        kpId: "a",
        why: "frontier",
      })
    })

    test("a new KP without a lesson is practised", () => {
      const states = new Map([
        ["a", state("passed")],
        ["b", state("passed")],
      ])
      expect(nextActivity({ ...lbase, states })).toMatchObject({
        kind: "practice",
        kpId: "c",
        why: "frontier",
      })
    })

    test("due reviews come before a lesson", () => {
      const due = initCard(NOW - 30 * DAY_MS, settings.fsrsRequestRetention)
      const states = new Map([["c", state("passed")]])
      const cards = new Map([["c", { ...due, dueMs: NOW - 1 }]])
      // Not urgent: without Learn First the frontier would interleave first.
      expect(
        nextActivity({ ...lbase, states, cards, recentModes: ["review", "review"] })
      ).toEqual({ kind: "review", kpId: "c" })
    })

    test("the easier items after a lesson come in a row", () => {
      const states = new Map([
        ["a", learned(1, 2)],
        ["c", state("learning", NOW - 2000)],
      ])
      const next = nextActivity({ ...lbase, states, streak: { kpId: "a", count: 5 } })
      expect(next).toMatchObject({ kind: "practice", kpId: "a" })
    })

    test("a KP right after its lesson, not yet answered, is practised (not lost)", () => {
      const states = new Map([
        ["a", { ...learned(0, settings.postLessonEasyCount), lastAttemptMs: undefined }],
      ])
      expect(nextActivity({ ...lbase, states })).toMatchObject({ kind: "practice", kpId: "a" })
      // Off too: the lesson counts as touching the KP.
      expect(nextActivity({ ...lbase, states, learnFirst: undefined })).toMatchObject({
        kind: "practice",
        kpId: "a",
      })
    })

    test("no second lesson while a learned KP has fewer than passMinAttempts answers", () => {
      const fresh = new Map([["a", learned(settings.passMinAttempts - 1)]])
      for (let i = 0; i < 10; i++) {
        expect(
          nextActivity({ ...lbase, states: fresh, streak: { kpId: "a", count: 2 }, seed: `${i}` })
        ).toMatchObject({ kind: "practice", kpId: "a" })
      }
      // Enough answers, passed or not: the next KP's lesson can open.
      const done = new Map([["a", learned(settings.passMinAttempts)]])
      expect(
        nextActivity({ ...lbase, states: done, streak: { kpId: "a", count: 2 } })
      ).toEqual({ kind: "lesson", kpId: "b" })
    })

    test("one new KP opens at a time", () => {
      const seen = new Set<string>()
      for (let i = 0; i < 20; i++) {
        const next = nextActivity({ ...lbase, seed: `${i}` })
        if (next.kind === "lesson" || next.kind === "practice") seen.add(next.kpId)
      }
      expect([...seen]).toEqual(["a"])
    })
  })

  describe("interleaving", () => {
    // Topic t0 holds a, b; t1 holds c, d. Nothing has prerequisites.
    const ikps = [kp("a", 0, 0), kp("b", 0, 1), kp("c", 1, 0), kp("d", 1, 1)]
    const ibase = { ...base, kps: ikps }

    test("stays on the streak KP for fewer than INTERLEAVE_RUN items", () => {
      const states = new Map([["a", state("learning", NOW - 1000)]])
      const streak = { kpId: "a", count: INTERLEAVE_RUN - 1 }
      expect(nextActivity({ ...ibase, states, streak })).toMatchObject({
        kpId: "a",
        why: "learning",
      })
    })

    test("rotates after INTERLEAVE_RUN items, preferring another topic", () => {
      const states = new Map([["a", state("learning", NOW - 1000)]])
      const streak = { kpId: "a", count: INTERLEAVE_RUN }
      for (const seed of ["s1", "s2", "s3", "s4", "s5"]) {
        const next = nextActivity({ ...ibase, states, streak, seed })
        // Pool: a (learning) + b, c (frontier, up to MAX_OPEN_KPS). c is the only other topic.
        expect(next).toMatchObject({ kpId: "c", why: "frontier" })
      }
    })

    test("opens frontier KPs up to MAX_OPEN_KPS while one is learning", () => {
      const states = new Map([["a", state("learning", NOW - 1000)]])
      const seen = new Set<string>()
      for (let i = 0; i < 40; i++) {
        const next = nextActivity({
          ...ibase,
          kps: [kp("a", 0, 0), kp("b", 0, 1), kp("c", 0, 2), kp("d", 0, 3)],
          states,
          streak: { kpId: "a", count: INTERLEAVE_RUN },
          seed: `s${i}`,
        })
        if (next.kind === "practice") seen.add(next.kpId)
      }
      // Same topic, so any other open KP; d is beyond the cap.
      expect([...seen].sort()).toEqual(["b", "c"])
    })

    test("relearning comes first when rotating", () => {
      const states = new Map([
        ["a", state("learning", NOW - 1000)],
        ["b", state("relearning", NOW - DAY_MS)],
      ])
      const streak = { kpId: "a", count: INTERLEAVE_RUN }
      expect(nextActivity({ ...ibase, states, streak })).toMatchObject({
        kpId: "b",
        why: "relearning",
      })
    })

    test("a pool of one keeps serving it", () => {
      const solo = [kp("a", 0, 0), kp("b", 0, 1, ["a"])]
      const states = new Map([["a", state("learning", NOW - 1000)]])
      const streak = { kpId: "a", count: 5 }
      expect(
        nextActivity({ ...ibase, kps: solo, states, streak })
      ).toMatchObject({ kpId: "a" })
    })

    test("due reviews still come before rotation", () => {
      const due = initCard(NOW - 30 * DAY_MS, settings.fsrsRequestRetention)
      const states = new Map([
        ["a", state("learning", NOW - 1000)],
        ["d", state("passed")],
      ])
      const streak = { kpId: "a", count: 1 }
      expect(
        nextActivity({ ...ibase, states, cards: new Map([["d", due]]), streak })
      ).toEqual({ kind: "review", kpId: "d" })
    })
  })

  describe("mixing reviews into learning", () => {
    const ikps = [kp("a", 0, 0), kp("b", 0, 1), kp("c", 1, 0), kp("d", 1, 1)]
    const ibase = { ...base, kps: ikps }
    // Due a moment ago with R just under 0.9: due, but not urgent.
    const justDue = (() => {
      const card = initCard(NOW - 3 * DAY_MS, settings.fsrsRequestRetention)
      return { ...card, dueMs: NOW - 60_000 }
    })()
    const learningAndDue = () => ({
      states: new Map([
        ["a", state("learning", NOW - 1000)],
        ["d", state("passed")],
      ]),
      cards: new Map([["d", justDue]]),
    })

    test("a non-urgent review waits after REVIEW_RUN reviews in a row", () => {
      const s = learningAndDue()
      const reviewed = Array<"review">(REVIEW_RUN).fill("review")
      expect(
        nextActivity({ ...ibase, ...s, recentModes: reviewed })
      ).toMatchObject({ kind: "practice", kpId: "a" })
      expect(
        nextActivity({ ...ibase, ...s, recentModes: ["practice", "review"] })
      ).toEqual({ kind: "review", kpId: "d" })
    })

    test("reviewsFirst serves a non-urgent review even after a run of them", () => {
      const s = learningAndDue()
      expect(
        nextActivity({
          ...ibase,
          ...s,
          recentModes: ["review", "review"],
          reviewsFirst: true,
        })
      ).toEqual({ kind: "review", kpId: "d" })
    })

    test("urgent reviews (R below the recall cutoff) never wait", () => {
      const fading = initCard(NOW - 60 * DAY_MS, settings.fsrsRequestRetention)
      const s = learningAndDue()
      s.cards.set("d", fading)
      expect(
        nextActivity({ ...ibase, ...s, recentModes: ["review", "review"] })
      ).toEqual({ kind: "review", kpId: "d" })
    })

    test("with nothing to practise, reviews keep coming", () => {
      const states = new Map(ikps.map((k) => [k.id, state("passed")]))
      expect(
        nextActivity({
          ...ibase,
          states,
          cards: new Map([["d", justDue]]),
          recentModes: ["review", "review"],
        })
      ).toEqual({ kind: "review", kpId: "d" })
    })

    test("a card on an unpassed KP never queues a review", () => {
      const states = new Map([["a", state("learning", NOW - 1000)]])
      const cards = new Map([["a", justDue]])
      expect(nextActivity({ ...ibase, states, cards })).toMatchObject({
        kind: "practice",
      })
    })

    test("an exam close by brings a not-yet-due review forward", () => {
      const card = initCard(NOW - 2 * DAY_MS, settings.fsrsRequestRetention)
      const states = new Map(ikps.map((k) => [k.id, state("passed")]))
      const cards = new Map([["c", { ...card, dueMs: NOW + 2 * DAY_MS }]])
      expect(nextActivity({ ...ibase, states, cards }).kind).toBe("caught_up")
      const exams = [{ dateMs: NOW + DAY_MS, topicIds: ["t1"] }]
      expect(nextActivity({ ...ibase, states, cards, exams })).toEqual({
        kind: "review",
        kpId: "c",
      })
    })
  })

  describe("exam prep", () => {
    // Everything passed; an exam 20 days out is past the retention ramp, so
    // no review is pulled forward and only consolidation is left to offer.
    const ikps = [kp("a", 0, 0), kp("b", 0, 1), kp("c", 1, 0), kp("d", 1, 1)]
    const card = initCard(NOW - 2 * DAY_MS, settings.fsrsRequestRetention)
    const states = new Map(ikps.map((k) => [k.id, state("passed")]))
    const cards = new Map(
      ikps.map((k) => [k.id, { ...card, dueMs: NOW + 5 * DAY_MS }])
    )
    const exams = [{ dateMs: NOW + 20 * DAY_MS, topicIds: ["t1"] }]
    const pbase = { ...base, kps: ikps, states, cards }

    test("without an exam there is nothing to prepare", () => {
      expect(nextActivity(pbase).kind).toBe("caught_up")
    })

    test("a passed KP in an exam topic gets consolidation", () => {
      const next = nextActivity({ ...pbase, exams })
      expect(next).toMatchObject({ kind: "consolidate", examMs: exams[0].dateMs })
      expect(["c", "d"]).toContain((next as { kpId: string }).kpId)
    })

    test("an exam beyond the prep window or in other topics is ignored", () => {
      const far = [{ dateMs: NOW + 60 * DAY_MS, topicIds: ["t1"] }]
      expect(nextActivity({ ...pbase, exams: far }).kind).toBe("caught_up")
      const other = [{ dateMs: NOW + 20 * DAY_MS, topicIds: ["t9"] }]
      expect(nextActivity({ ...pbase, exams: other }).kind).toBe("caught_up")
    })

    const ex = (solved: number, tried = solved): ExamExposure => ({ solved, tried })

    test("a KP with its target solved is done; all done → caught up", () => {
      const examExposure = new Map([["c", ex(EXAM_EXPOSURE_TARGET)]])
      expect(nextActivity({ ...pbase, exams, examExposure })).toMatchObject({
        kind: "consolidate",
        kpId: "d",
      })
      examExposure.set("d", ex(EXAM_EXPOSURE_TARGET))
      expect(nextActivity({ ...pbase, exams, examExposure }).kind).toBe(
        "caught_up"
      )
    })

    test("misses don't count: seen is not solved, until the tries cap", () => {
      const examExposure = new Map([
        ["c", ex(EXAM_EXPOSURE_TARGET)],
        ["d", ex(3, EXAM_EXPOSURE_TARGET)],
      ])
      expect(nextActivity({ ...pbase, exams, examExposure })).toMatchObject({
        kind: "consolidate",
        kpId: "d",
      })
      examExposure.set("d", ex(3, EXAM_PREP_MAX_TRIED))
      expect(nextActivity({ ...pbase, exams, examExposure }).kind).toBe(
        "caught_up"
      )
    })

    test("Keep practising serves prep past the target", () => {
      const examExposure = new Map([
        ["c", ex(EXAM_EXPOSURE_TARGET)],
        ["d", ex(EXAM_EXPOSURE_TARGET)],
      ])
      expect(
        nextActivity({ ...pbase, exams, examExposure, extraPrep: true }).kind
      ).toBe("consolidate")
    })

    test("learning and due reviews come before consolidation", () => {
      const learning = new Map(states).set("a", state("learning", NOW - 1000))
      expect(
        nextActivity({ ...pbase, states: learning, exams })
      ).toMatchObject({ kind: "practice", kpId: "a" })
      const due = new Map(cards).set("c", { ...card, dueMs: NOW - 1000 })
      expect(nextActivity({ ...pbase, cards: due, exams })).toMatchObject({
        kind: "review",
      })
    })

    test("mid-course: exam topics' new KPs, then prep, then other new topics", () => {
      // t1 (exam): c passed, e new. t2 (not in the exam): f new.
      const mkps = [...ikps, kp("e", 1, 2), kp("f", 2, 0)]
      const mbase = { ...pbase, kps: mkps }
      expect(nextActivity({ ...mbase, exams })).toMatchObject({
        kind: "practice",
        kpId: "e",
      })
      const ePassed = new Map(states).set("e", state("passed"))
      expect(nextActivity({ ...mbase, states: ePassed, exams })).toMatchObject({
        kind: "consolidate",
      })
      const prepped = new Map(
        ["c", "d", "e"].map((id) => [id, ex(EXAM_EXPOSURE_TARGET)])
      )
      expect(
        nextActivity({ ...mbase, states: ePassed, exams, examExposure: prepped })
      ).toMatchObject({ kind: "practice", kpId: "f", why: "frontier" })
      // Without an exam, the new topic comes straight away.
      expect(nextActivity({ ...mbase, states: ePassed })).toMatchObject({
        kind: "practice",
        kpId: "f",
      })
    })

    test("the nearer exam's KPs come first", () => {
      // t0 (a, b) in an exam in 25 days; t1 (c, d) in one in 3 days.
      const two = [
        { dateMs: NOW + 25 * DAY_MS, topicIds: ["t0"] },
        { dateMs: NOW + 3 * DAY_MS, topicIds: ["t1"] },
      ]
      // Cards not due before the near exam even with its retention boost.
      const fresh = new Map(
        ikps.map((k) => [k.id, initCard(NOW, settings.fsrsRequestRetention)])
      )
      for (let i = 0; i < 6; i++) {
        const next = nextActivity({
          ...pbase,
          cards: fresh,
          exams: two,
          seed: `s${i}`,
          streak: { kpId: i % 2 ? "c" : "d", count: 1 },
        })
        expect(next).toMatchObject({ kind: "consolidate", examMs: two[1].dateMs })
      }
    })

    test("prep rotates to another KP after every item", () => {
      const next = nextActivity({
        ...pbase,
        exams,
        streak: { kpId: "c", count: 1 },
      })
      expect(next).toMatchObject({ kind: "consolidate", kpId: "d" })
    })

    test("progress counts problems solved over the target for KPs in scope", () => {
      expect(examPrepProgress(ikps, states, [], new Map(), NOW)).toBeNull()
      const exposure = new Map([
        ["c", ex(3, 6)],
        ["d", ex(EXAM_EXPOSURE_TARGET + 2)],
      ])
      expect(examPrepProgress(ikps, states, exams, exposure, NOW)).toEqual({
        examMs: exams[0].dateMs,
        examTitle: null,
        done: 3 + EXAM_EXPOSURE_TARGET,
        total: 2 * EXAM_EXPOSURE_TARGET,
        kpIds: ["c", "d"],
        remainingKps: 1,
        allPassed: true,
      })
    })

    test("ready for the exam only when all passed and prepped", () => {
      const done = new Map([
        ["c", ex(EXAM_EXPOSURE_TARGET)],
        ["d", ex(EXAM_EXPOSURE_TARGET)],
      ])
      const titled = [{ ...exams[0], title: "Midterm" }]
      expect(
        examReadyOf(examPrepProgress(ikps, states, titled, done, NOW))
      ).toEqual({
        examMs: exams[0].dateMs,
        title: "Midterm",
        solved: 2 * EXAM_EXPOSURE_TARGET,
      })
      const partial = new Map(done).set("d", ex(2))
      expect(
        examReadyOf(examPrepProgress(ikps, states, titled, partial, NOW))
      ).toBeNull()
      const learning = new Map(states).set("d", state("learning", NOW))
      expect(
        examReadyOf(examPrepProgress(ikps, learning, titled, done, NOW))
      ).toBeNull()
    })

    test("prep aims at its own target success rate", () => {
      expect(pick({ targetOverride: EXAM_PREP_TARGET }).targetP).toBe(
        EXAM_PREP_TARGET
      )
    })
  })

  test("disabled KPs are skipped; all done → caught up with next due", () => {
    const card = initCard(NOW, settings.fsrsRequestRetention)
    const states = new Map(kps.map((k) => [k.id, state("passed")]))
    const cards = new Map([["a", card]])
    expect(nextActivity({ ...base, states, cards })).toEqual({
      kind: "caught_up",
      nextReviewMs: card.dueMs,
    })
    const off = kps.map((k) => ({ ...k, enabled: false }))
    expect(nextActivity({ ...base, kps: off })).toEqual({ kind: "caught_up" })
  })

  test("review compression: a due review that covers other due KPs goes first", () => {
    // b builds on a; both passed and equally overdue.
    const overdue = {
      ...initCard(NOW - 6 * DAY_MS, settings.fsrsRequestRetention),
      dueMs: NOW - 1,
    }
    const states = new Map([
      ["a", state("passed")],
      ["b", state("passed")],
    ])
    const cards = new Map([
      ["a", overdue],
      ["b", overdue],
    ])
    // Not urgent at the default recall cutoff? Lower it so both are plain due.
    const lenient = { ...settings, recallThreshold: 0 }
    expect(
      nextActivity({ ...base, states, cards, settings: lenient })
    ).toEqual({ kind: "review", kpId: "b" })
  })
})

describe("posterior-aware picking", () => {
  const input = { b: 0, format: "input" as const }

  test("predictCorrect averages over the posterior", () => {
    const point = discreteNormal(1, 0.05)
    expect(predictCorrect(point, input)).toBeCloseTo(pCorrect(1, 0, 0), 2)
    // A wide posterior is less sure either way: closer to 1/2 than the point.
    const wide = discreteNormal(1, 1.5)
    expect(predictCorrect(wide, input)).toBeLessThan(pCorrect(1, 0, 0))
    expect(predictCorrect(wide, input)).toBeGreaterThan(0.5)
  })

  test("items near the pass bar tell the most about passing", () => {
    const kp = { entryB: -1, passB: 0 }
    const post = discreteNormal(0, 0.8)
    const near = decisionInformation(post, { b: 0, format: "input" }, kp)
    const far = decisionInformation(post, { b: 3, format: "input" }, kp)
    expect(near).toBeGreaterThan(far)
    // A 5-option MCQ at the same b is weaker evidence (guessing floor).
    expect(decisionInformation(post, { b: 0, format: "mcq" }, kp)).toBeLessThan(near)
  })

  test("with the KP given, the pick stays on target", () => {
    const { item, targetP } = pick({ kp: { entryB: -1, passB: 0 } })
    expect(Math.abs(predictCorrect(initialModel().posterior, item) - targetP)).toBeLessThan(0.15)
  })

  test("avoids the last item's worked example when an equal item exists", () => {
    const bank = syntheticBank().map((i, n) => ({ ...i, sectionKey: `ex-${n % 2}` }))
    const last = bank[12]
    for (let s = 0; s < 20; s++) {
      const picked = pickItem({
        items: bank,
        model: initialModel(),
        mode: "practice",
        settings,
        attempts: [{ itemId: last.id, atMs: NOW - 60_000 }],
        exposedKeys: new Set(),
        nowMs: NOW,
        seed: `u:${s}`,
      })!
      expect(picked.item.sectionKey).not.toBe(last.sectionKey)
    }
  })
})
