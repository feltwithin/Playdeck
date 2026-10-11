import { describe, expect, test } from "vitest"

import {
  attemptXp,
  clampCustomGoal,
  dailyGoalXp,
  lessonXp,
  MAX_CUSTOM_GOAL_XP,
  MAX_GOAL_XP,
  MIN_CUSTOM_GOAL_XP,
  MIN_GOAL_XP,
  shiftDay,
  trustedDay,
} from "./xp"

describe("attemptXp", () => {
  test("a correct answer earns 1", () => {
    expect(attemptXp({ responseType: "answer", correct: true })).toBe(1)
  })

  test("wrong answers, skips and don't-knows earn nothing", () => {
    expect(attemptXp({ responseType: "answer", correct: false })).toBe(0)
    expect(attemptXp({ responseType: "skip", correct: undefined })).toBe(0)
    expect(attemptXp({ responseType: "dont_know", correct: false })).toBe(0)
  })
})

test("clampCustomGoal rounds into range", () => {
  expect(clampCustomGoal(1)).toBe(MIN_CUSTOM_GOAL_XP)
  expect(clampCustomGoal(22.4)).toBe(22)
  expect(clampCustomGoal(500)).toBe(MAX_CUSTOM_GOAL_XP)
})

test("lessonXp is the lesson's minutes, at least 1", () => {
  expect(lessonXp(6.4)).toBe(6)
  expect(lessonXp(0)).toBe(1)
})

describe("dailyGoalXp", () => {
  test("never below the floor, rounded to 5, capped", () => {
    expect(dailyGoalXp({ dueTopics: 0, examMinutesPerDay: 0 })).toBe(MIN_GOAL_XP)
    expect(dailyGoalXp({ dueTopics: 6, examMinutesPerDay: 0 })).toBe(15)
    expect(dailyGoalXp({ dueTopics: 1, examMinutesPerDay: 22 })).toBe(25)
    expect(dailyGoalXp({ dueTopics: 100, examMinutesPerDay: 0 })).toBe(MAX_GOAL_XP)
  })
})

describe("days", () => {
  test("shiftDay crosses months", () => {
    expect(shiftDay("2026-10-01", -1)).toBe("2026-09-30")
  })

  test("trustedDay accepts a neighbouring local day, else falls back to UTC", () => {
    const now = Date.UTC(2026, 9, 12, 23, 30)
    expect(trustedDay("2026-10-13", now)).toBe("2026-10-13")
    expect(trustedDay("2026-10-11", now)).toBe("2026-10-11")
    expect(trustedDay("2026-10-20", now)).toBe("2026-10-12")
    expect(trustedDay("nope", now)).toBe("2026-10-12")
    expect(trustedDay(undefined, now)).toBe("2026-10-12")
  })
})

