import { describe, expect, test } from "vitest"

import { DEFAULT_COURSE_SETTINGS } from "../../../features/dojo/content/settings"

import {
  runCourseSimulation,
  syntheticCourse,
  type CourseSimConfig,
} from "./simulateCourse"

const config: CourseSimConfig = {
  course: syntheticCourse(3, 3),
  settings: DEFAULT_COURSE_SETTINGS,
  students: 20,
  days: 45,
  itemsPerDay: 15,
  seed: 1,
}

describe("course simulation", () => {
  test("synthetic course: a prerequisite chain through every topic", () => {
    const { kps, items, lessons } = syntheticCourse(3, 3)
    expect(kps).toHaveLength(9)
    expect(kps[0].prerequisiteIds).toEqual([])
    expect(kps[3].prerequisiteIds).toContain("kp-0-2")
    expect(items.get("kp-1-1")).toHaveLength(25)
    expect(lessons).toHaveLength(3)
  })

  test("is deterministic for a seed", () => {
    expect(runCourseSimulation(config)).toEqual(runCourseSimulation(config))
  })

  test("students make progress and none is stranded by Continue", () => {
    const report = runCourseSimulation(config)
    expect(report.finishedShare).toBeGreaterThan(0)
    expect(report.itemsPerPass).toBeGreaterThan(DEFAULT_COURSE_SETTINGS.passMinAttempts)
    // engine.md §4: a started KP left alone still comes back (no orphans).
    expect(report.orphanedShare).toBe(0)
  })

  test("measures retention the Anki way: recall at review time", () => {
    const report = runCourseSimulation(config)
    expect(report.recallAtReview).toBeGreaterThan(0.8)
    expect(report.recallAtReview).toBeLessThanOrEqual(1)
    expect(report.masteryKept).toBeGreaterThan(0.8)
    expect(report.reviewAccuracy).toBeGreaterThan(0)
    expect(report.predictedRecall).toBeGreaterThan(0)
    for (const c of report.calibration) {
      expect(c.reviews).toBeGreaterThanOrEqual(50)
      expect(c.atBar).toBeGreaterThanOrEqual(0)
      expect(c.atBar).toBeLessThanOrEqual(1)
    }
  })
})
