import { useMemo } from "react"

import type {
  PlayerDoc,
  PollVoteDoc,
  PowerupSelectionDoc,
  PowerupType,
  QuestionLiveStatus,
  QuestionStateDoc,
  QuestionSubmissionDoc,
  TeamDoc,
  TeamPrepDoc,
} from "@/features/firestore/types"

// ---------------------------------------------------------------------------
// Polls
// ---------------------------------------------------------------------------

export function isPollClosed(
  closedKeys: string[] | undefined | null,
  pollKey: string,
): boolean {
  if (!closedKeys) return false
  return closedKeys.includes(pollKey)
}

export function aggregatePollCounts(
  votes: Pick<PollVoteDoc, "pollKey" | "optionIndex">[] | undefined | null,
  pollKey: string,
  optionCount: number,
): number[] {
  const counts = Array.from({ length: optionCount }, () => 0)
  if (!votes) return counts
  for (const v of votes) {
    if (v.pollKey !== pollKey) continue
    if (v.optionIndex >= 0 && v.optionIndex < optionCount) counts[v.optionIndex]++
  }
  return counts
}

export function myPollVote(
  votes: Pick<PollVoteDoc, "uid" | "pollKey" | "optionIndex">[] | undefined | null,
  uid: string,
  pollKey: string,
): number | null {
  if (!votes) return null
  for (const v of votes) {
    if (v.uid === uid && v.pollKey === pollKey) return v.optionIndex
  }
  return null
}

export function validatePollVote(args: {
  optionIndex: number
  optionCount: number
}): { ok: true } | { ok: false; error: string } {
  if (
    !Number.isInteger(args.optionIndex) ||
    args.optionIndex < 0 ||
    args.optionIndex >= args.optionCount
  ) {
    return { ok: false, error: "Invalid option." }
  }
  return { ok: true }
}

// ---------------------------------------------------------------------------
// Questions
// ---------------------------------------------------------------------------

export function questionStatus(
  states: Pick<QuestionStateDoc, "questionKey" | "status">[] | undefined | null,
  questionKey: string,
): QuestionLiveStatus {
  if (!states) return "idle"
  for (const s of states) {
    if (s.questionKey === questionKey) return s.status
  }
  return "idle"
}

export function hasAnotherOpenQuestion(
  states: Pick<QuestionStateDoc, "questionKey" | "status">[] | undefined | null,
  questionKey?: string,
): boolean {
  if (!states) return false
  for (const s of states) {
    if (s.status !== "open") continue
    if (questionKey && s.questionKey === questionKey) continue
    return true
  }
  return false
}

export const DEFAULT_QUESTION_DURATION_SEC = 27
export const MIN_QUESTION_DURATION_SEC = 5
export const MAX_QUESTION_DURATION_SEC = 120

export function validateQuestionDuration(
  durationSec: unknown,
): { ok: true; durationSec: number } | { ok: false; error: string } {
  if (
    typeof durationSec !== "number" ||
    !Number.isInteger(durationSec) ||
    Number.isNaN(durationSec) ||
    durationSec < MIN_QUESTION_DURATION_SEC ||
    durationSec > MAX_QUESTION_DURATION_SEC
  ) {
    return {
      ok: false,
      error: `Duration must be ${MIN_QUESTION_DURATION_SEC}-${MAX_QUESTION_DURATION_SEC}s.`,
    }
  }
  return { ok: true, durationSec }
}

export function getQuestionSecondsLeft(
  deadlineMs: number | null | undefined,
  nowMs: number,
): number | null {
  if (typeof deadlineMs !== "number" || Number.isNaN(deadlineMs)) return null
  return Math.max(0, Math.ceil((deadlineMs - nowMs) / 1000))
}

export function isQuestionExpired(
  status: QuestionLiveStatus,
  deadlineMs: number | null | undefined,
  nowMs: number,
): boolean {
  if (status !== "open") return false
  if (typeof deadlineMs !== "number" || Number.isNaN(deadlineMs)) return false
  return nowMs >= deadlineMs
}

export function findQuestionState(
  states: Pick<
    QuestionStateDoc,
    "questionKey" | "status" | "deadlineMs" | "durationSec"
  >[] | undefined | null,
  questionKey: string,
): Pick<
  QuestionStateDoc,
  "questionKey" | "status" | "deadlineMs" | "durationSec"
> | null {
  if (!states) return null
  for (const s of states) {
    if (s.questionKey === questionKey) return s
  }
  return null
}

export function myQuestionAnswer(
  subs:
    | Pick<QuestionSubmissionDoc, "uid" | "questionKey" | "optionIndex">[]
    | undefined
    | null,
  uid: string,
  questionKey: string,
): number | null {
  if (!subs) return null
  for (const s of subs) {
    if (s.uid === uid && s.questionKey === questionKey) return s.optionIndex
  }
  return null
}

export function countQuestionAnswers(
  subs: Pick<QuestionSubmissionDoc, "uid" | "questionKey">[] | undefined | null,
  questionKey: string,
): number {
  if (!subs) return 0
  const users = new Set<string>()
  for (const s of subs) {
    if (s.questionKey === questionKey) users.add(s.uid)
  }
  return users.size
}

export function aggregateQuestionCounts(
  subs:
    | Pick<QuestionSubmissionDoc, "questionKey" | "optionIndex">[]
    | undefined
    | null,
  questionKey: string,
  optionCount: number,
): number[] {
  const counts = Array.from({ length: optionCount }, () => 0)
  if (!subs) return counts
  for (const s of subs) {
    if (s.questionKey !== questionKey) continue
    if (s.optionIndex >= 0 && s.optionIndex < optionCount)
      counts[s.optionIndex]++
  }
  return counts
}

// ---------------------------------------------------------------------------
// Memoized tally hooks (Phase 3: avoid O(votes) recompute on every render)
// ---------------------------------------------------------------------------

/** Memoized poll tally; stable ref while votes/key/count are unchanged. */
export function usePollTally(
  votes: Pick<PollVoteDoc, "pollKey" | "optionIndex">[] | undefined | null,
  pollKey: string,
  optionCount: number,
): number[] {
  return useMemo(
    () => aggregatePollCounts(votes, pollKey, optionCount),
    [votes, pollKey, optionCount],
  )
}

/** Memoized question tally for revealed results. */
export function useQuestionTally(
  subs:
    | Pick<QuestionSubmissionDoc, "questionKey" | "optionIndex">[]
    | undefined
    | null,
  questionKey: string,
  optionCount: number,
): number[] {
  return useMemo(
    () => aggregateQuestionCounts(subs, questionKey, optionCount),
    [subs, questionKey, optionCount],
  )
}

/** Memoized lookup of the current user's vote for a poll. */
export function useMyPollVote(
  votes: Pick<PollVoteDoc, "uid" | "pollKey" | "optionIndex">[] | undefined | null,
  uid: string,
  pollKey: string,
): number | null {
  return useMemo(() => myPollVote(votes, uid, pollKey), [votes, uid, pollKey])
}

// ---------------------------------------------------------------------------
// Teams / battle prep (replaces battle-state-targets.ts)
// ---------------------------------------------------------------------------

export function getBattleTargetsMap(
  prep: Pick<TeamPrepDoc, "teamId" | "targetTeamId">[] | undefined | null,
): Record<string, string> {
  const out: Record<string, string> = {}
  if (!prep) return out
  for (const row of prep) {
    if (row.targetTeamId) out[row.teamId] = row.targetTeamId
  }
  return out
}

export function getBattleLockedMap(
  prep: Pick<TeamPrepDoc, "teamId" | "locked">[] | undefined | null,
): Record<string, boolean> {
  const out: Record<string, boolean> = {}
  if (!prep) return out
  for (const row of prep) {
    if (row.locked !== undefined) out[row.teamId] = row.locked
  }
  return out
}

export function findPlayerTeamId(
  players: Pick<PlayerDoc, "uid" | "teamId">[] | undefined | null,
  uid: string,
): string | null {
  if (!players) return null
  for (const p of players) {
    if (p.uid === uid) return p.teamId ?? null
  }
  return null
}

export const STACKABLE_POWERUP_TYPES: ReadonlySet<PowerupType> = new Set([
  "healing_potion",
  "step_up",
])

/**
 * Canonical shop prices, mirrored from the slide catalog
 * (`features/slides/powerup-meta.ts`). Fulfillment charges these — never
 * the member-supplied `cost` on a purchase request — so a tampered request
 * can neither underpay nor surprise-overpay.
 */
export const POWERUP_COSTS: Readonly<Record<PowerupType, number>> = {
  "1/4": 20,
  healing_potion: 20,
  shield: 30,
  medkit: 40,
  double_damage: 40,
  step_up: 30,
  deflect: 50,
  critical_hit: 60,
}

export function powerupCost(powerupType: PowerupType): number {
  return POWERUP_COSTS[powerupType] ?? Number.POSITIVE_INFINITY
}

export function isPowerupTypeTakenByTeammate(
  selections: Pick<
    PowerupSelectionDoc,
    "teamId" | "powerupType" | "pickerUid"
  >[],
  powerupType: PowerupType,
  teamId: string,
  excludePickerUid: string,
): boolean {
  if (STACKABLE_POWERUP_TYPES.has(powerupType)) return false
  for (const s of selections) {
    if (s.teamId !== teamId) continue
    if (s.pickerUid === excludePickerUid) continue
    if (s.powerupType === powerupType) return true
  }
  return false
}

export function teamJoinLimit(
  activePlayerCount: number,
  numTeams: number,
): number {
  if (numTeams <= 0) return activePlayerCount
  return Math.ceil(activePlayerCount / numTeams)
}

export const MIN_TEAM_COUNT = 2
export const MAX_TEAM_COUNT = 6

export function clampTeamCount(numTeams: number, maxTeams = MAX_TEAM_COUNT): number {
  return Math.min(Math.max(MIN_TEAM_COUNT, numTeams), maxTeams)
}

export function desiredTeamIds(count: number): string[] {
  const clamped = clampTeamCount(count)
  return Array.from({ length: clamped }, (_, i) => `team_${i + 1}`)
}

/**
 * Task C late-joiner: smallest team by live member count, deterministic.
 * Tie-breaks by teamId sort so presenter + audience + server agree. Pure —
 * safe for vitest. Returns null when there are no teams.
 */
export function pickSmallestTeamId(
  teams: Pick<TeamDoc, "teamId">[] | undefined | null,
  players: Pick<PlayerDoc, "uid" | "teamId">[] | undefined | null,
): string | null {
  if (!teams || teams.length === 0) return null
  const counts = new Map<string, number>()
  for (const t of teams) counts.set(t.teamId, 0)
  if (players) {
    for (const p of players) {
      if (p.teamId && counts.has(p.teamId)) {
        counts.set(p.teamId, (counts.get(p.teamId) ?? 0) + 1)
      }
    }
  }
  const sorted = [...teams].map((t) => t.teamId).sort()
  let best: string | null = null
  let bestCount = Number.POSITIVE_INFINITY
  for (const teamId of sorted) {
    const c = counts.get(teamId) ?? 0
    if (c < bestCount) {
      bestCount = c
      best = teamId
    }
  }
  return best
}

/** Task C: missed rounds for a late joiner = published round summaries. */
export function missedRoundsCount(
  roundSummaries: unknown[] | undefined | null,
): number {
  return roundSummaries?.length ?? 0
}

export function removedTeamIds(existingIds: string[], count: number): string[] {
  const desired = new Set(desiredTeamIds(count))
  return existingIds.filter((id) => !desired.has(id))
}

export function findOrphanedPlayerUids(
  players: Pick<PlayerDoc, "uid" | "teamId">[],
  count: number,
): string[] {
  const desired = new Set(desiredTeamIds(count))
  const out: string[] = []
  for (const p of players) {
    if (p.teamId && !desired.has(p.teamId)) out.push(p.uid)
  }
  return out
}

export function clampSlideIndex(index: number, slideCount: number): number {
  if (slideCount < 1) return 0
  return Math.min(Math.max(0, index), slideCount - 1)
}

// ---------------------------------------------------------------------------
// Team points leaderboard (Task A2: sum(member playPoints), HP tiebreak)
// ---------------------------------------------------------------------------

/** Canonical starting/current HP fallback for teams missing an hp value. */
export const DEFAULT_TEAM_HP = 10

export type TeamPointsRow = {
  team: Pick<TeamDoc, "teamId" | "name" | "color" | "hp" | "status"> & Partial<TeamDoc>
  points: number
  hp: number
  memberCount: number
}

/**
 * Sort teams by live member PlayPoints (desc), HP (desc) as tiebreak,
 * then teamId for stability. Pure — safe for vitest.
 */
export function computeTeamPointsLeaderboard(
  teams: (Pick<TeamDoc, "teamId" | "name" | "color" | "hp" | "status"> & Partial<TeamDoc>)[] | undefined | null,
  players: Pick<PlayerDoc, "uid" | "teamId" | "playPoints">[] | undefined | null,
): TeamPointsRow[] {
  if (!teams || teams.length === 0) return []
  const pointsByTeam = new Map<string, number>()
  const membersByTeam = new Map<string, number>()
  if (players) {
    for (const p of players) {
      if (!p.teamId) continue
      pointsByTeam.set(
        p.teamId,
        (pointsByTeam.get(p.teamId) ?? 0) + (p.playPoints ?? 0),
      )
      membersByTeam.set(p.teamId, (membersByTeam.get(p.teamId) ?? 0) + 1)
    }
  }
  const rows: TeamPointsRow[] = teams.map((team) => ({
    team,
    points: pointsByTeam.get(team.teamId) ?? 0,
    hp: team.hp ?? DEFAULT_TEAM_HP,
    memberCount: membersByTeam.get(team.teamId) ?? 0,
  }))
  rows.sort((a, b) => {
    if (b.points !== a.points) return b.points - a.points
    if (b.hp !== a.hp) return b.hp - a.hp
    return a.team.teamId.localeCompare(b.team.teamId)
  })
  return rows
}

/** Memoized team-points leaderboard; stable ref while inputs are unchanged. */
export function useTeamPointsLeaderboard(
  teams: (Pick<TeamDoc, "teamId" | "name" | "color" | "hp" | "status"> & Partial<TeamDoc>)[] | undefined | null,
  players: Pick<PlayerDoc, "uid" | "teamId" | "playPoints">[] | undefined | null,
): TeamPointsRow[] {
  return useMemo(
    () => computeTeamPointsLeaderboard(teams, players),
    [teams, players],
  )
}

// ---------------------------------------------------------------------------
// Audience reveal summary (Task A3: correct % + your pick %, from
// questionResults aggregates only — never raw submissions)
// ---------------------------------------------------------------------------

/** Pure helper for the audience reveal summary (correct % + your pick %). */
export function computeRevealSummary(args: {
  counts: number[]
  answeredCount: number
  correctOptionIndex: number | null | undefined
  myAnswer: number | null
}): { correctPct: number; correctCount: number; myPct: number | null } {
  const total = args.answeredCount
  const correctCount =
    args.correctOptionIndex != null
      ? (args.counts[args.correctOptionIndex] ?? 0)
      : 0
  const correctPct = total > 0 ? (correctCount / total) * 100 : 0
  const myPct =
    args.myAnswer != null && total > 0
      ? ((args.counts[args.myAnswer] ?? 0) / total) * 100
      : null
  return { correctPct, correctCount, myPct }
}

// ---------------------------------------------------------------------------
// Task D presenter pacing: deadline extension + per-team participation
// ---------------------------------------------------------------------------

/** Default +10s bump for extendQuestionDeadline. */
export const QUESTION_EXTEND_DEFAULT_SEC = 10

/**
 * Pure deadline-extension math: bump deadlineMs by extraSec, clamped so the
 * total open time never exceeds MAX_QUESTION_DURATION_SEC from openedAtMs
 * (same bounds as validateQuestionDuration). Returns clamped:true when the
 * cap trimmed the request, and an error when already at the max or when the
 * stored timestamps are missing/invalid. Pure — safe for vitest.
 */
export function computeExtendedDeadline(args: {
  openedAtMs: number | null | undefined
  deadlineMs: number | null | undefined
  extraSec?: number
}):
  | { ok: true; deadlineMs: number; clamped: boolean }
  | { ok: false; error: string } {
  const extraSec = args.extraSec ?? QUESTION_EXTEND_DEFAULT_SEC
  if (!Number.isInteger(extraSec) || extraSec <= 0 || extraSec > MAX_QUESTION_DURATION_SEC) {
    return { ok: false, error: `Extension must be 1-${MAX_QUESTION_DURATION_SEC}s.` }
  }
  const { openedAtMs, deadlineMs } = args
  if (
    typeof openedAtMs !== "number" ||
    Number.isNaN(openedAtMs) ||
    typeof deadlineMs !== "number" ||
    Number.isNaN(deadlineMs)
  ) {
    return { ok: false, error: "This question has no deadline yet." }
  }
  const maxDeadlineMs = openedAtMs + MAX_QUESTION_DURATION_SEC * 1000
  const desired = deadlineMs + extraSec * 1000
  const next = Math.min(desired, maxDeadlineMs)
  if (next <= deadlineMs) {
    return { ok: false, error: "This question is already at the maximum duration." }
  }
  return { ok: true, deadlineMs: next, clamped: next < desired }
}

export type TeamAnswerProgressRow = {
  teamId: string
  teamName: string
  answered: number
  total: number
  missed: { uid: string; name: string }[]
}

const UNASSIGNED_TEAM_ID = "__unassigned"

/**
 * Task D dashboard counts: per-team answered/total for one question, derived
 * from the live players roster grouped by team plus the submissions for the
 * key (no new collection). missed lists the unsubmitted members by name for
 * the collapsible missed-vote list. Players without a team (or on an unknown
 * team id) group under a trailing "No team" row. Pure — safe for vitest.
 */
export function computeTeamAnswerProgress(args: {
  teams: Pick<TeamDoc, "teamId" | "name">[] | undefined | null
  players: Pick<PlayerDoc, "uid" | "name" | "teamId">[] | undefined | null
  submissions:
    | Pick<QuestionSubmissionDoc, "uid" | "questionKey">[]
    | undefined
    | null
  questionKey: string
}): TeamAnswerProgressRow[] {
  const { teams, players, submissions, questionKey } = args
  if (!questionKey) return []
  const answeredUids = new Set<string>()
  if (submissions) {
    for (const s of submissions) {
      if (s.questionKey === questionKey && s.uid) answeredUids.add(s.uid)
    }
  }
  const teamNameById = new Map<string, string>()
  if (teams) {
    for (const t of teams) {
      if (t.teamId && !teamNameById.has(t.teamId)) {
        teamNameById.set(t.teamId, t.name || t.teamId)
      }
    }
  }
  const membersByTeam = new Map<string, Pick<PlayerDoc, "uid" | "name" | "teamId">[]>()
  const knownTeam = (teamId: string | undefined): teamId is string =>
    typeof teamId === "string" && teamId.length > 0 && teamNameById.has(teamId)
  if (players) {
    for (const p of players) {
      if (!p.uid) continue
      const key = knownTeam(p.teamId) ? p.teamId : UNASSIGNED_TEAM_ID
      const list = membersByTeam.get(key)
      if (list) list.push(p)
      else membersByTeam.set(key, [p])
    }
  }
  const byName = (
    a: Pick<PlayerDoc, "uid" | "name">,
    b: Pick<PlayerDoc, "uid" | "name">,
  ): number => (a.name || a.uid).localeCompare(b.name || b.uid) || a.uid.localeCompare(b.uid)
  const rows: TeamAnswerProgressRow[] = []
  for (const teamId of [...teamNameById.keys()].sort()) {
    const members = (membersByTeam.get(teamId) ?? []).slice().sort(byName)
    const missed = members
      .filter((m) => !answeredUids.has(m.uid))
      .map((m) => ({ uid: m.uid, name: m.name || "Player" }))
    rows.push({
      teamId,
      teamName: teamNameById.get(teamId) ?? teamId,
      answered: members.length - missed.length,
      total: members.length,
      missed,
    })
  }
  const unassigned = (membersByTeam.get(UNASSIGNED_TEAM_ID) ?? []).slice().sort(byName)
  if (unassigned.length > 0) {
    rows.push({
      teamId: UNASSIGNED_TEAM_ID,
      teamName: "No team",
      answered: unassigned.filter((m) => answeredUids.has(m.uid)).length,
      total: unassigned.length,
      missed: unassigned
        .filter((m) => !answeredUids.has(m.uid))
        .map((m) => ({ uid: m.uid, name: m.name || "Player" })),
    })
  }
  return rows
}

/** Flattened missed-vote list (unsubmitted names) across all progress rows. */
export function missedVotersForQuestion(
  rows: TeamAnswerProgressRow[] | undefined | null,
): { uid: string; name: string; teamName: string }[] {
  if (!rows) return []
  const out: { uid: string; name: string; teamName: string }[] = []
  for (const row of rows) {
    for (const m of row.missed) out.push({ ...m, teamName: row.teamName })
  }
  return out
}
