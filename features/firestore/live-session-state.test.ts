import { describe, expect, test } from "vitest"

import {
  aggregatePollCounts,
  aggregateQuestionCounts,
  computeExtendedDeadline,
  computeRevealSummary,
  computeTeamAnswerProgress,
  computeTeamPointsLeaderboard,
  countQuestionAnswers,
  DEFAULT_QUESTION_DURATION_SEC,
  getBattleLockedMap,
  getBattleTargetsMap,
  getQuestionSecondsLeft,
  hasAnotherOpenQuestion,
  isPollClosed,
  isQuestionExpired,
  missedVotersForQuestion,
  myPollVote,
  myQuestionAnswer,
  questionStatus,
  validateQuestionDuration,
} from "@/features/firestore/live-session-state"

describe("firestore live-session pure state", () => {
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

  test("merges battle team prep rows", () => {
    const prep = [
      { id: "r1", teamId: "team_1", targetTeamId: "team_2", locked: true },
      { id: "r2", teamId: "team_2", targetTeamId: "team_1" },
    ]
    expect(getBattleTargetsMap(prep)).toEqual({
      team_1: "team_2",
      team_2: "team_1",
    })
    expect(getBattleLockedMap(prep)).toEqual({ team_1: true })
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

  test("sorts team leaderboard by member points with HP tiebreak", () => {
    const teams = [
      { teamId: "team_1", name: "Red", color: "red", hp: 8, status: "active" as const },
      { teamId: "team_2", name: "Blue", color: "blue", hp: 10, status: "active" as const },
      { teamId: "team_3", name: "Green", color: "green", hp: 6, status: "active" as const },
    ]
    const players = [
      { uid: "u1", teamId: "team_1", playPoints: 30 },
      { uid: "u2", teamId: "team_1", playPoints: 10 },
      { uid: "u3", teamId: "team_2", playPoints: 40 },
      { uid: "u4", teamId: "team_3", playPoints: 50 },
      { uid: "u5", teamId: undefined, playPoints: 100 },
    ]
    const rows = computeTeamPointsLeaderboard(teams, players)
    // team_3: 50 pts first; team_1 and team_2 tie at 40 -> HP breaks (10 > 8)
    expect(rows.map((r) => r.team.teamId)).toEqual(["team_3", "team_2", "team_1"])
    expect(rows.map((r) => r.points)).toEqual([50, 40, 40])
    expect(rows[1]?.hp).toBe(10)
    expect(rows[2]?.memberCount).toBe(2)
    // Unteamed players never count toward any team.
    expect(rows.every((r) => r.points <= 50)).toBe(true)
  })

  test("team leaderboard is stable on teamId when points and HP tie", () => {
    const teams = [
      { teamId: "team_2", name: "B", color: "", hp: 10, status: "active" as const },
      { teamId: "team_1", name: "A", color: "", hp: 10, status: "active" as const },
    ]
    const rows = computeTeamPointsLeaderboard(teams, [])
    expect(rows.map((r) => r.team.teamId)).toEqual(["team_1", "team_2"])
    expect(computeTeamPointsLeaderboard([], [])).toEqual([])
    expect(computeTeamPointsLeaderboard(null, null)).toEqual([])
  })

  test("computes reveal summary percentages from aggregates only", () => {
    const s = computeRevealSummary({
      counts: [3, 1, 2, 0],
      answeredCount: 6,
      correctOptionIndex: 0,
      myAnswer: 2,
    })
    expect(s.correctCount).toBe(3)
    expect(s.correctPct).toBeCloseTo(50, 5)
    expect(s.myPct).toBeCloseTo((2 / 6) * 100, 5)
    expect(
      computeRevealSummary({ counts: [0, 0], answeredCount: 0, correctOptionIndex: 0, myAnswer: null }).myPct,
    ).toBeNull()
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

  test("Task D: team answer progress groups submissions per team", () => {
    const teams = [
      { teamId: "team_1", name: "Red" },
      { teamId: "team_2", name: "Blue" },
    ]
    const players = [
      { uid: "a", name: "Ann", teamId: "team_1" },
      { uid: "b", name: "Bo", teamId: "team_1" },
      { uid: "c", name: "Cy", teamId: "team_2" },
      { uid: "d", name: "Dee", teamId: undefined },
      { uid: "e", name: "Eli", teamId: "team_gone" },
    ]
    const submissions = [
      { uid: "a", questionKey: "q1" },
      { uid: "c", questionKey: "q1" },
      { uid: "b", questionKey: "other" },
    ]
    const rows = computeTeamAnswerProgress({
      teams,
      players,
      submissions,
      questionKey: "q1",
    })
    expect(rows.map((r) => r.teamId)).toEqual(["team_1", "team_2", "__unassigned"])
    expect(rows[0]).toMatchObject({
      teamName: "Red",
      answered: 1,
      total: 2,
      missed: [{ uid: "b", name: "Bo" }],
    })
    expect(rows[1]).toMatchObject({ teamName: "Blue", answered: 1, total: 1, missed: [] })
    // Unteamed + unknown-team players group under "No team".
    expect(rows[2]).toMatchObject({ teamName: "No team", answered: 0, total: 2 })
    expect(rows[2]?.missed.map((m) => m.uid)).toEqual(["d", "e"])
    // Flattened missed-vote list carries team names for the collapsible list.
    expect(missedVotersForQuestion(rows).map((m) => m.uid)).toEqual(["b", "d", "e"])
    expect(missedVotersForQuestion(rows)[0]).toMatchObject({ teamName: "Red" })
    expect(missedVotersForQuestion(null)).toEqual([])
    // Empty key or no teams: nothing to show.
    expect(
      computeTeamAnswerProgress({ teams, players, submissions, questionKey: "" }),
    ).toEqual([])
    expect(
      computeTeamAnswerProgress({ teams: [], players: [], submissions: [], questionKey: "q1" }),
    ).toEqual([])
  })
})
