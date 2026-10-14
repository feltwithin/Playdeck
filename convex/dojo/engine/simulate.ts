/**
 * Simulation harness core (engine.md §13). Pure, so the CLI
 * (`scripts/dojo-simulate.ts`) and Studio's tuning page (M7) share it.
 */

import {
  difficultyToB,
  type CourseSettings,
} from "../../../features/dojo/content/settings"

import { guessFloor, pCorrect } from "./irt"
import { mulberry32, normal } from "./random"
import { pickItem } from "./select"
import { stepAttempt, stepLessonCompleted, type KpSnapshot } from "./step"
import { initialModel } from "./update"
import type { EngineItem, EngineKp, ResponseType } from "./types"

/** `honest` presses Don't know when P(correct | θ*) < 0.25; `stubborn` never. */
export type Policy = "honest" | "stubborn"

export type SimConfig = {
  items: readonly EngineItem[]
  kp: Pick<EngineKp, "entryB" | "passB">
  settings: CourseSettings
  policy: Policy
  studentsPerBand: number
  /** Graded attempts before a student gives up. */
  maxAttempts: number
  seed: number
}

export type StudentOutcome = {
  thetaStar: number
  /** Graded attempts up to and including the first trigger. */
  attemptsToTrigger?: number
  attemptsToPass?: number
  /** θ* when the pass happened (after any lesson effect). */
  thetaAtPass?: number
}

export const SIM_TARGETS = {
  lowMedianAttemptsToTrigger: 5,
  nearShareTriggered: 0.1,
  highMedianAttemptsToPass: 7,
  falsePassShare: 0.05,
} as const

export type SimMetrics = { [K in keyof typeof SIM_TARGETS]: number }

export type SimReport = {
  policy: Policy
  metrics: SimMetrics
  /** Every metric is "lower is better", so met = metric ≤ target. */
  met: { [K in keyof typeof SIM_TARGETS]: boolean }
}

const MINUTE_MS = 60_000
const START_MS = Date.UTC(2026, 0, 1)

export function simulateStudent(
  thetaStar: number,
  config: SimConfig,
  rng: () => number,
  studentKey: string
): StudentOutcome {
  const { items, kp, settings, policy } = config
  let snapshot: KpSnapshot = { model: initialModel() }
  let theta = thetaStar
  let lessonDone = false
  const attempts: { itemId: string; atMs: number }[] = []
  const outcome: StudentOutcome = { thetaStar }

  for (
    let graded = 1, t = START_MS;
    graded <= config.maxAttempts;
    t += MINUTE_MS
  ) {
    const pick = pickItem({
      items,
      model: snapshot.model,
      mode: "practice",
      settings,
      attempts,
      exposedKeys: new Set(),
      nowMs: t,
      seed: `${config.seed}:${studentKey}:${t}`,
      kp,
    })
    if (!pick) break
    const { item } = pick
    const p = pCorrect(theta, item.b, guessFloor(item.format))
    const responseType: ResponseType =
      policy === "honest" && p < 0.25 ? "dont_know" : "answer"
    const correct = responseType === "answer" ? rng() < p : undefined
    const step = stepAttempt(
      snapshot,
      { atMs: t, mode: "practice", responseType, correct },
      kp,
      item,
      settings
    )
    snapshot = { model: step.model, card: step.card }
    attempts.push({ itemId: item.id, atMs: t })

    if (step.passedNow) {
      outcome.attemptsToPass = graded
      outcome.thetaAtPass = theta
      break
    }
    if (step.trigger) {
      outcome.attemptsToTrigger ??= graded
      // Only the first lesson helps; later triggers take the "didn't help" path.
      if (!lessonDone) {
        lessonDone = true
        theta += 0.3 + 0.9 * rng()
        t += MINUTE_MS
        snapshot = stepLessonCompleted(snapshot, t, settings)
      }
    }
    graded++
  }
  return outcome
}

function median(values: number[]): number {
  if (values.length === 0) return NaN
  const sorted = [...values].sort((a, b) => a - b)
  const mid = Math.floor(sorted.length / 2)
  return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2
}

function uniform(rng: () => number, lo: number, hi: number): number {
  return lo + (hi - lo) * rng()
}

export function runSimulation(config: SimConfig): SimReport {
  const { kp, studentsPerBand: n } = config
  const rng = mulberry32(config.seed)
  const run = (band: string, draw: () => number) =>
    Array.from({ length: n }, (_, i) =>
      simulateStudent(draw(), config, rng, `${band}${i}`)
    )

  const low = run("low", () => uniform(rng, kp.entryB - 2, kp.entryB - 0.5))
  const near = run("near", () => uniform(rng, kp.passB - 0.3, kp.passB))
  const high = run("high", () => uniform(rng, kp.passB + 0.5, kp.passB + 2))
  // False passes are judged over a typical class: θ* from the engine's prior.
  const population = run("pop", () => normal(rng, 0, 1.5))

  const passes = [...low, ...near, ...high, ...population].filter(
    (o) => o.attemptsToPass !== undefined
  )
  const metrics: SimMetrics = {
    lowMedianAttemptsToTrigger: median(
      low.map((o) => o.attemptsToTrigger ?? Infinity)
    ),
    nearShareTriggered:
      near.filter((o) => o.attemptsToTrigger !== undefined).length / n,
    highMedianAttemptsToPass: median(
      high.map((o) => o.attemptsToPass ?? Infinity)
    ),
    falsePassShare:
      passes.length === 0
        ? 0
        : passes.filter((o) => o.thetaAtPass! < kp.passB - 0.5).length /
          passes.length,
  }
  const met = Object.fromEntries(
    Object.entries(SIM_TARGETS).map(([k, target]) => [
      k,
      metrics[k as keyof SimMetrics] <= target,
    ])
  ) as SimReport["met"]
  return { policy: config.policy, metrics, met }
}

/** engine.md §13 synthetic bank: 5 items per difficulty, 2 of each 5 MCQ. */
export function syntheticBank(kpId = "kp"): EngineItem[] {
  return Array.from({ length: 25 }, (_, i) => {
    const difficulty = Math.floor(i / 5) + 1
    return {
      id: `item-${i}`,
      key: `item-${i}`,
      kpId,
      b: difficultyToB(difficulty),
      format: i % 5 < 2 ? "mcq" : "input",
    }
  })
}
