/**
 * Battle Royale damage + pacing helpers (Task B2/B1/B3/B4 core).
 *
 * All functions here are pure (no Firestore, no Math.random, no Date) so
 * they are safe to unit-test and safe to call inside Firestore transactions
 * (which may retry — non-deterministic input would diverge across retries).
 *
 * Tier model (B2 — replaces the old ">85% cliff"):
 * - 100% correct ......... "critical" path: base 2, or 3 with critical_hit.
 *   (double_damage also yields 2 here — it cannot stack past the crit base.)
 * - 70–99% ............... "solid": base 1, or 2 with double_damage.
 *   (critical_hit does NOT apply below 100%.)
 * - 50–69% ............... "glancing": base 1 with NO crit/double bonus.
 *   Documented choice: glancing still chips for 1 so mid-table rounds keep
 *   pacing/drama instead of stalling on near-misses.
 * - <50% (or no members) . "miss": 0. No self-damage/counter-risk in v1.
 *
 * Mitigation stacking (B3): shield applies FIRST (each shield blocks 1, min
 * 0), then deflect bounces the REMAINDER back to the attacker(s) and the
 * defender takes 0. Single code path: {@link applyShieldThenDeflect}.
 *
 * Heals (medkit +2, step_up +1, healing_potion +1 to another team) are
 * applied by the caller after damage — see resolveBattleRound — because
 * they are team-level, not per-attack. They are covered by mutation tests.
 */

export type BattleDamageTier = "critical" | "solid" | "glancing" | "miss"

export type BattlePowerupFlags = {
  doubleDamage?: boolean
  criticalHit?: boolean
  /** Number of confirmed shields on the defending team. */
  shieldCount?: number
  /** Whether the defending team confirmed deflect. */
  deflect?: boolean
}

/** FNV-1a 32-bit hash — deterministic across retries (unlike Math.random). */
export function hashSeedString(input: string): number {
  let h = 2166136261
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

/**
 * Deterministic fallback target (B1): pick a random-looking alive opponent
 * without using Math.random, so the pick is identical across transaction
 * retries given the same inputs.
 *
 * - candidates are filtered to exclude `teamId` (never self) and sorted, so
 *   iteration order cannot leak in;
 * - index = hash(`${seed}:${teamId}`) % candidates.length.
 *
 * Returns null when no alive opponent exists (lone survivor — no target).
 */
export function pickBattleFallbackTarget(args: {
  teamId: string
  candidateTeamIds: readonly string[]
  seed: string
}): string | null {
  const { teamId, candidateTeamIds, seed } = args
  const sorted = [...new Set(candidateTeamIds)]
    .filter((id) => id !== teamId)
    .sort()
  if (sorted.length === 0) return null
  const idx = hashSeedString(`${seed}:${teamId}`) % sorted.length
  return sorted[idx] ?? null
}

/** Tier from team accuracy. total <= 0 (no members) is always a miss. */
export function tierForAccuracy(correct: number, total: number): BattleDamageTier {
  if (!Number.isFinite(correct) || !Number.isFinite(total)) return "miss"
  if (total <= 0 || correct < 0) return "miss"
  const ratio = correct / total
  if (ratio >= 1) return "critical"
  if (ratio >= 0.7) return "solid"
  if (ratio >= 0.5) return "glancing"
  return "miss"
}

/**
 * Shared validity rule for battle targets (B1): a target is valid when it is
 * set, is not self, and is currently alive. startQuestion (in-tx),
 * assignRandomBattleTargets (presenter button), and the arena missing-count
 * all use this one predicate so fallback behavior cannot drift.
 */
export function isValidBattleTarget(args: {
  targetTeamId: string | undefined
  teamId: string
  aliveTeamIds: ReadonlySet<string>
}): boolean {
  const { targetTeamId, teamId, aliveTeamIds } = args
  return (
    typeof targetTeamId === "string" &&
    targetTeamId !== teamId &&
    aliveTeamIds.has(targetTeamId)
  )
}

/** Base (pre-mitigation) damage for a tier + attacker power-ups. */
export function baseDamageForTier(
  tier: BattleDamageTier,
  flags?: Pick<BattlePowerupFlags, "doubleDamage" | "criticalHit">,
): number {
  switch (tier) {
    case "miss":
      return 0
    case "glancing":
      // Documented: glancing ignores crit/double bonuses.
      return 1
    case "solid":
      return flags?.doubleDamage ? 2 : 1
    case "critical":
      if (flags?.criticalHit) return 3
      return 2
  }
}

/**
 * Single code path for shield+deflect stacking (B3).
 * Shield applies first (each blocks 1, floor 0); deflect then bounces the
 * remainder back and the defender takes 0.
 */
export function applyShieldThenDeflect(args: {
  raw: number
  shieldCount?: number
  hasDeflect?: boolean
}): { toTarget: number; bounced: number; blocked: number } {
  const raw = Math.max(0, Math.floor(args.raw))
  const shields = Math.max(0, Math.floor(args.shieldCount ?? 0))
  const blocked = Math.min(shields, raw)
  const remainder = raw - blocked
  if (args.hasDeflect && remainder > 0) {
    return { toTarget: 0, bounced: remainder, blocked }
  }
  return { toTarget: remainder, bounced: 0, blocked }
}

/**
 * Pure single-attack damage (B2).
 *
 * HP clamping (max 0, downed at 0) is the caller's job so multi-attacker
 * aggregation stays in one place (resolveBattleRound).
 */
export function computeBattleDamage(args: {
  attackingCorrect: number
  attackingTotal: number
  powerups?: BattlePowerupFlags
}): { damage: number; tier: BattleDamageTier; blockedByShield: number; bounced: number } {
  const tier = tierForAccuracy(args.attackingCorrect, args.attackingTotal)
  const base = baseDamageForTier(tier, args.powerups)
  const { toTarget, bounced, blocked } = applyShieldThenDeflect({
    raw: base,
    shieldCount: args.powerups?.shieldCount ?? 0,
    hasDeflect: args.powerups?.deflect ?? false,
  })
  return { damage: toTarget, tier, blockedByShield: blocked, bounced }
}

/**
 * Pro-rata share of a deflected total across multiple attackers on the same
 * defender (mirrors the in-tx rule). Uses floor + largest-remainder so the
 * shares always sum to exactly bouncedTotal (never over-deals via per-row
 * rounding): each attacker gets floor(exact), then the leftover points go to
 * the largest fractional remainders (teamId tie-break for determinism).
 * Pure so the tx and any client preview share one formula.
 */
export function distributeDeflectBounce(args: {
  attackers: ReadonlyArray<{ teamId: string; base: number }>
  bouncedTotal: number
  rawTotal: number
}): Map<string, number> {
  const out = new Map<string, number>()
  const bounced = Math.max(0, Math.floor(args.bouncedTotal))
  const raw = args.rawTotal
  if (!(raw > 0) || bounced <= 0) return out
  // Aggregate duplicate teamIds so the sum invariant holds regardless.
  const baseByTeam = new Map<string, number>()
  for (const a of args.attackers) {
    if (!a.teamId || !(a.base > 0)) continue
    baseByTeam.set(a.teamId, (baseByTeam.get(a.teamId) ?? 0) + a.base)
  }
  if (baseByTeam.size === 0) return out
  const rows = [...baseByTeam.entries()].map(([teamId, base]) => {
    const exact = (base / raw) * bounced
    const floored = Math.floor(exact)
    return { teamId, floored, remainder: exact - floored }
  })
  const flooredSum = rows.reduce((s, r) => s + r.floored, 0)
  let leftover = Math.min(bounced, Math.max(0, bounced - flooredSum))
  rows.sort((a, b) => b.remainder - a.remainder || (a.teamId < b.teamId ? -1 : 1))
  const bonus = new Set<string>()
  for (const r of rows) {
    if (leftover <= 0) break
    bonus.add(r.teamId)
    leftover -= 1
  }
  for (const r of rows) {
    const share = r.floored + (bonus.has(r.teamId) ? 1 : 0)
    if (share > 0) out.set(r.teamId, share)
  }
  return out
}

export type BattleRoundEntryLike = {
  attackerTeamId: string
  attackerName?: string
  attackerCorrectPercentage?: number
  damage?: number
}

/**
 * MVP contributor (B4): most correct on the round.
 * Inputs are the round's summary entries (per-team attackerCorrectPercentage)
 * plus optionally the published questionResults aggregate for context —
 * never raw submissions, so audience clients stay within rules.
 * Tie-break: higher damage, then teamId for stability.
 * Returns null when there is no MVP — empty input or every team at 0%
 * (all-miss rounds must not crown the first team).
 */
export function computeBattleMvp(
  entries: readonly BattleRoundEntryLike[],
): { teamId: string; teamName: string; pct: number; damage: number } | null {
  let best: { teamId: string; teamName: string; pct: number; damage: number } | null = null
  for (const e of entries) {
    if (!e.attackerTeamId) continue
    const pct = typeof e.attackerCorrectPercentage === "number" ? e.attackerCorrectPercentage : 0
    const damage = typeof e.damage === "number" ? e.damage : 0
    const name = e.attackerName || e.attackerTeamId
    if (
      !best ||
      pct > best.pct ||
      (pct === best.pct && damage > best.damage) ||
      (pct === best.pct && damage === best.damage && e.attackerTeamId < best.teamId)
    ) {
      best = { teamId: e.attackerTeamId, teamName: name, pct, damage }
    }
  }
  if (!best || best.pct <= 0) return null
  return best
}

/** Per-target HP before→after→delta from a round's entries (first row wins). */
export function computeHpDeltas(
  entries: readonly {
    targetTeamId?: string
    targetHpBefore?: number
    targetHpAfter?: number
  }[],
): Record<string, { before: number; after: number; delta: number }> {
  const out: Record<string, { before: number; after: number; delta: number }> = {}
  for (const e of entries) {
    const id = e.targetTeamId
    if (!id || out[id]) continue
    const before = typeof e.targetHpBefore === "number" ? e.targetHpBefore : 0
    const after = typeof e.targetHpAfter === "number" ? e.targetHpAfter : 0
    out[id] = { before, after, delta: after - before }
  }
  return out
}

export type BattleEffectSelectionLike = {
  teamId: string
  powerupType: string
  pickerUid: string
  /** Only status==="confirmed" selections render effect lines (pending picks stay hidden). */
  status?: "pending" | "confirmed"
}

/**
 * Per-effect log lines (B3): shield blocked N, deflect bounced N, 1/4 hid a
 * wrong option. Damage entries carry shieldBlocked/bounced (additive-optional
 * summary fields); 1/4 comes from the round's confirmed selections (still
 * present during battle_log; no raw submissions involved).
 */
export function buildBattleEffectLines(args: {
  entries: readonly {
    attackerTeamId: string
    attackerName?: string
    targetTeamId?: string
    targetName?: string
    shieldBlocked?: number
    deflectedDamage?: number
  }[]
  selections?: readonly BattleEffectSelectionLike[]
  teamNameById?: Record<string, string>
}): string[] {
  const lines: string[] = []
  const seen = new Set<string>()
  for (const e of args.entries) {
    const targetLabel =
      e.targetName || (e.targetTeamId ? (args.teamNameById?.[e.targetTeamId] ?? e.targetTeamId) : "—")
    if ((e.shieldBlocked ?? 0) > 0 && e.targetTeamId) {
      const key = `shield:${e.targetTeamId}`
      if (!seen.has(key)) {
        seen.add(key)
        lines.push(`Shield blocked ${e.shieldBlocked} on ${targetLabel}`)
      }
    }
    if ((e.deflectedDamage ?? 0) > 0) {
      const attackerLabel =
        e.attackerName ||
        (args.teamNameById?.[e.attackerTeamId] ?? e.attackerTeamId)
      lines.push(`Deflect bounced ${e.deflectedDamage} back to ${attackerLabel}`)
    }
  }
  for (const s of args.selections ?? []) {
    if (s.powerupType !== "1/4") continue
    if (s.status !== "confirmed") continue
    const key = `quarter:${s.teamId}:${s.pickerUid}`
    if (seen.has(key)) continue
    seen.add(key)
    const teamLabel = args.teamNameById?.[s.teamId] ?? s.teamId
    lines.push(`1/4 hid a wrong option for ${teamLabel}`)
  }
  return lines
}
