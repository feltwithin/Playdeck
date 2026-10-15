import { renderHook } from "@testing-library/react"
import { describe, expect, test } from "vitest"

import {
  aggregatePollCounts,
  aggregateQuestionCounts,
  computeExtendedDeadline,
  computeIndividualLeaderboard,
  countQuestionAnswers,
  DEFAULT_QUESTION_DURATION_SEC,
  getQuestionSecondsLeft,
  hasAnotherOpenQuestion,
  isPollClosed,
  isQuestionExpired,
  myPollVote,
  myQuestionAnswer,
  questionStatus,
  useQuestionAnswerTally,
  validateQuestionDuration,
} from "@/features/live/live-session-state"

describe("jazz live-session pure state", () => {
  test("aggregates poll votes per option", () => {
    const votes = [
      { id: "a", uid: "u1", pollKey: "p1", optionIndex: 0 },
      { id: "b", uid: "u2", pollKey: "p1", optionIndex: 2 },
      { id: "c", uid: "u3", pollKey: "other", optionIndex: 0 },
    ]
    expect(aggregatePollCounts(votes, "p1", 3)).toEqual([1, 0, 1])
  })

  test("reads my poll vote", () => {
    const votes = [{ id: "a", uid: "u1", pollKey: "p1", optionIndex: 1 }]
    expect(myPollVote(votes, "u1", "p1")).toBe(1)
    expect(myPollVote(votes, "u2", "p1")).toBeNull()
  })

  test("detects closed polls", () => {
    expect(isPollClosed(["a", "b"], "b")).toBe(true)
    expect(isPollClosed(["a"], "b")).toBe(false)
    expect(isPollClosed(undefined, "b")).toBe(false)
  })

  test("tracks question open/revealed status", () => {
    const states = [{ questionKey: "q1", status: "open" as const }]
    expect(questionStatus(states, "q1")).toBe("open")
    expect(questionStatus(states, "q2")).toBe("idle")
    expect(questionStatus(undefined, "q1")).toBe("idle")
    expect(hasAnotherOpenQuestion(states, "q2")).toBe(true)
    expect(hasAnotherOpenQuestion(states, "q1")).toBe(false)
  })

  test("aggregates question answers one per user", () => {
    const subs = [
      { id: "a", uid: "u1", questionKey: "q1", optionIndex: 2 },
      { id: "b", uid: "u2", questionKey: "q1", optionIndex: 2 },
    ]
    expect(countQuestionAnswers(subs, "q1")).toBe(2)
    expect(aggregateQuestionCounts(subs, "q1", 3)).toEqual([0, 0, 2])
    expect(myQuestionAnswer(subs, "u1", "q1")).toBe(2)
    expect(myQuestionAnswer(subs, "u9", "q1")).toBeNull()
  })

  test("validates question duration within slider bounds", () => {
    expect(DEFAULT_QUESTION_DURATION_SEC).toBe(27)
    expect(validateQuestionDuration(27)).toEqual({ ok: true, durationSec: 27 })
    expect(validateQuestionDuration(5).ok).toBe(true)
    expect(validateQuestionDuration(120).ok).toBe(true)
    expect(validateQuestionDuration(4).ok).toBe(false)
    expect(validateQuestionDuration(121).ok).toBe(false)
    expect(validateQuestionDuration(Number.NaN).ok).toBe(false)
  })

  test("derives seconds left from deadlineMs", () => {
    const now = 1_000_000
    expect(getQuestionSecondsLeft(now + 27_000, now)).toBe(27)
    expect(getQuestionSecondsLeft(now + 500, now)).toBe(1)
    expect(getQuestionSecondsLeft(now - 1, now)).toBe(0)
    expect(getQuestionSecondsLeft(null, now)).toBeNull()
    expect(getQuestionSecondsLeft(undefined, now)).toBeNull()
  })

  test("detects question expiry only when open and past deadline", () => {
    const now = 1_000_000
    expect(isQuestionExpired("open", now - 1, now)).toBe(true)
    expect(isQuestionExpired("open", now + 5_000, now)).toBe(false)
    expect(isQuestionExpired("revealed", now - 1, now)).toBe(false)
    expect(isQuestionExpired("idle", now - 1, now)).toBe(false)
    expect(isQuestionExpired("open", null, now)).toBe(false)
  })

  test("sorts individual leaderboard by playPoints desc", () => {
    const players = [
      { uid: "u1", name: "Bo", playPoints: 10 },
      { uid: "u2", name: "Ann", playPoints: 40 },
      { uid: "u3", name: "Cy", playPoints: 20 },
    ]
    const rows = computeIndividualLeaderboard(players)
    expect(rows.map((r) => r.uid)).toEqual(["u2", "u3", "u1"])
    expect(rows.map((r) => r.playPoints)).toEqual([40, 20, 10])
    expect(rows[0]).toMatchObject({ uid: "u2", name: "Ann", playPoints: 40 })
  })

  test("individual leaderboard breaks points ties by name, then uid", () => {
    const players = [
      { uid: "u-b", name: "Sam", playPoints: 30 },
      { uid: "u-a", name: "Sam", playPoints: 30 },
      { uid: "u-c", name: "Ann", playPoints: 30 },
    ]
    const rows = computeIndividualLeaderboard(players)
    // Ann first (name asc); the two Sams fall back to uid order for stability.
    expect(rows.map((r) => r.uid)).toEqual(["u-c", "u-a", "u-b"])
    expect(computeIndividualLeaderboard([])).toEqual([])
    expect(computeIndividualLeaderboard(null)).toEqual([])
    expect(computeIndividualLeaderboard(undefined)).toEqual([])
  })

  test("individual leaderboard defaults missing names and points", () => {
    const rows = computeIndividualLeaderboard([
      { uid: "u1", name: "", playPoints: undefined as unknown as number },
    ])
    expect(rows).toEqual([{ uid: "u1", name: "Player", playPoints: 0 }])
  })

  test("Task D: extended deadline bumps by extraSec with default +10s", () => {
    expect(
      computeExtendedDeadline({ openedAtMs: 0, deadlineMs: 27_000, extraSec: 10 }),
    ).toEqual({ ok: true, deadlineMs: 37_000, clamped: false })
    expect(
      computeExtendedDeadline({ openedAtMs: 0, deadlineMs: 27_000 }),
    ).toEqual({ ok: true, deadlineMs: 37_000, clamped: false })
  })

  test("Task D: extended deadline clamps at the 120s max from openedAt", () => {
    expect(
      computeExtendedDeadline({ openedAtMs: 0, deadlineMs: 115_000, extraSec: 10 }),
    ).toEqual({ ok: true, deadlineMs: 120_000, clamped: true })
    // Already at the max: no room left, so it errors instead of no-op writing.
    expect(
      computeExtendedDeadline({ openedAtMs: 0, deadlineMs: 120_000, extraSec: 10 }).ok,
    ).toBe(false)
  })

  test("Task D: extended deadline rejects bad input", () => {
    expect(
      computeExtendedDeadline({ openedAtMs: 0, deadlineMs: null, extraSec: 10 }).ok,
    ).toBe(false)
    expect(
      computeExtendedDeadline({ openedAtMs: null, deadlineMs: 27_000, extraSec: 10 }).ok,
    ).toBe(false)
    expect(
      computeExtendedDeadline({ openedAtMs: 0, deadlineMs: 27_000, extraSec: 0 }).ok,
    ).toBe(false)
    expect(
      computeExtendedDeadline({ openedAtMs: 0, deadlineMs: 27_000, extraSec: 121 }).ok,
    ).toBe(false)
    expect(
      computeExtendedDeadline({ openedAtMs: 0, deadlineMs: 27_000, extraSec: 2.5 }).ok,
    ).toBe(false)
  })
})

describe("useQuestionAnswerTally", () => {
  const results = [
    { id: "r1", questionKey: "old", counts: [3, 5], answeredCount: 8 },
  ]

  test("uses live rows for the subscribed question", () => {
    const subs = [
      { uid: "a", questionKey: "now", optionIndex: 1 },
      { uid: "b", questionKey: "now", optionIndex: 1 },
    ]
    const { result } = renderHook(() =>
      useQuestionAnswerTally(subs, results, "now", 3)
    )
    expect(result.current).toEqual({ counts: [0, 2, 0], answeredCount: 2 })
  })

  test("falls back to saved results for other questions", () => {
    const subs = [{ uid: "a", questionKey: "now", optionIndex: 1 }]
    const { result } = renderHook(() =>
      useQuestionAnswerTally(subs, results, "old", 3)
    )
    expect(result.current).toEqual({ counts: [3, 5, 0], answeredCount: 8 })
  })
})
