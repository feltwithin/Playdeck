import { describe, expect, test } from "vitest"

import {
  clampTeamCount,
  desiredTeamIds,
  findOrphanedPlayerUids,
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
