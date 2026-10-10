import {
  stepAttempt,
  stepLessonCompleted,
  stepOverride,
  type KpSnapshot,
  type StepSettings,
} from "./step"
import { initialModel } from "./update"
import type { AttemptInput, EngineItem, EngineKp, OverrideKind } from "./types"

/** One row of a `(uid, kpId)` log. `seq` breaks ties at equal `atMs`. */
export type ReplayEvent =
  | ({
      kind: "attempt"
      seq: number
      itemId: string
      voided?: boolean
    } & AttemptInput)
  | { kind: "lesson_completed"; seq: number; atMs: number }
  | { kind: "override"; seq: number; atMs: number; override: OverrideKind }

export function compareEvents(a: ReplayEvent, b: ReplayEvent): number {
  return a.atMs - b.atMs || a.seq - b.seq
}

/** Applies one event. Exported so incremental writers use the same path. */
export function applyEvent(
  snapshot: KpSnapshot,
  event: ReplayEvent,
  kp: Pick<EngineKp, "entryB" | "passB">,
  items: ReadonlyMap<string, Pick<EngineItem, "b" | "format">>,
  settings: StepSettings
): KpSnapshot {
  switch (event.kind) {
    case "attempt": {
      if (event.voided) return snapshot
      const item = items.get(event.itemId)
      if (!item) throw new Error(`Unknown item ${event.itemId} in replay.`)
      const { model, card } = stepAttempt(snapshot, event, kp, item, settings)
      return { model, card }
    }
    case "lesson_completed":
      return stepLessonCompleted(snapshot, event.atMs, settings)
    case "override":
      return stepOverride(snapshot, event.override, event.atMs, settings)
  }
}

/**
 * engine.md §10: the KP model and card as a fold over the log, merged by
 * time. Triggers only recompute status here; replay never creates offers or
 * flags.
 */
export function replayKp(
  events: readonly ReplayEvent[],
  kp: Pick<EngineKp, "entryB" | "passB">,
  items: ReadonlyMap<string, Pick<EngineItem, "b" | "format">>,
  settings: StepSettings
): KpSnapshot {
  return [...events]
    .sort(compareEvents)
    .reduce<KpSnapshot>(
      (snapshot, event) => applyEvent(snapshot, event, kp, items, settings),
      { model: initialModel() }
    )
}
