/// <reference types="vite/client" />
// @vitest-environment edge-runtime
import { convexTest } from "convex-test"
import { State } from "ts-fsrs"
import { describe, expect, test } from "vitest"

import { internal } from "../_generated/api"
import schema from "../schema"

const modules = import.meta.glob("/convex/**/*.ts")

const NOW = Date.UTC(2026, 9, 10, 9, 0, 0)
const HOUR_MS = 60 * 60 * 1000
const DAY_MS = 24 * HOUR_MS

describe("S3: ts-fsrs in a Convex mutation", () => {
  test("creates, reviews Good, then lapses on Again", async () => {
    const t = convexTest(schema, modules)
    const r = await t.mutation(internal.dojo.spikes.fsrsSpike, { nowMs: NOW })

    // First pass: Learning, with a short-term step due within the hour.
    expect(r.created.reps).toBe(1)
    expect(r.created.state).toBe(State.Learning)
    expect(r.created.lastReviewMs).toBe(NOW)
    expect(r.created.dueMs - NOW).toBeGreaterThan(0)
    expect(r.created.dueMs - NOW).toBeLessThan(HOUR_MS)

    // Good on the short-term review graduates the card to days.
    expect(r.good.reps).toBe(2)
    expect(r.good.state).toBe(State.Review)
    expect(r.good.dueMs - r.good.lastReviewMs!).toBeGreaterThanOrEqual(DAY_MS)

    // Again lapses into Relearning with a short-term step.
    expect(r.again.lapses).toBe(1)
    expect(r.again.state).toBe(State.Relearning)
    expect(r.again.stability).toBeLessThan(r.good.stability)
    expect(r.again.dueMs - r.again.lastReviewMs!).toBeLessThan(HOUR_MS)

    expect(r.retrievabilityIn10Days).toBeGreaterThan(0)
    expect(r.retrievabilityIn10Days).toBeLessThan(1)
  })

  test("is deterministic with fuzz on (needed for replay)", async () => {
    const t = convexTest(schema, modules)
    const a = await t.mutation(internal.dojo.spikes.fsrsSpike, { nowMs: NOW })
    const b = await t.mutation(internal.dojo.spikes.fsrsSpike, { nowMs: NOW })
    expect(b).toEqual(a)
  })

  test("higher requested retention schedules sooner", async () => {
    const t = convexTest(schema, modules)
    const base = await t.mutation(internal.dojo.spikes.fsrsSpike, {
      nowMs: NOW,
    })
    const strict = await t.mutation(internal.dojo.spikes.fsrsSpike, {
      nowMs: NOW,
      requestRetention: 0.97,
    })
    expect(strict.good.dueMs).toBeLessThan(base.good.dueMs)
  })
})
