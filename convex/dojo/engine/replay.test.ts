// @vitest-environment edge-runtime
import { describe, expect, test } from "vitest"

import { DEFAULT_COURSE_SETTINGS } from "../../../features/dojo/content/settings"

import { GRID_SIZE } from "./grid"
import { mulberry32, pickOne, shuffle } from "./random"
import { applyEvent, replayKp, type ReplayEvent } from "./replay"
import { syntheticBank } from "./simulate"
import type { KpSnapshot } from "./step"
import type { OverrideKind, ResponseType } from "./types"
import { initialModel } from "./update"

const settings = DEFAULT_COURSE_SETTINGS
const kp = { entryB: -1, passB: 0 }
const bank = syntheticBank()
const items = new Map(bank.map((i) => [i.id, i]))
const START = Date.UTC(2026, 9, 1)
const SEEDS = 200

/** What a DB write + read does to a snapshot (drops `undefined`). */
const roundTrip = (s: KpSnapshot): KpSnapshot => JSON.parse(JSON.stringify(s))

/**
 * A plausible random log, built the way the app would: review attempts only
 * once a card exists, some equal timestamps, lessons and overrides mixed in.
 * Also returns the snapshot the incremental writers would have stored.
 */
function randomLog(seed: number) {
  const rng = mulberry32(seed)
  const events: ReplayEvent[] = []
  let stored: KpSnapshot = roundTrip({ model: initialModel() })
  let t = START
  const n = 5 + Math.floor(rng() * 60)
  for (let seq = 0; seq < n; seq++) {
    t += rng() < 0.1 ? 0 : Math.floor(rng() * 3 * 24 * 60 * 60 * 1000)
    const roll = rng()
    let event: ReplayEvent
    if (roll < 0.8) {
      const responseType = pickOne<ResponseType>(rng, [
        "answer",
        "answer",
        "answer",
        "dont_know",
        "skip",
      ])
      event = {
        kind: "attempt",
        seq,
        atMs: t,
        itemId: pickOne(rng, bank).id,
        mode: stored.card && rng() < 0.6 ? "review" : "practice",
        responseType,
        ...(responseType === "answer" ? { correct: rng() < 0.6 } : {}),
      }
    } else if (roll < 0.93) {
      event = { kind: "lesson_completed", seq, atMs: t }
    } else {
      const override = pickOne<OverrideKind>(rng, [
        "mark_passed",
        "reset",
        "dismiss_lesson",
      ])
      event = { kind: "override", seq, atMs: t, override }
    }
    events.push(event)
    stored = roundTrip(applyEvent(stored, event, kp, items, settings))

    const post = stored.model.posterior
    expect(post).toHaveLength(GRID_SIZE)
    expect(Math.abs(post.reduce((s, p) => s + p, 0) - 1)).toBeLessThan(1e-9)
  }
  return { events, stored, rng }
}

describe("replay (data-model.md §5, invariant 5)", () => {
  test(`incremental updates equal a full replay (${SEEDS} seeds)`, () => {
    for (let seed = 1; seed <= SEEDS; seed++) {
      const { events, stored, rng } = randomLog(seed)
      // The DB returns rows in index order, but replay mustn't rely on it.
      const replayed = replayKp(shuffle(rng, events), kp, items, settings)
      expect(roundTrip(replayed), `seed ${seed}`).toEqual(stored)
    }
  })

  test("voided attempts replay as if they never happened", () => {
    for (let seed = 1; seed <= 50; seed++) {
      const { events, rng } = randomLog(seed)
      const voided = events.map((e) =>
        e.kind === "attempt" && rng() < 0.3 ? { ...e, voided: true } : e
      )
      const kept = voided.filter((e) => !(e.kind === "attempt" && e.voided))
      expect(replayKp(voided, kp, items, settings), `seed ${seed}`).toEqual(
        replayKp(kept, kp, items, settings)
      )
    }
  })

  test("an empty log is the prior", () => {
    expect(replayKp([], kp, items, settings)).toEqual({ model: initialModel() })
  })

  test("an unknown item is an error, not a silent skip", () => {
    const e: ReplayEvent = {
      kind: "attempt",
      seq: 0,
      atMs: START,
      itemId: "missing",
      mode: "practice",
      responseType: "skip",
    }
    expect(() => replayKp([e], kp, items, settings)).toThrow(/missing/)
  })
})
