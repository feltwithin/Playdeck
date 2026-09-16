import { describe, expect, test } from "vitest"

import {
  applyShieldThenDeflect,
  baseDamageForTier,
  buildBattleEffectLines,
  computeBattleDamage,
  computeBattleMvp,
  computeHpDeltas,
  distributeDeflectBounce,
  isValidBattleTarget,
  pickBattleFallbackTarget,
  tierForAccuracy,
} from "@/features/slides/battle-damage"

describe("tierForAccuracy", () => {
  test("100% is critical, >=70% solid, 50-69% glancing, <50% miss", () => {
    expect(tierForAccuracy(4, 4)).toBe("critical")
    expect(tierForAccuracy(7, 10)).toBe("solid")
    expect(tierForAccuracy(9, 10)).toBe("solid")
    expect(tierForAccuracy(6, 10)).toBe("glancing")
    expect(tierForAccuracy(5, 10)).toBe("glancing")
    expect(tierForAccuracy(4, 10)).toBe("miss")
    expect(tierForAccuracy(0, 3)).toBe("miss")
  })

  test("empty team (total 0) is a miss", () => {
    expect(tierForAccuracy(0, 0)).toBe("miss")
  })
})

describe("computeBattleDamage tiers", () => {
  test("100% crit path: 3 with critical_hit else 2 (double stays 2)", () => {
    expect(
      computeBattleDamage({ attackingCorrect: 4, attackingTotal: 4 }).damage,
    ).toBe(2)
    expect(
      computeBattleDamage({
        attackingCorrect: 4,
        attackingTotal: 4,
        powerups: { criticalHit: true },
      }),
    ).toMatchObject({ damage: 3, tier: "critical" })
    expect(
      computeBattleDamage({
        attackingCorrect: 4,
        attackingTotal: 4,
        powerups: { doubleDamage: true },
      }).damage,
    ).toBe(2)
  })

  test(">=70%: 1, or 2 with double_damage; critical_hit ignored below 100%", () => {
    expect(
      computeBattleDamage({ attackingCorrect: 7, attackingTotal: 10 }),
    ).toMatchObject({ damage: 1, tier: "solid" })
    expect(
      computeBattleDamage({
        attackingCorrect: 7,
        attackingTotal: 10,
        powerups: { doubleDamage: true },
      }).damage,
    ).toBe(2)
    expect(
      computeBattleDamage({
        attackingCorrect: 7,
        attackingTotal: 10,
        powerups: { criticalHit: true },
      }).damage,
    ).toBe(1)
  })

  test("50-69% glancing: 1 with no crit/double bonus (documented)", () => {
    expect(
      computeBattleDamage({ attackingCorrect: 6, attackingTotal: 10 }),
    ).toMatchObject({ damage: 1, tier: "glancing" })
    expect(
      computeBattleDamage({
        attackingCorrect: 6,
        attackingTotal: 10,
        powerups: { doubleDamage: true, criticalHit: true },
      }).damage,
    ).toBe(1)
  })

  test("<50%: miss 0, no bonuses rescue it", () => {
    expect(
      computeBattleDamage({ attackingCorrect: 4, attackingTotal: 10 }),
    ).toMatchObject({ damage: 0, tier: "miss" })
    expect(
      computeBattleDamage({
        attackingCorrect: 1,
        attackingTotal: 3,
        powerups: { doubleDamage: true, criticalHit: true },
      }).damage,
    ).toBe(0)
  })
})

describe("shield / deflect interactions", () => {
  test("shield blocks 1 per shield, min 0", () => {
    expect(
      computeBattleDamage({
        attackingCorrect: 2,
        attackingTotal: 2,
        powerups: { shieldCount: 1 },
      }),
    ).toMatchObject({ damage: 1, blockedByShield: 1, bounced: 0 })
    expect(
      computeBattleDamage({
        attackingCorrect: 7,
        attackingTotal: 10,
        powerups: { shieldCount: 5 },
      }),
    ).toMatchObject({ damage: 0, blockedByShield: 1 })
  })

  test("deflect bounces remainder; shield applies first then deflect (single path)", () => {
    // Base 2, 1 shield -> remainder 1 bounced, target takes 0.
    expect(
      computeBattleDamage({
        attackingCorrect: 3,
        attackingTotal: 3,
        powerups: { shieldCount: 1, deflect: true },
      }),
    ).toMatchObject({ damage: 0, blockedByShield: 1, bounced: 1 })
    // Fully shielded -> nothing left to bounce.
    expect(
      computeBattleDamage({
        attackingCorrect: 7,
        attackingTotal: 10,
        powerups: { shieldCount: 3, deflect: true },
      }),
    ).toMatchObject({ damage: 0, bounced: 0, blockedByShield: 1 })
    // Deflect alone bounces the full base.
    expect(
      computeBattleDamage({
        attackingCorrect: 2,
        attackingTotal: 2,
        powerups: { deflect: true },
      }),
    ).toMatchObject({ damage: 0, bounced: 2 })
  })

  test("applyShieldThenDeflect is the single stacking path", () => {
    expect(applyShieldThenDeflect({ raw: 3, shieldCount: 1, hasDeflect: true })).toEqual({
      toTarget: 0,
      bounced: 2,
      blocked: 1,
    })
    expect(applyShieldThenDeflect({ raw: 0, shieldCount: 1, hasDeflect: true })).toEqual({
      toTarget: 0,
      bounced: 0,
      blocked: 0,
    })
  })

  test("deflect bounce splits pro-rata across attackers", () => {
    const out = distributeDeflectBounce({
      attackers: [
        { teamId: "a", base: 2 },
        { teamId: "b", base: 1 },
      ],
      bouncedTotal: 3,
      rawTotal: 3,
    })
    expect(out.get("a")).toBe(2)
    expect(out.get("b")).toBe(1)
  })

  test("deflect rounding never over-deals: raw 2, bounced 1, two attackers totals 1", () => {
    const out = distributeDeflectBounce({
      attackers: [
        { teamId: "a", base: 1 },
        { teamId: "b", base: 1 },
      ],
      bouncedTotal: 1,
      rawTotal: 2,
    })
    const total = [...out.values()].reduce((s, v) => s + v, 0)
    expect(total).toBe(1)
    expect(out.size).toBe(1)
  })

  test("deflect shares sum exactly to bouncedTotal (largest-remainder)", () => {
    const out = distributeDeflectBounce({
      attackers: [
        { teamId: "a", base: 1 },
        { teamId: "b", base: 1 },
        { teamId: "c", base: 1 },
      ],
      bouncedTotal: 2,
      rawTotal: 3,
    })
    const total = [...out.values()].reduce((s, v) => s + v, 0)
    expect(total).toBe(2)
  })
})

describe("baseDamageForTier documents glancing lockout", () => {
  test("glancing ignores bonuses", () => {
    expect(baseDamageForTier("glancing", { doubleDamage: true, criticalHit: true })).toBe(1)
    expect(baseDamageForTier("miss", { doubleDamage: true })).toBe(0)
  })
})

describe("pickBattleFallbackTarget (B1)", () => {
  test("never self, deterministic for same seed, null when alone", () => {
    const a = pickBattleFallbackTarget({ teamId: "t1", candidateTeamIds: ["t1", "t2", "t3"], seed: "q1" })
    const b = pickBattleFallbackTarget({ teamId: "t1", candidateTeamIds: ["t3", "t2", "t1"], seed: "q1" })
    expect(a).toBe(b)
    expect(a).not.toBe("t1")
    expect(["t2", "t3"]).toContain(a)
    expect(
      pickBattleFallbackTarget({ teamId: "solo", candidateTeamIds: ["solo"], seed: "q1" }),
    ).toBeNull()
    expect(pickBattleFallbackTarget({ teamId: "t1", candidateTeamIds: [], seed: "q1" })).toBeNull()
  })

  test("isValidBattleTarget rejects missing/self/downed", () => {
    const alive = new Set(["t1", "t2"])
    expect(isValidBattleTarget({ targetTeamId: "t2", teamId: "t1", aliveTeamIds: alive })).toBe(true)
    expect(isValidBattleTarget({ targetTeamId: undefined, teamId: "t1", aliveTeamIds: alive })).toBe(false)
    expect(isValidBattleTarget({ targetTeamId: "t1", teamId: "t1", aliveTeamIds: alive })).toBe(false)
    expect(isValidBattleTarget({ targetTeamId: "t3", teamId: "t1", aliveTeamIds: alive })).toBe(false)
  })
})

describe("podium helpers (B4)", () => {
  test("MVP is the highest correct %, tie-break damage then teamId", () => {
    expect(
      computeBattleMvp([
        { attackerTeamId: "b", attackerName: "B", attackerCorrectPercentage: 70, damage: 2 },
        { attackerTeamId: "a", attackerName: "A", attackerCorrectPercentage: 100, damage: 2 },
      ]),
    ).toMatchObject({ teamId: "a", pct: 100 })
    expect(computeBattleMvp([])).toBeNull()
  })

  test("MVP is null on all-miss rounds (no 0% crown)", () => {
    expect(
      computeBattleMvp([
        { attackerTeamId: "a", attackerName: "A", attackerCorrectPercentage: 0, damage: 0 },
        { attackerTeamId: "b", attackerName: "B", attackerCorrectPercentage: 0, damage: 0 },
      ]),
    ).toBeNull()
    expect(
      computeBattleMvp([
        { attackerTeamId: "a", attackerName: "A", damage: 0 },
      ]),
    ).toBeNull()
  })

  test("HP deltas come from first entry per target", () => {
    expect(
      computeHpDeltas([{ targetTeamId: "t2", targetHpBefore: 10, targetHpAfter: 8 }]),
    ).toEqual({ t2: { before: 10, after: 8, delta: -2 } })
  })
})

describe("buildBattleEffectLines (B3)", () => {
  test("shield / deflect / 1-4 lines, deduped per team", () => {
    const lines = buildBattleEffectLines({
      entries: [
        { attackerTeamId: "a", attackerName: "A", targetTeamId: "t", targetName: "T", shieldBlocked: 1 },
        { attackerTeamId: "a", attackerName: "A", targetTeamId: "t", targetName: "T", deflectedDamage: 2 },
      ],
      selections: [{ teamId: "a", powerupType: "1/4", pickerUid: "u1", status: "confirmed" }],
      teamNameById: { a: "A", t: "T" },
    })
    expect(lines).toContain("Shield blocked 1 on T")
    expect(lines).toContain("Deflect bounced 2 back to A")
    expect(lines).toContain("1/4 hid a wrong option for A")
  })

  test("unconfirmed 1/4 picks stay hidden", () => {
    const lines = buildBattleEffectLines({
      entries: [],
      selections: [
        { teamId: "a", powerupType: "1/4", pickerUid: "u1", status: "pending" },
        { teamId: "b", powerupType: "1/4", pickerUid: "u2" },
        { teamId: "c", powerupType: "1/4", pickerUid: "u3", status: "confirmed" },
      ],
      teamNameById: { a: "A", b: "B", c: "C" },
    })
    expect(lines).not.toContain("1/4 hid a wrong option for A")
    expect(lines).not.toContain("1/4 hid a wrong option for B")
    expect(lines).toContain("1/4 hid a wrong option for C")
  })
})
