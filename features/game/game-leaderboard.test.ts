import { describe, expect, it } from "vitest"

import type { PlayerDoc } from "@/features/live/types"

import {
  buildGameLeaderboard,
  ordinal,
  pointsBehindNext,
  previousGameLeaderboard,
} from "./game-leaderboard"

function player(
  uid: string,
  playPoints: number,
  prevRank: number | null = null
): PlayerDoc {
  return {
    id: uid,
    uid,
    name: uid.toUpperCase(),
    playPoints,
    streak: 0,
    lastQuestionPoints: null,
    prevRank,
  }
}

describe("buildGameLeaderboard", () => {
  it("orders by points and gives ties the same rank", () => {
    const rows = buildGameLeaderboard([
      player("c", 500),
      player("a", 900),
      player("b", 500),
      player("d", 100),
    ])
    expect(rows.map((r) => [r.uid, r.rank])).toEqual([
      ["a", 1],
      ["b", 2],
      ["c", 2],
      ["d", 4],
    ])
  })

  it("reports places gained or lost since the last question", () => {
    const rows = buildGameLeaderboard([
      player("a", 900, 3),
      player("b", 800, 1),
      player("c", 100),
    ])
    expect(rows.map((r) => [r.uid, r.rankDelta])).toEqual([
      ["a", 2],
      ["b", -1],
      ["c", null],
    ])
  })
})

describe("previousGameLeaderboard", () => {
  it("rewinds the last question's points", () => {
    const rows = previousGameLeaderboard([
      { ...player("a", 1500), lastQuestionPoints: 1000 },
      { ...player("b", 900), lastQuestionPoints: 0 },
    ])
    expect(rows.map((r) => [r.uid, r.playPoints, r.rank, r.rankDelta])).toEqual(
      [
        ["b", 900, 1, null],
        ["a", 500, 2, null],
      ]
    )
  })
})

describe("pointsBehindNext", () => {
  it("finds the gap to the next higher score, skipping ties", () => {
    const rows = buildGameLeaderboard([
      player("a", 900),
      player("b", 500),
      player("c", 500),
    ])
    expect(pointsBehindNext(rows, "c")).toEqual({ name: "A", points: 400 })
    expect(pointsBehindNext(rows, "a")).toBeNull()
  })
})

describe("ordinal", () => {
  it.each([
    [1, "1st"],
    [2, "2nd"],
    [3, "3rd"],
    [4, "4th"],
    [11, "11th"],
    [12, "12th"],
    [13, "13th"],
    [21, "21st"],
    [102, "102nd"],
  ])("%i → %s", (n, expected) => {
    expect(ordinal(n)).toBe(expected)
  })
})
