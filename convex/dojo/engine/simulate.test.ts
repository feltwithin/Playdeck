import { describe, expect, test } from "vitest"

import { DEFAULT_COURSE_SETTINGS } from "../../../features/dojo/content/settings"

import { guessFloor, pCorrect } from "./irt"
import { mulberry32 } from "./random"
import { pickItem } from "./select"
import { runSimulation, syntheticBank, type SimConfig } from "./simulate"
import { stepAttempt, stepLessonCompleted, type KpSnapshot } from "./step"
import { initialModel } from "./update"
import { attemptXp, lessonXp, passXp } from "./xp"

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

/**
 * XP farming: lapse a passed KP on purpose (a Don't know in review), miss
 * twice more to fire its lesson, pass it again, repeat. It must earn less XP
 * per minute than learning new KPs, whether the farmer sits the lessons (for
 * their XP and easy items) or skips them. One item = 1 minute.
 */
describe("XP can't be farmed by going backwards", () => {
  const LESSON_MINUTES = 10
  const settings = DEFAULT_COURSE_SETTINGS
  const kp = config.kp
  const items = config.items
  type Policy = "honest" | "farm_sit" | "farm_skip"

  function run(policy: Policy, theta: number, seed: number) {
    const rng = mulberry32(seed)
    let t = Date.UTC(2026, 0, 1)
    let xp = 0
    let minutes = 0
    let attempts: { itemId: string; atMs: number }[] = []
    let snapshot: KpSnapshot = { model: initialModel() }
    let passedBefore = false
    let lessons = 0
    const answer = (mode: "practice" | "review", responseType: "answer" | "dont_know") => {
      // A miss on purpose takes seconds.
      const took = responseType === "dont_know" && policy !== "honest" ? 0.1 : 1
      t += took * 60_000
      minutes += took
      const item = pickItem({
        items, model: snapshot.model, mode, settings, attempts,
        exposedKeys: new Set(), nowMs: t, seed: `${seed}:${t}`, kp,
      })!.item
      const correct =
        responseType === "answer" ? rng() < pCorrect(theta, item.b, guessFloor(item.format)) : undefined
      const step = stepAttempt(snapshot, { atMs: t, mode, responseType, correct }, kp, item, settings)
      snapshot = { model: step.model, card: step.card }
      attempts.push({ itemId: item.id, atMs: t })
      xp += attemptXp({ responseType, correct }) + passXp(step.passedNow, passedBefore)
      if (step.trigger && (policy !== "farm_skip" || !passedBefore)) {
        // A farmer clicks through a lesson they've already seen.
        const took = policy !== "honest" && lessons > 0 ? 0.5 : LESSON_MINUTES
        t += took * 60_000
        minutes += took
        xp += lessonXp(LESSON_MINUTES, lessons++ > 0)
        snapshot = stepLessonCompleted(snapshot, t, settings)
      }
      return step
    }
    const practiseToPass = () => {
      for (let i = 0; i < 40; i++) if (answer("practice", "answer").passedNow) return
    }

    for (let cycle = 0; cycle < 20; cycle++) {
      if (policy === "honest" || cycle === 0) {
        // Honest: a new KP each time (fresh model, history and lesson).
        snapshot = { model: initialModel() }
        attempts = []
        passedBefore = false
        lessons = 0
        practiseToPass()
        passedBefore = snapshot.model.status === "passed"
        continue
      }
      answer("review", "dont_know")
      answer("practice", "dont_know")
      answer("practice", "dont_know")
      practiseToPass()
    }
    return xp / minutes
  }

  test("farming earns less XP per minute than honest work, at every ability", () => {
    for (const theta of [0.5, 1, 2, 3]) {
      for (const seed of [1, 2, 3, 4, 5]) {
        const honest = run("honest", theta, seed)
        for (const farm of ["farm_sit", "farm_skip"] as const) {
          const farmer = run(farm, theta, seed)
          expect(farmer, `${farm} θ=${theta} seed=${seed}`).toBeLessThan(honest)
        }
      }
    }
  })
})
