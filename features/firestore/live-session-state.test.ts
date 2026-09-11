import { describe, expect, test } from "vitest"

import {
  aggregatePollCounts,
  aggregateQuestionCounts,
  countQuestionAnswers,
  getBattleLockedMap,
  getBattleTargetsMap,
  hasAnotherOpenQuestion,
  isPollClosed,
  myPollVote,
  myQuestionAnswer,
  questionStatus,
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
})
