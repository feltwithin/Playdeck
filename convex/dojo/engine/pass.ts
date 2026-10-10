import type { CourseSettings } from "../../../features/dojo/content/settings"

import { pAtLeast } from "./grid"
import type { EngineKp, KpModel } from "./types"

/** P(θ ≥ passB): the progress ring and the pass test. */
export function pPass(model: KpModel, kp: Pick<EngineKp, "passB">): number {
  return pAtLeast(model.posterior, kp.passB)
}

/** engine.md §3. `latestCorrect` is the KP's latest graded attempt. */
export function isPassed(
  model: KpModel,
  kp: Pick<EngineKp, "passB">,
  latestCorrect: boolean,
  settings: Pick<CourseSettings, "passMinAttempts" | "passProbability">
): boolean {
  return (
    latestCorrect &&
    model.nAttempts >= settings.passMinAttempts &&
    pPass(model, kp) >= settings.passProbability
  )
}
