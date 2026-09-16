import { describe, expect, test } from "vitest"

import {
  clampTeamCount,
  desiredTeamIds,
  findOrphanedPlayerUids,
  missedRoundsCount,
  pickSmallestTeamId,
  removedTeamIds,
} from "@/features/firestore/live-session-state"

describe("team formation count switching", () => {
  test("clamps team count to 2..6", () => {
    expect(clampTeamCount(2)).toBe(2)
    expect(clampTeamCount(4)).toBe(4)
    expect(clampTeamCount(6)).toBe(6)
    expect(clampTeamCount(1)).toBe(2)
    expect(clampTeamCount(0)).toBe(2)
    expect(clampTeamCount(10)).toBe(6)
  })

  test("computes desired team ids", () => {
    expect(desiredTeamIds(2)).toEqual(["team_1", "team_2"])
    expect(desiredTeamIds(4)).toEqual(["team_1", "team_2", "team_3", "team_4"])
  })

  test("finds removed teams when shrinking 4 -> 2", () => {
    expect(
      removedTeamIds(["team_1", "team_2", "team_3", "team_4"], 2),
    ).toEqual(["team_3", "team_4"])
  })

  test("finds no removed teams when growing 2 -> 4", () => {
    expect(removedTeamIds(["team_1", "team_2"], 4)).toEqual([])
  })

  test("finds removed teams when shrinking 6 -> 4", () => {
    expect(
      removedTeamIds(
        ["team_1", "team_2", "team_3", "team_4", "team_5", "team_6"],
        4,
      ),
    ).toEqual(["team_5", "team_6"])
  })

  test("only unassigns players on removed teams, preserving survivors", () => {
    const players = [
      { uid: "u1", teamId: "team_1" },
      { uid: "u2", teamId: "team_3" },
      { uid: "u3", teamId: "team_4" },
      { uid: "u4", teamId: undefined },
    ]
    expect(findOrphanedPlayerUids(players, 2)).toEqual(["u2", "u3"])
  })

  test("no orphans when growing", () => {
    const players = [
      { uid: "u1", teamId: "team_1" },
      { uid: "u2", teamId: "team_2" },
    ]
    expect(findOrphanedPlayerUids(players, 4)).toEqual([])
  })
})

describe("Task C late-joiner helpers", () => {
  test("picks the smallest team deterministically", () => {
    const teams = [{ teamId: "team_1" }, { teamId: "team_2" }]
    const players = [
      { uid: "a", teamId: "team_1" },
      { uid: "b", teamId: "team_1" },
      { uid: "c", teamId: "team_2" },
    ]
    expect(pickSmallestTeamId(teams, players)).toBe("team_2")
  })

  test("ties break by teamId sort", () => {
    const teams = [{ teamId: "team_2" }, { teamId: "team_1" }]
    expect(pickSmallestTeamId(teams, [])).toBe("team_1")
  })

  test("returns null with no teams", () => {
    expect(pickSmallestTeamId([], [{ uid: "a", teamId: undefined }])).toBeNull()
  })

  test("missed rounds equals published summaries", () => {
    expect(missedRoundsCount([{ id: "r1" }, { id: "r2" }])).toBe(2)
    expect(missedRoundsCount([])).toBe(0)
    expect(missedRoundsCount(null)).toBe(0)
  })
})
