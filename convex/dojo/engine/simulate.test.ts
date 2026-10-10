import { describe, expect, test } from "vitest"

import { DEFAULT_COURSE_SETTINGS } from "../../../features/dojo/content/settings"

import { runSimulation, syntheticBank, type SimConfig } from "./simulate"

const config: SimConfig = {
  items: syntheticBank(),
  kp: { entryB: -1, passB: 0 },
  settings: DEFAULT_COURSE_SETTINGS,
  policy: "honest",
  studentsPerBand: 60,
  maxAttempts: 40,
  seed: 1,
}

describe("simulation harness", () => {
  test("synthetic bank: 25 items, 5 per difficulty, 2 of each 5 MCQ", () => {
    const bank = syntheticBank()
    expect(bank).toHaveLength(25)
    expect(bank.filter((i) => i.b === 0)).toHaveLength(5)
    expect(bank.filter((i) => i.format === "mcq")).toHaveLength(10)
  })

  test("is deterministic for a seed", () => {
    expect(runSimulation(config)).toEqual(runSimulation(config))
  })

  test("reports finite metrics in range for both policies", () => {
    for (const policy of ["honest", "stubborn"] as const) {
      const { metrics } = runSimulation({ ...config, policy })
      expect(metrics.highMedianAttemptsToPass).toBeGreaterThanOrEqual(
        DEFAULT_COURSE_SETTINGS.passMinAttempts
      )
      expect(metrics.nearShareTriggered).toBeGreaterThanOrEqual(0)
      expect(metrics.nearShareTriggered).toBeLessThanOrEqual(1)
      expect(metrics.falsePassShare).toBeLessThanOrEqual(1)
    }
  })

  test("honest low-ability students trigger on their first Don't know", () => {
    expect(runSimulation(config).metrics.lowMedianAttemptsToTrigger).toBe(1)
  })
})
