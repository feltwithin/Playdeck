import {
  addDoc,
  arrayUnion,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  increment,
  query,
  runTransaction,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
  type DocumentReference,
  type Firestore,
} from "firebase/firestore"

import { nowIso } from "@/features/firestore/deck-mutations"
import {
  liveSessionRef,
  playerDocRef,
  playersRef,
  pollVotesRef,
  powerupRequestDocRef,
  powerupRequestsRef,
  powerupSelectionDocRef,
  powerupSelectionsRef,
  questionResultDocRef,
  questionStateDocRef,
  questionStatesRef,
  questionSubmissionsRef,
  roundSummariesRef,
  teamDocRef,
  teamPowerupsRef,
  teamPrepDocRef,
  teamPrepRef,
  teamsRef,
} from "@/features/firestore/refs"
import {
  clampTeamCount,
  computeExtendedDeadline,
  DEFAULT_TEAM_HP,
  desiredTeamIds,
  hasAnotherOpenQuestion,
  isPowerupTypeTakenByTeammate,
  MAX_QUESTION_DURATION_SEC,
  powerupCost,
  QUESTION_EXTEND_DEFAULT_SEC,
  STACKABLE_POWERUP_TYPES,
  teamJoinLimit,
  validatePollVote,
  validateQuestionDuration,
} from "@/features/firestore/live-session-state"
import {
  applyShieldThenDeflect,
  baseDamageForTier,
  distributeDeflectBounce,
  isValidBattleTarget,
  pickBattleFallbackTarget,
  tierForAccuracy,
  type BattleDamageTier,
} from "@/features/slides/battle-damage"
import type {
  BattlePhase,
  LiveSessionDoc,
  PlayerDoc,
  PollVoteDoc,
  PowerupDoc,
  PowerupRequestDoc,
  PowerupRequestStatus,
  PowerupSelectionDoc,
  PowerupType,
  QuestionResultDoc,
  QuestionStateDoc,
  QuestionSubmissionDoc,
  TeamDoc,
  TeamPrepDoc,
} from "@/features/firestore/types"

// ---------------------------------------------------------------------------
// Mappers (Firestore data -> plain types)
// ---------------------------------------------------------------------------

export function mapLiveSessionDoc(
  id: string,
  data: Record<string, unknown>,
): LiveSessionDoc {
  return {
    id,
    deckTitle: typeof data.deckTitle === "string" ? data.deckTitle : "",
    markdown: typeof data.markdown === "string" ? data.markdown : "",
    activeSlideIndex:
      typeof data.activeSlideIndex === "number" ? data.activeSlideIndex : 0,
    status: data.status === "ended" ? "ended" : "live",
    isLobbyVisible: data.isLobbyVisible !== false,
    presenterUid:
      typeof data.presenterUid === "string" ? data.presenterUid : "",
    closedPollKeys: Array.isArray(data.closedPollKeys)
      ? (data.closedPollKeys as unknown[]).filter((x): x is string => typeof x === "string")
      : [],
    teamFormationState:
      data.teamFormationState === "setup" || data.teamFormationState === "open"
        ? data.teamFormationState
        : "idle",
    gamePhase:
      data.gamePhase === "store" ||
      data.gamePhase === "playing" ||
      data.gamePhase === "battle_royale"
        ? data.gamePhase
        : "lobby",
    battlePhase:
      typeof data.battlePhase === "string"
        ? (data.battlePhase as BattlePhase)
        : undefined,
    battleQuestionKey:
      typeof data.battleQuestionKey === "string" ? data.battleQuestionKey : undefined,
    joinCode: typeof data.joinCode === "string" ? data.joinCode : null,
    createdAt: typeof data.createdAt === "string" ? data.createdAt : nowIso(),
    updatedAt: typeof data.updatedAt === "string" ? data.updatedAt : nowIso(),
  }
}

export function mapPlayerDoc(id: string, data: Record<string, unknown>): PlayerDoc {
  return {
    id,
    uid: typeof data.uid === "string" ? data.uid : id,
    name: typeof data.name === "string" ? data.name : "Player",
    playPoints: typeof data.playPoints === "number" ? data.playPoints : 0,
    teamId: typeof data.teamId === "string" ? data.teamId : undefined,
  }
}

export function mapPollVoteDoc(id: string, data: Record<string, unknown>): PollVoteDoc {
  return {
    id,
    uid: typeof data.uid === "string" ? data.uid : "",
    pollKey: typeof data.pollKey === "string" ? data.pollKey : "",
    optionIndex: typeof data.optionIndex === "number" ? data.optionIndex : 0,
  }
}

export function mapQuestionStateDoc(id: string, data: Record<string, unknown>): QuestionStateDoc {
  const status = data.status
  const numOrNull = (v: unknown): number | null =>
    typeof v === "number" && Number.isFinite(v) ? v : null
  const optIdx = data.correctOptionIndex
  return {
    id,
    questionKey: typeof data.questionKey === "string" ? data.questionKey : id,
    status: status === "open" || status === "revealed" ? status : "idle",
    openedAtMs: numOrNull(data.openedAtMs),
    deadlineMs: numOrNull(data.deadlineMs),
    durationSec: numOrNull(data.durationSec),
    correctOptionIndex:
      typeof optIdx === "number" && Number.isInteger(optIdx) ? optIdx : null,
    awardsSettled: typeof data.awardsSettled === "boolean" ? data.awardsSettled : null,
  }
}

export function mapQuestionSubmissionDoc(id: string, data: Record<string, unknown>): QuestionSubmissionDoc {
  return {
    id,
    uid: typeof data.uid === "string" ? data.uid : "",
    questionKey: typeof data.questionKey === "string" ? data.questionKey : "",
    optionIndex: typeof data.optionIndex === "number" ? data.optionIndex : 0,
  }
}

export function mapTeamDoc(id: string, data: Record<string, unknown>): TeamDoc {
  return {
    id,
    teamId: typeof data.teamId === "string" ? data.teamId : id,
    name: typeof data.name === "string" ? data.name : id,
    color: typeof data.color === "string" ? data.color : "",
    leaderUid: typeof data.leaderUid === "string" ? data.leaderUid : undefined,
    hp: typeof data.hp === "number" ? data.hp : DEFAULT_TEAM_HP,
    status: data.status === "downed" ? "downed" : "active",
    bankedPlayPoints: typeof data.bankedPlayPoints === "number" ? data.bankedPlayPoints : 0,
  }
}

export function mapPowerupDoc(id: string, data: Record<string, unknown>): PowerupDoc {
  return {
    id,
    type: (typeof data.type === "string" ? data.type : "shield") as PowerupType,
    ownerUid: typeof data.ownerUid === "string" ? data.ownerUid : "",
    isUsed: data.isUsed === true,
  }
}

export function mapTeamPrepDoc(id: string, data: Record<string, unknown>): TeamPrepDoc {
  return {
    id,
    teamId: typeof data.teamId === "string" ? data.teamId : id,
    targetTeamId: typeof data.targetTeamId === "string" ? data.targetTeamId : undefined,
    locked: typeof data.locked === "boolean" ? data.locked : undefined,
  }
}

export function mapPowerupRequestDoc(id: string, data: Record<string, unknown>): PowerupRequestDoc {
  const status = data.status
  return {
    id,
    uid: typeof data.uid === "string" ? data.uid : "",
    teamId: typeof data.teamId === "string" ? data.teamId : "",
    powerupType: (typeof data.powerupType === "string" ? data.powerupType : "shield") as PowerupType,
    cost: typeof data.cost === "number" ? data.cost : 0,
    status: status === "fulfilled" || status === "rejected" ? (status as PowerupRequestStatus) : "pending",
  }
}

export function mapQuestionResultDoc(id: string, data: Record<string, unknown>): QuestionResultDoc {
  const rawCounts = Array.isArray(data.counts) ? data.counts : []
  const optIdx = data.correctOptionIndex
  return {
    id,
    questionKey: typeof data.questionKey === "string" ? data.questionKey : id,
    counts: rawCounts.map((c) => (typeof c === "number" && Number.isFinite(c) && c >= 0 ? Math.floor(c) : 0)),
    answeredCount:
      typeof data.answeredCount === "number" && Number.isFinite(data.answeredCount) && data.answeredCount >= 0
        ? Math.floor(data.answeredCount)
        : 0,
    correctOptionIndex:
      typeof optIdx === "number" && Number.isInteger(optIdx) ? optIdx : null,
  }
}

export function mapPowerupSelectionDoc(id: string, data: Record<string, unknown>): PowerupSelectionDoc {
  return {
    id,
    teamId: typeof data.teamId === "string" ? data.teamId : "",
    powerupType: (typeof data.powerupType === "string" ? data.powerupType : "shield") as PowerupType,
    pickerUid: typeof data.pickerUid === "string" ? data.pickerUid : "",
    status: data.status === "pending" ? "pending" : "confirmed",
    healingTargetTeamId:
      typeof data.healingTargetTeamId === "string" ? data.healingTargetTeamId : undefined,
  }
}

export function mapBattleRoundSummaryDoc(
  id: string,
  data: Record<string, unknown>,
): import("@/features/firestore/types").BattleRoundSummaryDoc {
  const rawEntries = Array.isArray(data.entries) ? data.entries : []
  return {
    id,
    questionKey: typeof data.questionKey === "string" ? data.questionKey : id,
    entries: rawEntries.map((e) => {
      const r = e as Record<string, unknown>
      const tierRaw = r.damageTier
      return {
        attackerTeamId: typeof r.attackerTeamId === "string" ? r.attackerTeamId : "",
        targetTeamId: typeof r.targetTeamId === "string" ? r.targetTeamId : "",
        attackerName: typeof r.attackerName === "string" ? r.attackerName : "",
        targetName: typeof r.targetName === "string" ? r.targetName : "",
        wasCorrect: r.wasCorrect === true,
        attackerCorrectPercentage:
          typeof r.attackerCorrectPercentage === "number" ? r.attackerCorrectPercentage : undefined,
        damage: typeof r.damage === "number" ? r.damage : 0,
        targetHpBefore: typeof r.targetHpBefore === "number" ? r.targetHpBefore : 0,
        targetHpAfter: typeof r.targetHpAfter === "number" ? r.targetHpAfter : 0,
        targetDowned: r.targetDowned === true,
        damageTier:
          tierRaw === "critical" || tierRaw === "solid" || tierRaw === "glancing" || tierRaw === "miss"
            ? tierRaw
            : undefined,
        shieldBlocked: typeof r.shieldBlocked === "number" ? r.shieldBlocked : undefined,
        deflectedDamage: typeof r.deflectedDamage === "number" ? r.deflectedDamage : undefined,
      }
    }),
  }
}

async function readSession(db: Firestore, sessionId: string) {
  const snap = await getDoc(liveSessionRef(db, sessionId))
  if (!snap.exists()) return null
  return mapLiveSessionDoc(snap.id, snap.data() as Record<string, unknown>)
}

async function requirePresenter(
  db: Firestore,
  sessionId: string,
  actorUid: string,
): Promise<{ ok: true; session: LiveSessionDoc } | { ok: false; error: string }> {
  const session = await readSession(db, sessionId)
  if (!session) return { ok: false, error: "Session not found." }
  if (session.presenterUid !== actorUid) {
    return { ok: false, error: "Only the presenter can do that." }
  }
  return { ok: true, session }
}

// ---------------------------------------------------------------------------
// Transaction helpers (Phase 1.2: no swallowed errors, no read-then-batch)
// ---------------------------------------------------------------------------

function txError(e: unknown, fallback: string): { ok: false; error: string } {
  if (e instanceof Error && e.message) {
    // Never surface raw Firestore ACL noise ("Missing or insufficient
    // permissions") to the audience; callers pass a contextual fallback.
    const code = (e as { code?: unknown }).code
    if (
      code === "permission-denied" ||
      /missing or insufficient permissions/i.test(e.message) ||
      /permission-denied/i.test(e.message)
    ) {
      return { ok: false, error: fallback }
    }
    return { ok: false, error: e.message }
  }
  return { ok: false, error: fallback }
}

function safeDocSegment(s: string): string {
  return s.replace(/\//g, "_")
}

// Deterministic doc IDs let concurrent writers contend on the SAME document,
// so Firestore's optimistic concurrency serializes them: the loser retries,
// re-reads, and takes the idempotent path. Random IDs would let duplicates
// slip through because transactions cannot run queries (doc reads only).
function pollVoteDocId(uid: string, pollKey: string): string {
  return `vote_${safeDocSegment(uid)}__${safeDocSegment(pollKey)}`
}

function submissionDocId(uid: string, questionKey: string): string {
  return `sub_${safeDocSegment(uid)}__${safeDocSegment(questionKey)}`
}

// Single-document compare-and-set guard for "exactly one open question".
// Stored on the session doc (presenter-writable, ignored by readers) so the
// check and the state change commit atomically inside one transaction.
function readOpenQuestionKey(data: Record<string, unknown> | undefined): string | null {
  const v = data?.["openQuestionKey"]
  return typeof v === "string" && v.length > 0 ? v : null
}

// Dedupe for confirmed power-up rows: non-stackable types apply once per
// team (first row wins); stackable types apply per row. Pure over the given
// snapshots so pre-tx ref discovery and the authoritative in-tx recompute
// share one rule.
function dedupePowerupRows(rows: PowerupSelectionDoc[]): PowerupSelectionDoc[] {
  const seenNonStackable = new Set<string>()
  const out: PowerupSelectionDoc[] = []
  for (const s of rows) {
    if (!STACKABLE_POWERUP_TYPES.has(s.powerupType)) {
      const key = `${s.teamId}:${s.powerupType}`
      if (seenNonStackable.has(key)) continue
      seenNonStackable.add(key)
    }
    out.push(s)
  }
  return out
}

// ---------------------------------------------------------------------------
// Session lifecycle
// ---------------------------------------------------------------------------

export async function startLiveSession(
  db: Firestore,
  presenterUid: string,
  deckTitle: string,
  markdown: string,
  slideCount: number,
  activeSlideIndex: number,
): Promise<{ ok: true; sessionId: string } | { ok: false; error: string }> {
  if (slideCount < 1 || !markdown.trim()) {
    return { ok: false, error: "No slides to broadcast." }
  }
  const idx = Math.min(Math.max(0, activeSlideIndex), slideCount - 1)
  const now = nowIso()
  const ref = await addDoc(
    (await import("firebase/firestore")).collection(db, "liveSessions"),
    {
      deckTitle,
      markdown,
      activeSlideIndex: idx,
      status: "live",
      isLobbyVisible: true,
      presenterUid,
      closedPollKeys: [],
      teamFormationState: "idle",
      gamePhase: "lobby",
      joinCode: null,
      createdAt: now,
      updatedAt: now,
    },
  )
  return { ok: true, sessionId: ref.id }
}

export async function updateLiveSlideIndex(
  db: Firestore,
  sessionId: string,
  index: number,
  slideCount: number,
): Promise<void> {
  if (slideCount < 1) return
  const idx = Math.min(Math.max(0, index), slideCount - 1)
  await updateDoc(liveSessionRef(db, sessionId), {
    activeSlideIndex: idx,
    updatedAt: nowIso(),
  })
}

export async function replaceImportedLiveSlideSource(
  db: Firestore,
  sessionId: string,
  markdown: string,
  fromSrc: string,
  toSrc: string,
): Promise<boolean> {
  const { replaceImportedSlideSource } = await import(
    "@/features/decks/parse-slide-import"
  )
  const next = replaceImportedSlideSource(markdown, fromSrc, toSrc)
  if (next === markdown) return false
  await updateDoc(liveSessionRef(db, sessionId), {
    markdown: next,
    updatedAt: nowIso(),
  })
  return true
}

export async function endLiveSession(db: Firestore, sessionId: string): Promise<void> {
  await updateDoc(liveSessionRef(db, sessionId), {
    status: "ended",
    updatedAt: nowIso(),
  })
}

export async function setLobbyVisible(
  db: Firestore,
  sessionId: string,
  actorUid: string,
  visible: boolean,
): Promise<void> {
  const r = await requirePresenter(db, sessionId, actorUid)
  if (!r.ok) return
  await updateDoc(liveSessionRef(db, sessionId), { isLobbyVisible: visible })
}

export async function setSessionJoinCode(
  db: Firestore,
  sessionId: string,
  code: string | null,
): Promise<void> {
  await updateDoc(liveSessionRef(db, sessionId), {
    joinCode: code,
    updatedAt: nowIso(),
  })
}

// ---------------------------------------------------------------------------
// Players
// ---------------------------------------------------------------------------

export async function joinLiveSession(
  db: Firestore,
  sessionId: string,
  uid: string,
  name: string,
): Promise<void> {
  const session = await readSession(db, sessionId)
  if (!session) return
  if (session.presenterUid === uid) return
  const ref = playerDocRef(db, sessionId, uid)
  const snap = await getDoc(ref)
  if (snap.exists()) {
    const existing = snap.data() as Record<string, unknown>
    const trimmed = name.trim()
    if (trimmed && existing.name !== trimmed) {
      await updateDoc(ref, { name: trimmed })
    }
    return
  }
  await setDoc(ref, { uid, name: name.trim() || "Player", playPoints: 0, joinedAt: serverTimestamp() })
}

export async function kickPlayer(
  db: Firestore,
  sessionId: string,
  actorUid: string,
  targetUid: string,
): Promise<void> {
  const r = await requirePresenter(db, sessionId, actorUid)
  if (!r.ok) return
  // Task C: kick stays safe during the store phase. Prune the removed
  // player's selection + owned powerups and clear any leader slot so the
  // roster, Balance, and store boards never render orphans.
  const [playerSnap, teamsSnap] = await Promise.all([
    getDoc(playerDocRef(db, sessionId, targetUid)),
    getDocs(teamsRef(db, sessionId)),
  ])
  const playerData = playerSnap.exists()
    ? (playerSnap.data() as Record<string, unknown>)
    : null
  const playerTeamId =
    playerData && typeof playerData.teamId === "string"
      ? (playerData.teamId as string)
      : null
  const teamIds = teamsSnap.docs.map((d) => d.id)
  const ownedPowerupRefs: DocumentReference[] = []
  try {
    const scopes = playerTeamId ? [playerTeamId] : teamIds
    const snaps = await Promise.all(
      scopes.map((teamId) =>
        getDocs(
          query(
            teamPowerupsRef(db, sessionId, teamId),
            where("ownerUid", "==", targetUid),
          ),
        ),
      ),
    )
    for (const snap of snaps) {
      for (const d of snap.docs) ownedPowerupRefs.push(d.ref)
    }
  } catch {
    // Best-effort prune: the player delete below still commits.
  }
  const batch = writeBatch(db)
  for (const d of teamsSnap.docs) {
    const data = d.data() as Record<string, unknown>
    if (data.leaderUid === targetUid) {
      batch.update(d.ref, { leaderUid: null })
    }
  }
  for (const ref of ownedPowerupRefs) batch.delete(ref)
  batch.delete(powerupSelectionDocRef(db, sessionId, targetUid))
  // Delete the player doc via batch (no-op when already absent).
  batch.delete(playerDocRef(db, sessionId, targetUid))
  try {
    await batch.commit()
  } catch {
    // Best-effort fallback: the legacy single delete still removes the roster
    // row when the wider prune batch cannot commit.
    try {
      await deleteDoc(playerDocRef(db, sessionId, targetUid))
    } catch {
      // best-effort kick
    }
  }
}

export async function awardPlayPoints(
  db: Firestore,
  sessionId: string,
  uid: string,
  points: number,
): Promise<void> {
  await updateDoc(playerDocRef(db, sessionId, uid), {
    playPoints: increment(points),
  })
}

// ---------------------------------------------------------------------------
// Polls
// ---------------------------------------------------------------------------

export async function closePoll(
  db: Firestore,
  sessionId: string,
  actorUid: string,
  pollKey: string,
): Promise<{ ok: true } | { ok: false; error: string }> {
  const session = await readSession(db, sessionId)
  if (!session) return { ok: false, error: "Session not found." }
  if (session.presenterUid !== actorUid) {
    return { ok: false, error: "Only the presenter can close a poll." }
  }
  if (session.closedPollKeys.includes(pollKey)) return { ok: true }
  await updateDoc(liveSessionRef(db, sessionId), {
    closedPollKeys: arrayUnion(pollKey),
  })
  return { ok: true }
}

export async function upsertPollVote(
  db: Firestore,
  sessionId: string,
  uid: string,
  args: { pollKey: string; optionIndex: number; optionCount: number },
): Promise<{ ok: true; warnings?: string[] } | { ok: false; error: string }> {
  const v = validatePollVote(args)
  if (!v.ok) return v
  // Deterministic ID: concurrent votes for the same uid+pollKey contend on
  // one document, so the loser retries and overwrites instead of duplicating.
  // pollVotes rules forbid updates, so a re-vote is tx.delete + tx.set on the
  // SAME document committed inside ONE transaction. Never split the replace
  // across a tx delete plus a top-level setDoc: a crash between them would
  // leave zero votes.
  const voteRef = doc(pollVotesRef(db, sessionId), pollVoteDocId(uid, args.pollKey))
  try {
    await runTransaction(db, async (tx) => {
      // All reads before any write: transactions reject reads after writes.
      const sessionSnap = await tx.get(liveSessionRef(db, sessionId))
      const voteSnap = await tx.get(voteRef)
      const playerRef = playerDocRef(db, sessionId, uid)
      const playerSnap = await tx.get(playerRef)
      if (!sessionSnap.exists()) throw new Error("Session not found.")
      const session = mapLiveSessionDoc(sessionSnap.id, (sessionSnap.data() as Record<string, unknown>) ?? {})
      if (session.presenterUid === uid) {
        throw new Error("Presenters cannot vote on their own polls.")
      }
      if (session.closedPollKeys.includes(args.pollKey)) {
        throw new Error("This poll is closed.")
      }
      const vote = {
        uid,
        pollKey: args.pollKey,
        optionIndex: args.optionIndex,
        createdAt: serverTimestamp(),
      }
      if (voteSnap.exists()) {
        // Re-vote: replace atomically, no extra award.
        tx.delete(voteRef)
        tx.set(voteRef, vote)
        return
      }
      tx.set(voteRef, vote)
      if (playerSnap.exists()) {
        const points = mapPlayerDoc(playerSnap.id, playerSnap.data() as Record<string, unknown>).playPoints
        tx.update(playerRef, { playPoints: points + 10 })
      }
    })
  } catch (e) {
    return txError(e, "Could not record your vote.")
  }
  // Hygiene for pre-transaction random-ID duplicates: the canonical vote is
  // already committed above, so extra rows can only be legacy leftovers.
  // Best-effort only — failures are returned as typed warnings, never thrown
  // and never silently swallowed. The vote itself counted either way.
  const warnings: string[] = []
  try {
    const dupes = await getDocs(
      query(
        pollVotesRef(db, sessionId),
        where("uid", "==", uid),
        where("pollKey", "==", args.pollKey),
      ),
    )
    for (const d of dupes.docs) {
      if (d.id === voteRef.id) continue
      try {
        await deleteDoc(d.ref)
      } catch (e: unknown) {
        warnings.push(
          `Could not remove duplicate vote ${d.id}: ${e instanceof Error ? e.message : String(e)}`,
        )
      }
    }
  } catch (e: unknown) {
    warnings.push(
      `Duplicate-vote cleanup skipped: ${e instanceof Error ? e.message : String(e)}`,
    )
  }
  return warnings.length > 0 ? { ok: true, warnings } : { ok: true }
}

// ---------------------------------------------------------------------------
// Questions (fast reveal + deferred settle)
//
// Launch/End must feel instant at 100+ clients: every question mutation is
// shaped so the state flip commits in ONE small transaction (2 reads), and
// the revealed snapshot fans out before the heavier award fan-out runs.
// Awards use parallel increment() writes — never per-player tx reads — and
// dedupe by uid. Idempotence rides on the awardsSettled compare-and-set, so
// repeats report zero new awards.
// ---------------------------------------------------------------------------

/** Read fresh submissions and pay +20 to each correct uid via increment(). */
async function awardCorrectSubmissions(
  db: Firestore,
  sessionId: string,
  questionKey: string,
  effectiveCorrect: number | null,
): Promise<{ awardedCount: number; warnings: string[] }> {
  if (effectiveCorrect == null) return { awardedCount: 0, warnings: [] }
  const subsSnap = await getDocs(
    query(questionSubmissionsRef(db, sessionId), where("questionKey", "==", questionKey)),
  )
  const correctUids = [
    ...new Set(
      subsSnap.docs
        .map((d) => mapQuestionSubmissionDoc(d.id, d.data() as Record<string, unknown>))
        .filter((s) => s.optionIndex === effectiveCorrect)
        .map((s) => s.uid),
    ),
  ].filter((uid) => typeof uid === "string" && uid.length > 0)
  if (correctUids.length === 0) return { awardedCount: 0, warnings: [] }
  // Parallel single-doc increments: no tx read fan-out, and a missing player
  // (kicked mid-question) fails individually without failing the batch.
  const results = await Promise.allSettled(
    correctUids.map((uid) =>
      updateDoc(playerDocRef(db, sessionId, uid), { playPoints: increment(20) }),
    ),
  )
  let awardedCount = 0
  const warnings: string[] = []
  results.forEach((r, i) => {
    if (r.status === "fulfilled") {
      awardedCount++
    } else {
      warnings.push(
        `Could not award ${correctUids[i]}: ${r.reason instanceof Error ? r.reason.message : String(r.reason)}`,
      )
    }
  })
  return { awardedCount, warnings }
}

/**
 * Publish room-readable reveal aggregates for a question. Answer docs are
 * locked to owner+presenter, so the presenter publishes counts on reveal;
 * the audience renders these instead of anyone's submission rows.
 * Best-effort: failures are warnings, never thrown.
 */
export async function publishQuestionResult(
  db: Firestore,
  sessionId: string,
  questionKey: string,
  correctOptionIndex: number | null,
): Promise<{ warnings: string[] }> {
  try {
    const subsSnap = await getDocs(
      query(questionSubmissionsRef(db, sessionId), where("questionKey", "==", questionKey)),
    )
    const subs = subsSnap.docs.map((d) =>
      mapQuestionSubmissionDoc(d.id, d.data() as Record<string, unknown>),
    )
    const maxIdx = subs.reduce((m, s) => Math.max(m, s.optionIndex), -1)
    const counts = Array.from({ length: Math.max(maxIdx + 1, 1) }, () => 0)
    const voters = new Set<string>()
    for (const s of subs) {
      if (s.optionIndex >= 0 && s.optionIndex < counts.length) {
        counts[s.optionIndex]! += 1
      }
      if (s.uid) voters.add(s.uid)
    }
    await setDoc(
      questionResultDocRef(db, sessionId, questionKey),
      {
        questionKey,
        counts,
        answeredCount: voters.size,
        correctOptionIndex,
        revealedAt: serverTimestamp(),
      },
      { merge: true },
    )
  } catch (e: unknown) {
    return {
      warnings: [
        `Could not publish results for ${questionKey}: ${e instanceof Error ? e.message : String(e)}`,
      ],
    }
  }
  return { warnings: [] }
}

export async function startQuestion(
  db: Firestore,
  sessionId: string,
  actorUid: string,
  questionKey: string,
  opts?: { durationSec?: number; correctOptionIndex?: number },
): Promise<{ ok: true } | { ok: false; error: string }> {
  let durationSec: number | null = null
  if (opts?.durationSec != null) {
    const durationCheck = validateQuestionDuration(opts.durationSec)
    if (!durationCheck.ok) return durationCheck
    durationSec = durationCheck.durationSec
  }
  const correctOptionIndex = opts?.correctOptionIndex
  if (
    correctOptionIndex != null &&
    (!Number.isInteger(correctOptionIndex) ||
      correctOptionIndex < 0 ||
      correctOptionIndex > 20)
  ) {
    return { ok: false, error: "Invalid correct option." }
  }
  // Fast-path: one small indexed query for OTHER open questions (also covers
  // sessions created before openQuestionKey existed). Presenter auth plus the
  // revealed/idempotent checks run authoritatively inside the tx below, so a
  // tap commits after 1 cheap query + 1 small tx instead of getDoc plus a
  // full-collection getDocs plus tx.
  // B1: teams + prep are discovered here too (doc reads only inside txs).
  // Non-battle starts pay two extra tiny queries (<=6 teams); battle starts
  // need them for in-tx fallback targets. Discovery is ref-only — authority
  // stays with the fresh in-tx reads below.
  let teamRefs: DocumentReference[] = []
  let prepRefs: DocumentReference[] = []
  try {
    const [openSnap, teamsSnap, prepSnap] = await Promise.all([
      getDocs(query(questionStatesRef(db, sessionId), where("status", "==", "open"))),
      getDocs(teamsRef(db, sessionId)),
      getDocs(teamPrepRef(db, sessionId)),
    ])
    const openStates = openSnap.docs.map((d) =>
      mapQuestionStateDoc(d.id, d.data() as Record<string, unknown>),
    )
    if (hasAnotherOpenQuestion(openStates, questionKey)) {
      return {
        ok: false,
        error: "Another question is already open. Stop it before starting a new one.",
      }
    }
    teamRefs = teamsSnap.docs.map((d) => d.ref)
    const teamIds = teamsSnap.docs.map((d) => d.id)
    const prepRefsById = new Map<string, DocumentReference>()
    for (const teamId of teamIds) {
      prepRefsById.set(teamId, teamPrepDocRef(db, sessionId, teamId))
    }
    for (const d of prepSnap.docs) {
      if (!prepRefsById.has(d.id)) prepRefsById.set(d.id, d.ref)
    }
    prepRefs = [...prepRefsById.values()]
  } catch (e) {
    return txError(e, "Could not start the question.")
  }
  const openedAtMs = Date.now()
  const deadlineMs = durationSec == null ? null : openedAtMs + durationSec * 1000
  try {
    await runTransaction(db, async (tx) => {
      const sessionSnap = await tx.get(liveSessionRef(db, sessionId))
      if (!sessionSnap.exists()) throw new Error("Session not found.")
      const sessionData = (sessionSnap.data() as Record<string, unknown>) ?? {}
      const session = mapLiveSessionDoc(sessionSnap.id, sessionData)
      if (session.presenterUid !== actorUid) {
        throw new Error("Only the presenter can do that.")
      }
      const openKey = readOpenQuestionKey(sessionData)
      if (openKey && openKey !== questionKey) {
        throw new Error("Another question is already open. Stop it before starting a new one.")
      }
      const stateRef = questionStateDocRef(db, sessionId, questionKey)
      // B1: battle fallback targets need fresh team/prep snapshots. All
      // reads precede writes (tx constraint); the fallback pick below is
      // deterministic (hash of questionKey + teamId over sorted alive ids —
      // never Math.random), so retries converge instead of diverging.
      // teamPrep doc ids equal team ids (deterministic, merge-writes), so no
      // auto-id duplicates can occur on retry.
      const [stateSnap, teamSnaps, prepSnaps] = await Promise.all([
        tx.get(stateRef),
        Promise.all(teamRefs.map((ref) => tx.get(ref))),
        Promise.all(prepRefs.map((ref) => tx.get(ref))),
      ])
      const status = stateSnap.exists()
        ? ((stateSnap.data() as Record<string, unknown>).status as string)
        : "idle"
      if (status === "revealed") {
        throw new Error("This question has already been revealed.")
      }
      if (status === "open" && openKey === questionKey) return
      tx.set(
        stateRef,
        {
          questionKey,
          status: "open",
          openedAtMs,
          deadlineMs,
          durationSec,
          correctOptionIndex: correctOptionIndex ?? null,
          awardsSettled: false,
          updatedAt: serverTimestamp(),
        },
        { merge: true },
      )
      if (session.gamePhase === "battle_royale") {
        const freshTeams = teamSnaps
          .filter((s) => s.exists())
          .map((s) => mapTeamDoc(s.id, s.data() as Record<string, unknown>))
        const freshPrep = new Map(
          prepSnaps
            .filter((s) => s.exists())
            .map((s) => {
              const row = mapTeamPrepDoc(s.id, s.data() as Record<string, unknown>)
              return [row.teamId, row] as const
            }),
        )
        const aliveIds = freshTeams
          .filter((t) => t.hp > 0)
          .map((t) => t.teamId)
          .sort()
        const aliveSet = new Set(aliveIds)
        for (const t of freshTeams) {
          if (t.hp <= 0) continue
          if (
            isValidBattleTarget({
              targetTeamId: freshPrep.get(t.teamId)?.targetTeamId,
              teamId: t.teamId,
              aliveTeamIds: aliveSet,
            })
          ) {
            continue
          }
          const fallback = pickBattleFallbackTarget({
            teamId: t.teamId,
            candidateTeamIds: aliveIds,
            seed: questionKey,
          })
          if (!fallback) continue
          tx.set(
            teamPrepDocRef(db, sessionId, t.teamId),
            { teamId: t.teamId, targetTeamId: fallback, updatedAt: serverTimestamp() },
            { merge: true },
          )
        }
        tx.update(liveSessionRef(db, sessionId), {
          openQuestionKey: questionKey,
          battlePhase: "question_active",
          battleQuestionKey: questionKey,
        })
      } else {
        tx.update(liveSessionRef(db, sessionId), { openQuestionKey: questionKey })
      }
    })
  } catch (e) {
    return txError(e, "Could not start the question.")
  }
  return { ok: true }
}

export async function stopQuestion(
  db: Firestore,
  sessionId: string,
  actorUid: string,
  questionKey: string,
  correctOptionIndex?: number,
): Promise<
  | { ok: true; awardedCount: number; warnings?: string[]; resolveError?: string }
  | { ok: false; error: string }
> {
  // Phase 1 (claim): one tiny transaction — presenter check, revealed flip,
  // awardsSettled claim, openQuestionKey clear. Two reads, two writes, so the
  // revealed snapshot fans out to every client before awards are computed.
  // Phase 2 (settle): fresh submission query + parallel increment() awards.
  // A correct answer that commits any time before the settle query is paid,
  // which subsumes the old in-tx deterministic-ref safety net.
  let effectiveCorrect: number | null = null
  let inTxGamePhase: string | undefined
  let needsAwards = false
  let touchedReveal = false
  try {
    const claim = await runTransaction(
      db,
      async (tx): Promise<{
        needsAwards: boolean
        effective: number | null
        gamePhase: string | undefined
        touched: boolean
      }> => {
        const sessionSnap = await tx.get(liveSessionRef(db, sessionId))
        if (!sessionSnap.exists()) throw new Error("Session not found.")
        const sessionData = (sessionSnap.data() as Record<string, unknown>) ?? {}
        const session = mapLiveSessionDoc(sessionSnap.id, sessionData)
        if (session.presenterUid !== actorUid) {
          throw new Error("Only the presenter can do that.")
        }
        const freshGamePhase =
          typeof sessionData["gamePhase"] === "string"
            ? (sessionData["gamePhase"] as string)
            : undefined
        const stateRef = questionStateDocRef(db, sessionId, questionKey)
        const stateSnap = await tx.get(stateRef)
        if (!stateSnap.exists()) {
          throw new Error("This question has not been started yet.")
        }
        const stateData = (stateSnap.data() as Record<string, unknown>) ?? {}
        const current = stateData["status"]
        const storedCorrect =
          typeof stateData["correctOptionIndex"] === "number" &&
          Number.isInteger(stateData["correctOptionIndex"])
            ? (stateData["correctOptionIndex"] as number)
            : null
        const effective = correctOptionIndex ?? storedCorrect
        const settled = stateData["awardsSettled"] === true
        // Idempotent: an already-revealed + settled question pays nobody
        // twice. A revealed but unsettled question (audience closeExpired
        // flipped status without awards) settles below.
        if (current === "revealed" && settled) {
          return { needsAwards: false, effective, gamePhase: freshGamePhase, touched: false }
        }
        if (current === "revealed" && !settled && effective == null) {
          tx.update(stateRef, { awardsSettled: true, updatedAt: serverTimestamp() })
          return { needsAwards: false, effective, gamePhase: freshGamePhase, touched: true }
        }
        tx.update(stateRef, {
          status: "revealed",
          awardsSettled: true,
          updatedAt: serverTimestamp(),
        })
        if (readOpenQuestionKey(sessionData) === questionKey) {
          tx.update(liveSessionRef(db, sessionId), { openQuestionKey: null })
        }
        return { needsAwards: effective != null, effective, gamePhase: freshGamePhase, touched: true }
      },
    )
    effectiveCorrect = claim.effective
    inTxGamePhase = claim.gamePhase
    needsAwards = claim.needsAwards
    touchedReveal = claim.touched
  } catch (e) {
    return txError(e, "Could not stop the question.")
  }

  let awardedCount = 0
  const warnings: string[] = []
  if (needsAwards) {
    const settled = await awardCorrectSubmissions(db, sessionId, questionKey, effectiveCorrect)
    awardedCount = settled.awardedCount
    warnings.push(...settled.warnings)
  }
  if (touchedReveal) {
    const published = await publishQuestionResult(db, sessionId, questionKey, effectiveCorrect)
    warnings.push(...published.warnings)
  }

  if (correctOptionIndex != null && inTxGamePhase === "battle_royale") {
    const rr = await resolveBattleRound(db, sessionId, questionKey, correctOptionIndex)
    if (!rr.ok) {
      // Reveal + awards already committed above, so preserve that success
      // and surface the follow-up resolve failure additively — same pattern
      // as upsertPollVote's best-effort cleanup warnings. Callers only branch
      // on !ok, so these extra fields are safe.
      const resolveError = rr.error
      return {
        ok: true,
        awardedCount,
        warnings: [...warnings, `Battle resolve failed: ${resolveError}`],
        resolveError,
      }
    }
  }
  return warnings.length > 0 ? { ok: true, awardedCount, warnings } : { ok: true, awardedCount }
}

export async function expireQuestion(
  db: Firestore,
  sessionId: string,
  questionKey: string,
  nowMs: number = Date.now(),
  correctOptionIndexOverride?: number,
): Promise<
  | { ok: true; awardedCount: number; expired: boolean; resolveError?: string; warnings?: string[] }
  | { ok: false; error: string }
> {
  // Presenter-path auto-expiry: full reveal + awards + session cleanup.
  // Requires presenter rules permission for player/session writes. Audience
  // fallback is closeExpiredQuestion() below (status-only, any-client).
  // Idempotent: open->revealed once; revealed+settled repeats get
  // expired:false with zero new awards; revealed-but-unsettled (audience
  // closed) settles awards here.
  // Two-phase like stopQuestion: tiny deadline-guarded claim tx first (the
  // revealed snapshot fans out immediately), then parallel increment awards.
  let awardedCount = 0
  let expired = false
  let inTxGamePhase: string | undefined
  let effectiveCorrect: number | null | undefined
  const awardWarnings: string[] = []
  try {
    const claim = await runTransaction(
      db,
      async (tx): Promise<{
        didExpire: boolean
        needsAwards: boolean
        effective: number | null
        gamePhase: string | undefined
      }> => {
        const stateRef = questionStateDocRef(db, sessionId, questionKey)
        const stateSnap = await tx.get(stateRef)
        if (!stateSnap.exists()) {
          throw new Error("This question has not been started yet.")
        }
        const data = (stateSnap.data() as Record<string, unknown>) ?? {}
        const settled = data["awardsSettled"] === true
        if (data["status"] === "revealed" && settled) {
          return { didExpire: false, needsAwards: false, effective: null, gamePhase: undefined }
        }
        const storedDeadline = typeof data["deadlineMs"] === "number" ? (data["deadlineMs"] as number) : null
        if (data["status"] === "revealed" && !settled) {
          // Audience closed without awards — settle now without deadline check
          // (deadline already passed when it closed).
        } else {
          if (data["status"] !== "open") {
            throw new Error("This question is not open.")
          }
          if (storedDeadline == null || Number.isNaN(storedDeadline)) {
            throw new Error("This question has no deadline yet.")
          }
          if (nowMs < storedDeadline) {
            throw new Error("not-expired: deadline has not passed yet.")
          }
        }
        const storedCorrect =
          typeof data["correctOptionIndex"] === "number" &&
          Number.isInteger(data["correctOptionIndex"])
            ? (data["correctOptionIndex"] as number)
            : null
        const correct = correctOptionIndexOverride ?? storedCorrect
        const sessionSnap = await tx.get(liveSessionRef(db, sessionId))
        tx.update(stateRef, { status: "revealed", awardsSettled: true, updatedAt: serverTimestamp() })
        let gamePhase: string | undefined
        if (sessionSnap.exists()) {
          const sessionData = (sessionSnap.data() as Record<string, unknown>) ?? {}
          const freshGamePhase = sessionData["gamePhase"]
          if (typeof freshGamePhase === "string") gamePhase = freshGamePhase
          if (readOpenQuestionKey(sessionData) === questionKey) {
            tx.update(liveSessionRef(db, sessionId), { openQuestionKey: null })
          }
        }
        return { didExpire: true, needsAwards: correct != null, effective: correct, gamePhase }
      },
    )
    expired = claim.didExpire
    effectiveCorrect = claim.effective
    inTxGamePhase = claim.gamePhase
    if (claim.didExpire && claim.needsAwards) {
      const settled = await awardCorrectSubmissions(db, sessionId, questionKey, claim.effective)
      awardedCount = settled.awardedCount
      awardWarnings.push(...settled.warnings)
    }
  } catch (e) {
    return txError(e, "Could not expire the question.")
  }

  if (expired) {
    const published = await publishQuestionResult(db, sessionId, questionKey, effectiveCorrect ?? null)
    awardWarnings.push(...published.warnings)
  }

  if (expired && effectiveCorrect != null && inTxGamePhase === "battle_royale") {
    const rr = await resolveBattleRound(db, sessionId, questionKey, effectiveCorrect)
    if (!rr.ok) {
      return { ok: true, awardedCount, expired, warnings: [...awardWarnings, `Battle resolve failed: ${rr.error}`], resolveError: rr.error }
    }
  }
  return awardWarnings.length > 0
    ? { ok: true, awardedCount, expired, warnings: awardWarnings }
    : { ok: true, awardedCount, expired }
}

export async function closeExpiredQuestion(
  db: Firestore,
  sessionId: string,
  questionKey: string,
  nowMs: number = Date.now(),
): Promise<{ ok: true; closed: boolean } | { ok: false; error: string }> {
  // Audience fallback: any signed-in client may flip open->revealed once the
  // stored deadline has passed. Status-only (no awards, no session touch) so
  // Firestore rules can allow it broadly; presenter settles awards via
  // stopQuestion()/expireQuestion() which check awardsSettled.
  try {
    const didClose = await runTransaction(db, async (tx): Promise<boolean> => {
      const stateRef = questionStateDocRef(db, sessionId, questionKey)
      const stateSnap = await tx.get(stateRef)
      if (!stateSnap.exists()) throw new Error("This question has not been started yet.")
      const data = (stateSnap.data() as Record<string, unknown>) ?? {}
      if (data["status"] === "revealed") return false
      if (data["status"] !== "open") throw new Error("This question is not open.")
      const deadline = typeof data["deadlineMs"] === "number" ? (data["deadlineMs"] as number) : null
      if (deadline == null || Number.isNaN(deadline)) {
        throw new Error("This question has no deadline yet.")
      }
      if (nowMs < deadline) throw new Error("not-expired: deadline has not passed yet.")
      tx.update(stateRef, { status: "revealed", updatedAt: serverTimestamp() })
      return true
    })
    return { ok: true, closed: didClose }
  } catch (e) {
    return txError(e, "Could not close the expired question.")
  }
}

// ---------------------------------------------------------------------------
// Task D presenter pacing: extend deadline + restart question.
//
// Both are presenter-only (requirePresenter, and every write below is
// additionally presenter-gated by firestore.rules so a forged client fails
// closed). No timer break: deadlineMs stays server-authoritative — the
// countdown hooks derive from it, so a bump just moves the shared deadline.
// No schema change: only existing questionStates/session/submission fields.
// ---------------------------------------------------------------------------

/**
 * Bump an open question's deadlineMs by extraSec (default +10s), clamped so
 * the total open time never exceeds MAX_QUESTION_DURATION_SEC from
 * openedAtMs. Status-only timer move: awards, submissions, and session state
 * are untouched, so the live countdown simply gains time.
 */
export async function extendQuestionDeadline(
  db: Firestore,
  sessionId: string,
  actorUid: string,
  questionKey: string,
  extraSec: number = QUESTION_EXTEND_DEFAULT_SEC,
): Promise<
  | { ok: true; deadlineMs: number; clamped: boolean }
  | { ok: false; error: string }
> {
  if (!questionKey) return { ok: false, error: "Missing question." }
  if (
    !Number.isInteger(extraSec) ||
    extraSec <= 0 ||
    extraSec > MAX_QUESTION_DURATION_SEC
  ) {
    return { ok: false, error: `Extension must be 1-${MAX_QUESTION_DURATION_SEC}s.` }
  }
  try {
    const claimed = await runTransaction(
      db,
      async (tx): Promise<{ deadlineMs: number; clamped: boolean }> => {
        const sessionSnap = await tx.get(liveSessionRef(db, sessionId))
        if (!sessionSnap.exists()) throw new Error("Session not found.")
        const session = mapLiveSessionDoc(
          sessionSnap.id,
          (sessionSnap.data() as Record<string, unknown>) ?? {},
        )
        if (session.presenterUid !== actorUid) {
          throw new Error("Only the presenter can do that.")
        }
        const stateRef = questionStateDocRef(db, sessionId, questionKey)
        const stateSnap = await tx.get(stateRef)
        if (!stateSnap.exists()) {
          throw new Error("This question has not been started yet.")
        }
        const data = (stateSnap.data() as Record<string, unknown>) ?? {}
        if (data["status"] !== "open") {
          throw new Error("Only an open question can be extended.")
        }
        const computed = computeExtendedDeadline({
          openedAtMs:
            typeof data["openedAtMs"] === "number"
              ? (data["openedAtMs"] as number)
              : null,
          deadlineMs:
            typeof data["deadlineMs"] === "number"
              ? (data["deadlineMs"] as number)
              : null,
          extraSec,
        })
        if (!computed.ok) throw new Error(computed.error)
        // Narrow write: only deadlineMs moves, so the rules'
        // correct-option lock and awardsSettled monotonicity are untouched.
        // durationSec is preserved intentionally (extend is a deadline bump,
        // not a duration change — restart reverts to the original duration).
        tx.update(stateRef, {
          deadlineMs: computed.deadlineMs,
          updatedAt: serverTimestamp(),
        })
        return { deadlineMs: computed.deadlineMs, clamped: computed.clamped }
      },
    )
    return { ok: true, deadlineMs: claimed.deadlineMs, clamped: claimed.clamped }
  } catch (e) {
    return txError(e, "Could not extend the question.")
  }
}

/**
 * Start a countdown on an already-open untimed question. Rejects if a
 * deadline already exists — use extendQuestionDeadline (+10s) instead.
 * openedAtMs resets to now so later +10s caps against this timer window,
 * not time since Launch.
 */
export async function setQuestionDeadline(
  db: Firestore,
  sessionId: string,
  actorUid: string,
  questionKey: string,
  durationSec: number,
): Promise<{ ok: true; deadlineMs: number } | { ok: false; error: string }> {
  if (!questionKey) return { ok: false, error: "Missing question." }
  const durationCheck = validateQuestionDuration(durationSec)
  if (!durationCheck.ok) return durationCheck
  try {
    const claimed = await runTransaction(db, async (tx): Promise<{ deadlineMs: number }> => {
      const sessionSnap = await tx.get(liveSessionRef(db, sessionId))
      if (!sessionSnap.exists()) throw new Error("Session not found.")
      const session = mapLiveSessionDoc(
        sessionSnap.id,
        (sessionSnap.data() as Record<string, unknown>) ?? {},
      )
      if (session.presenterUid !== actorUid) {
        throw new Error("Only the presenter can do that.")
      }
      const stateRef = questionStateDocRef(db, sessionId, questionKey)
      const stateSnap = await tx.get(stateRef)
      if (!stateSnap.exists()) {
        throw new Error("This question has not been started yet.")
      }
      const data = (stateSnap.data() as Record<string, unknown>) ?? {}
      if (data["status"] !== "open") {
        throw new Error("Only an open question can get a timer.")
      }
      if (typeof data["deadlineMs"] === "number") {
        throw new Error("This question already has a timer. Use +10s to add time.")
      }
      const openedAtMs = Date.now()
      const deadlineMs = openedAtMs + durationCheck.durationSec * 1000
      tx.update(stateRef, {
        openedAtMs,
        deadlineMs,
        durationSec: durationCheck.durationSec,
        updatedAt: serverTimestamp(),
      })
      return { deadlineMs }
    })
    return { ok: true, deadlineMs: claimed.deadlineMs }
  } catch (e) {
    return txError(e, "Could not set the question timer.")
  }
}

/**
 * Reopen a question with a fresh openedAt/deadline window and clear its
 * previous answers so the deterministic sub ids
 * (sub_<uid>__<key>) are reusable — otherwise re-submit would fail with
 * "already answered". Stale reveal aggregates for the key (questionResults
 * + roundSummaries) are cleared too so the next reveal publishes fresh.
 *
 * Rules shape the write path: questionSubmissions/questionResults/
 * roundSummaries all grant presenter delete, but questionStates forbids
 * revealed->open updates and awardsSettled true->false flips. So an open,
 * unsettled question resets atomically in one transaction, while a
 * revealed (or settled) question is replaced via presenter delete +
 * presenter create — both allowed — followed by the session re-point.
 * That path is 4 separate commits (clear batch, delete, create, session
 * re-point) and non-atomic, so a failure can leave partial state.
 * TODO: make the revealed/settled restart path atomic (or add compensating
 * cleanup) so a crash cannot leave partial state. A retry
 * after a failed create finds no state doc and returns "not started yet"
 * (it does not heal via the open path); only a retry after a successful
 * create reaches the transactional open path (which re-sets the session
 * pointer).
 */
export async function restartQuestion(
  db: Firestore,
  sessionId: string,
  actorUid: string,
  questionKey: string,
  opts?: { durationSec?: number; correctOptionIndex?: number },
): Promise<
  | { ok: true; deadlineMs: number | null; clearedSubmissions: number }
  | { ok: false; error: string }
> {
  if (!questionKey) return { ok: false, error: "Missing question." }
  const gate = await requirePresenter(db, sessionId, actorUid)
  if (!gate.ok) return gate
  // Fast-path discovery (ref-only; authority stays with the fresh reads in
  // the tx / sequential writes below).
  let stored: Record<string, unknown>
  let subRefs: DocumentReference[]
  let summaryRefs: DocumentReference[]
  let durationSec: number | null
  let correctOptionIndex: number | null
  try {
    const stateSnap = await getDoc(questionStateDocRef(db, sessionId, questionKey))
    if (!stateSnap.exists()) {
      return { ok: false, error: "This question has not been started yet." }
    }
    stored = (stateSnap.data() as Record<string, unknown>) ?? {}
    const storedStatus = stored["status"]
    if (storedStatus !== "open" && storedStatus !== "revealed") {
      return { ok: false, error: "This question has not been started yet." }
    }
    const [openSnap, subsSnap, summariesSnap] = await Promise.all([
      getDocs(query(questionStatesRef(db, sessionId), where("status", "==", "open"))),
      getDocs(
        query(questionSubmissionsRef(db, sessionId), where("questionKey", "==", questionKey)),
      ),
      getDocs(roundSummariesRef(db, sessionId)),
    ])
    const openStates = openSnap.docs.map((d) =>
      mapQuestionStateDoc(d.id, d.data() as Record<string, unknown>),
    )
    if (hasAnotherOpenQuestion(openStates, questionKey)) {
      return {
        ok: false,
        error: "Another question is already open. Stop it before restarting this one.",
      }
    }
    const storedDuration =
      typeof stored["durationSec"] === "number" ? (stored["durationSec"] as number) : null
    const wantedDuration = opts?.durationSec ?? storedDuration
    if (wantedDuration == null) {
      durationSec = null
    } else {
      const durationCheck = validateQuestionDuration(wantedDuration)
      if (!durationCheck.ok) return durationCheck
      durationSec = durationCheck.durationSec
    }
    const storedCorrect =
      typeof stored["correctOptionIndex"] === "number" &&
      Number.isInteger(stored["correctOptionIndex"])
        ? (stored["correctOptionIndex"] as number)
        : null
    if (opts?.correctOptionIndex != null) {
      if (
        !Number.isInteger(opts.correctOptionIndex) ||
        opts.correctOptionIndex < 0 ||
        opts.correctOptionIndex > 20
      ) {
        return { ok: false, error: "Invalid correct option." }
      }
      // The rules' answer lock (no mid-question correct-option swaps) is
      // enforced here with a typed error instead of a rules rejection.
      if (storedCorrect != null && opts.correctOptionIndex !== storedCorrect) {
        return { ok: false, error: "The correct answer is locked once set." }
      }
    }
    correctOptionIndex = opts?.correctOptionIndex ?? storedCorrect
    subRefs = subsSnap.docs.map((d) => d.ref)
    summaryRefs = summariesSnap.docs
      .filter(
        (d) =>
          (d.data() as Record<string, unknown>)["questionKey"] === questionKey,
      )
      .map((d) => d.ref)
  } catch (e) {
    return txError(e, "Could not restart the question.")
  }

  const openedAtMs = Date.now()
  const deadlineMs = durationSec == null ? null : openedAtMs + durationSec * 1000
  const resultRef = questionResultDocRef(db, sessionId, questionKey)

  // Open + unsettled: one atomic transaction — state reset, stale-doc
  // deletes, and session re-point commit together, so no audience submit can
  // land in a gap and get stranded in the new round. (A submit from an
  // unknown uid that commits after discovery is invisible to doc-only tx
  // reads — the documented phantom residual, same class as joinTeam.)
  if (stored["status"] === "open" && stored["awardsSettled"] !== true) {
    try {
      await runTransaction(db, async (tx) => {
        const sessionSnap = await tx.get(liveSessionRef(db, sessionId))
        if (!sessionSnap.exists()) throw new Error("Session not found.")
        const sessionData = (sessionSnap.data() as Record<string, unknown>) ?? {}
        const session = mapLiveSessionDoc(sessionSnap.id, sessionData)
        if (session.presenterUid !== actorUid) {
          throw new Error("Only the presenter can do that.")
        }
        const stateRef = questionStateDocRef(db, sessionId, questionKey)
        const stateSnap = await tx.get(stateRef)
        if (!stateSnap.exists()) {
          throw new Error("This question has not been started yet.")
        }
        const current = (stateSnap.data() as Record<string, unknown>) ?? {}
        if (current["status"] !== "open" || current["awardsSettled"] === true) {
          throw new Error("This question changed while restarting. Try again.")
        }
        for (const ref of subRefs) tx.delete(ref)
        tx.delete(resultRef)
        for (const ref of summaryRefs) tx.delete(ref)
        tx.update(stateRef, {
          openedAtMs,
          deadlineMs,
          durationSec,
          correctOptionIndex,
          awardsSettled: false,
          updatedAt: serverTimestamp(),
        })
        if (session.gamePhase === "battle_royale") {
          tx.update(liveSessionRef(db, sessionId), {
            openQuestionKey: questionKey,
            battlePhase: "question_active",
            battleQuestionKey: questionKey,
          })
        } else {
          tx.update(liveSessionRef(db, sessionId), { openQuestionKey: questionKey })
        }
      })
    } catch (e) {
      return txError(e, "Could not restart the question.")
    }
    return { ok: true, deadlineMs, clearedSubmissions: subRefs.length }
  }

  // Revealed (or settled): rules forbid the in-place flip, so replace the
  // doc. While revealed no submit can land (submit requires status open),
  // so clearing before the re-create cannot strand a new-round answer.
  try {
    const clearBatch = writeBatch(db)
    for (const ref of subRefs) clearBatch.delete(ref)
    clearBatch.delete(resultRef)
    for (const ref of summaryRefs) clearBatch.delete(ref)
    await clearBatch.commit()
  } catch (e) {
    return txError(e, "Could not clear previous answers.")
  }
  try {
    await deleteDoc(questionStateDocRef(db, sessionId, questionKey))
    await setDoc(questionStateDocRef(db, sessionId, questionKey), {
      questionKey,
      status: "open",
      openedAtMs,
      deadlineMs,
      durationSec,
      correctOptionIndex,
      awardsSettled: false,
      updatedAt: serverTimestamp(),
    })
  } catch (e) {
    return txError(e, "Could not restart the question.")
  }
  try {
    const freshSession = await readSession(db, sessionId)
    if (freshSession?.gamePhase === "battle_royale") {
      await updateDoc(liveSessionRef(db, sessionId), {
        openQuestionKey: questionKey,
        battlePhase: "question_active",
        battleQuestionKey: questionKey,
      })
    } else {
      await updateDoc(liveSessionRef(db, sessionId), { openQuestionKey: questionKey })
    }
  } catch (e) {
    return txError(e, "Could not restart the question.")
  }
  return { ok: true, deadlineMs, clearedSubmissions: subRefs.length }
}

export async function submitQuestionAnswer(
  db: Firestore,
  sessionId: string,
  uid: string,
  args: { questionKey: string; optionIndex: number; optionCount: number },
): Promise<{ ok: true } | { ok: false; error: string }> {
  const v = validatePollVote({ optionIndex: args.optionIndex, optionCount: args.optionCount })
  if (!v.ok) return v
  // Deterministic ID: concurrent double-submits contend on one document, so
  // the loser retries, sees the existing answer, and fails typed.
  const subRef = doc(questionSubmissionsRef(db, sessionId), submissionDocId(uid, args.questionKey))
  try {
    await runTransaction(db, async (tx) => {
      const sessionSnap = await tx.get(liveSessionRef(db, sessionId))
      if (!sessionSnap.exists()) throw new Error("Session not found.")
      const session = mapLiveSessionDoc(sessionSnap.id, (sessionSnap.data() as Record<string, unknown>) ?? {})
      if (session.presenterUid === uid) {
        throw new Error("Presenters cannot answer their own questions.")
      }
      const stateSnap = await tx.get(questionStateDocRef(db, sessionId, args.questionKey))
      const status = stateSnap.exists()
        ? ((stateSnap.data() as Record<string, unknown>).status as string)
        : "idle"
      if (status !== "open") {
        throw new Error("This question is not accepting answers right now.")
      }
      if ((await tx.get(subRef)).exists()) {
        throw new Error("You have already answered this question.")
      }
      // Read the player before any write: transactions require all reads
      // to precede writes.
      const playerRef = playerDocRef(db, sessionId, uid)
      const playerSnap = await tx.get(playerRef)
      tx.set(subRef, {
        uid,
        questionKey: args.questionKey,
        optionIndex: args.optionIndex,
        createdAt: serverTimestamp(),
      })
      if (playerSnap.exists()) {
        const points = mapPlayerDoc(playerSnap.id, playerSnap.data() as Record<string, unknown>).playPoints
        tx.update(playerRef, { playPoints: points + 10 })
      }
    })
  } catch (e) {
    return txError(e, "Could not submit your answer.")
  }
  return { ok: true }
}

// ---------------------------------------------------------------------------
// Teams
// ---------------------------------------------------------------------------

const TEAM_COLORS = [
  "text-red-500 bg-red-500/10 border-red-500/20",
  "text-blue-500 bg-blue-500/10 border-blue-500/20",
  "text-green-500 bg-green-500/10 border-green-500/20",
  "text-amber-500 bg-amber-500/10 border-amber-500/20",
  "text-purple-500 bg-purple-500/10 border-purple-500/20",
  "text-pink-500 bg-pink-500/10 border-pink-500/20",
]

const TEAM_NAMES = ["Red Team", "Blue Team", "Green Team", "Yellow Team", "Purple Team", "Pink Team"]

export async function startTeamFormation(
  db: Firestore,
  sessionId: string,
  actorUid: string,
  numTeams: number,
): Promise<void> {
  const r = await requirePresenter(db, sessionId, actorUid)
  if (!r.ok) return
  const count = clampTeamCount(numTeams, TEAM_NAMES.length)
  const wanted = desiredTeamIds(count)
  const wantedSet = new Set(wanted)

  const [teamsSnap, playersSnap, prepSnap, selSnap] = await Promise.all([
    getDocs(teamsRef(db, sessionId)),
    getDocs(playersRef(db, sessionId)),
    getDocs(teamPrepRef(db, sessionId)),
    getDocs(powerupSelectionsRef(db, sessionId)),
  ])
  const removedTeamIds = teamsSnap.docs
    .map((d) => d.id)
    .filter((id) => !wantedSet.has(id))
  // Task C: prune powerups living under removed teams so a team-count
  // change during/before store never orphans purchasable inventory.
  const removedPowerupRefs: DocumentReference[] = []
  try {
    const powerupSnaps = await Promise.all(
      removedTeamIds.map((teamId) => getDocs(teamPowerupsRef(db, sessionId, teamId))),
    )
    for (const snap of powerupSnaps) {
      for (const d of snap.docs) removedPowerupRefs.push(d.ref)
    }
  } catch {
    // Best-effort prune: team removal below still commits.
  }

  const batch = writeBatch(db)
  for (let i = 0; i < count; i++) {
    const teamId = wanted[i]!
    batch.set(
      teamDocRef(db, sessionId, teamId),
      {
        teamId,
        name: TEAM_NAMES[i],
        color: TEAM_COLORS[i],
        hp: DEFAULT_TEAM_HP,
        status: "active",
        bankedPlayPoints: 0,
      },
      { merge: true },
    )
  }
  for (const d of teamsSnap.docs) {
    if (!wantedSet.has(d.id)) {
      batch.delete(d.ref)
    }
  }
  for (const d of playersSnap.docs) {
    const data = d.data() as Record<string, unknown>
    const teamId = typeof data.teamId === "string" ? data.teamId : undefined
    if (teamId && !wantedSet.has(teamId)) {
      batch.update(d.ref, { teamId: null })
    }
  }
  for (const d of prepSnap.docs) {
    const data = d.data() as Record<string, unknown>
    const teamId = typeof data.teamId === "string" ? data.teamId : d.id
    const targetTeamId =
      typeof data.targetTeamId === "string" ? data.targetTeamId : undefined
    if (!wantedSet.has(teamId)) {
      batch.delete(d.ref)
    } else if (targetTeamId && !wantedSet.has(targetTeamId)) {
      batch.update(d.ref, { targetTeamId: null })
    }
  }
  for (const d of selSnap.docs) {
    const data = d.data() as Record<string, unknown>
    const teamId = typeof data.teamId === "string" ? data.teamId : ""
    if (teamId && !wantedSet.has(teamId)) {
      batch.delete(d.ref)
    }
  }
  for (const ref of removedPowerupRefs) batch.delete(ref)
  batch.update(liveSessionRef(db, sessionId), { teamFormationState: "setup" })
  await batch.commit()
}

export async function assignTeamLeader(
  db: Firestore,
  sessionId: string,
  actorUid: string,
  teamId: string,
  leaderUid: string | undefined,
): Promise<void> {
  const r = await requirePresenter(db, sessionId, actorUid)
  if (!r.ok) return
  const teamsSnap = await getDocs(teamsRef(db, sessionId))
  const batch = writeBatch(db)
  if (leaderUid) {
    for (const d of teamsSnap.docs) {
      const data = d.data() as Record<string, unknown>
      if (d.id !== teamId && data.leaderUid === leaderUid) {
        batch.update(d.ref, { leaderUid: null })
      }
    }
  }
  batch.update(teamDocRef(db, sessionId, teamId), { leaderUid: leaderUid ?? null })
  if (leaderUid) {
    batch.update(playerDocRef(db, sessionId, leaderUid), { teamId })
  }
  await batch.commit()
}

export async function openTeamJoining(
  db: Firestore,
  sessionId: string,
  actorUid: string,
): Promise<void> {
  const r = await requirePresenter(db, sessionId, actorUid)
  if (!r.ok) return
  await updateDoc(liveSessionRef(db, sessionId), { teamFormationState: "open" })
}

export async function joinTeam(
  db: Firestore,
  sessionId: string,
  uid: string,
  teamId: string,
): Promise<{ ok: true } | { ok: false; error: string }> {
  // Fast-path reads (fail fast without transaction cost). Membership and the
  // team-size limit are rechecked authoritatively inside the transaction.
  const playersSnap = await getDocs(playersRef(db, sessionId))
  const players = playersSnap.docs.map((d) =>
    mapPlayerDoc(d.id, d.data() as Record<string, unknown>),
  )
  const teamsSnap = await getDocs(teamsRef(db, sessionId))
  const numTeams = teamsSnap.size
  if (numTeams === 0) return { ok: false, error: "No teams available" }
  const limit = teamJoinLimit(players.length, numTeams)
  const mine = players.find((p) => p.uid === uid)
  if (!mine) return { ok: false, error: "You must join the session before joining a team." }
  if (mine.teamId === teamId) return { ok: true }
  const currentCount = players.filter((p) => p.teamId === teamId).length
  if (currentCount >= limit) {
    return { ok: false, error: "This team is currently full! Try another." }
  }
  try {
    await runTransaction(db, async (tx) => {
      // Freshness anchor: any concurrent session write aborts and retries us.
      const sessionSnap = await tx.get(liveSessionRef(db, sessionId))
      if (!sessionSnap.exists()) throw new Error("Session not found.")
      // Always include the joiner's own doc ref (known id) alongside the
      // pre-read set, deduped: the limit is enforced on fresh reads of every
      // known member. Doc-only tx.get cannot enumerate player docs created
      // after the pre-tx snapshot (unknown uids), so a brand-new newcomer
      // landing mid-flight is invisible here and can push a team one over the
      // limit — residual risk, documented. No session-level counter or team
      // memberCount exists in types.ts/refs.ts, and firestore.rules forbid
      // audience writes to session/team docs, so no exact counter is
      // available without a rules change (locked, out of scope). Concurrent
      // joins by known players still contend on docs in this read set, so the
      // loser aborts, retries, and observes the updated count.
      const readRefsById = new Map<string, DocumentReference>()
      for (const p of players) {
        readRefsById.set(p.uid, playerDocRef(db, sessionId, p.uid))
      }
      if (!readRefsById.has(uid)) {
        readRefsById.set(uid, playerDocRef(db, sessionId, uid))
      }
      const playerSnaps = await Promise.all(
        [...readRefsById.values()].map((ref) => tx.get(ref)),
      )
      const teamSnaps = await Promise.all(
        teamsSnap.docs.map((d) => tx.get(teamDocRef(db, sessionId, d.id))),
      )
      const fresh = playerSnaps
        .filter((s) => s.exists())
        .map((s) => mapPlayerDoc(s.id, s.data() as Record<string, unknown>))
      const freshTeamCount = teamSnaps.filter((s) => s.exists()).length
      if (freshTeamCount === 0) throw new Error("No teams available")
      if (!teamSnaps.some((s) => s.exists() && s.id === teamId)) {
        throw new Error("Team not found.")
      }
      const freshLimit = teamJoinLimit(fresh.length, freshTeamCount)
      const freshMine = fresh.find((p) => p.uid === uid)
      if (!freshMine) {
        throw new Error("You must join the session before joining a team.")
      }
      if (freshMine.teamId === teamId) return
      const freshCount = fresh.filter((p) => p.teamId === teamId).length
      if (freshCount >= freshLimit) {
        throw new Error("This team is currently full! Try another.")
      }
      tx.update(playerDocRef(db, sessionId, uid), { teamId })
    })
  } catch (e) {
    return txError(e, "Could not join the team.")
  }
  return { ok: true }
}

export async function leaveTeam(
  db: Firestore,
  sessionId: string,
  uid: string,
): Promise<{ ok: true } | { ok: false; error: string }> {
  const snap = await getDoc(playerDocRef(db, sessionId, uid))
  if (!snap.exists()) return { ok: false, error: "You must join the session before leaving a team." }
  await updateDoc(playerDocRef(db, sessionId, uid), { teamId: null })
  return { ok: true }
}

/**
 * Task C late-joiner: self-serve auto-assign to the smallest team.
 * No presenter check (the joiner calls this for themselves); the team-size
 * limit follows joinTeam exactly (teamJoinLimit), so the write stays within
 * the audience teamId-only rules path. Intended for joins during
 * battle_royale/playing, but safe to call whenever teams exist.
 */
export async function assignLateJoiner(
  db: Firestore,
  sessionId: string,
  uid: string,
): Promise<{ ok: true; teamId: string } | { ok: false; error: string }> {
  const [playersSnap, teamsSnap] = await Promise.all([
    getDocs(playersRef(db, sessionId)),
    getDocs(teamsRef(db, sessionId)),
  ])
  const players = playersSnap.docs.map((d) =>
    mapPlayerDoc(d.id, d.data() as Record<string, unknown>),
  )
  const teamIds = teamsSnap.docs.map((d) => d.id).sort()
  if (teamIds.length === 0) return { ok: false, error: "No teams available" }
  const mine = players.find((p) => p.uid === uid)
  if (!mine) return { ok: false, error: "You must join the session before joining a team." }
  if (mine.teamId && teamIds.includes(mine.teamId)) {
    return { ok: true, teamId: mine.teamId }
  }
  const limit = teamJoinLimit(players.length, teamIds.length)
  const counts = new Map<string, number>(teamIds.map((id) => [id, 0]))
  for (const p of players) {
    if (p.teamId && counts.has(p.teamId)) counts.set(p.teamId, counts.get(p.teamId)! + 1)
  }
  const bySize = [...teamIds].sort(
    (a, b) => (counts.get(a) ?? 0) - (counts.get(b) ?? 0),
  )
  const target = bySize.find((id) => (counts.get(id) ?? 0) < limit) ?? null
  if (!target) {
    return { ok: false, error: "All teams are currently full! Ask the presenter for help." }
  }
  const joined = await joinTeam(db, sessionId, uid, target)
  if (!joined.ok) return joined
  return { ok: true, teamId: target }
}

export async function autoAssignRemainingTeams(
  db: Firestore,
  sessionId: string,
  actorUid: string,
): Promise<void> {
  const r = await requirePresenter(db, sessionId, actorUid)
  if (!r.ok) return
  const [teamsSnap, playersSnap] = await Promise.all([
    getDocs(teamsRef(db, sessionId)),
    getDocs(playersRef(db, sessionId)),
  ])
  const teams = teamsSnap.docs.map((d) => mapTeamDoc(d.id, d.data() as Record<string, unknown>))
  const players = playersSnap.docs.map((d) => mapPlayerDoc(d.id, d.data() as Record<string, unknown>))
  if (teams.length === 0) return
  const unassigned = players.filter((p) => !p.teamId)
  if (unassigned.length === 0) return
  const counts = new Map<string, number>(teams.map((t) => [t.teamId, 0]))
  for (const p of players) {
    if (p.teamId && counts.has(p.teamId)) counts.set(p.teamId, counts.get(p.teamId)! + 1)
  }
  const batch = writeBatch(db)
  for (const player of unassigned) {
    let minTeam = teams[0]!.teamId
    let minCount = counts.get(minTeam) ?? 0
    for (const t of teams) {
      const c = counts.get(t.teamId) ?? 0
      if (c < minCount) {
        minCount = c
        minTeam = t.teamId
      }
    }
    batch.update(playerDocRef(db, sessionId, player.uid), { teamId: minTeam })
    counts.set(minTeam, minCount + 1)
  }
  await batch.commit()
}

// ---------------------------------------------------------------------------
// Store / gameplay / powerups
// ---------------------------------------------------------------------------

export async function startGameStore(
  db: Firestore,
  sessionId: string,
  actorUid: string,
): Promise<void> {
  const r = await requirePresenter(db, sessionId, actorUid)
  if (!r.ok) return
  const [teamsSnap, playersSnap] = await Promise.all([
    getDocs(teamsRef(db, sessionId)),
    getDocs(playersRef(db, sessionId)),
  ])
  const players = playersSnap.docs.map((d) => mapPlayerDoc(d.id, d.data() as Record<string, unknown>))
  const batch = writeBatch(db)
  for (const d of teamsSnap.docs) {
    const teamId = d.id
    let teamPoints = 0
    for (const p of players) {
      if (p.teamId === teamId) teamPoints += p.playPoints
    }
    batch.update(d.ref, { hp: DEFAULT_TEAM_HP, status: "active", bankedPlayPoints: teamPoints })
  }
  batch.update(liveSessionRef(db, sessionId), { gamePhase: "store" })
  await batch.commit()
}

export async function startGameplay(
  db: Firestore,
  sessionId: string,
  actorUid: string,
): Promise<void> {
  const r = await requirePresenter(db, sessionId, actorUid)
  if (!r.ok) return
  await updateDoc(liveSessionRef(db, sessionId), {
    gamePhase: "battle_royale",
    teamFormationState: "idle",
    battlePhase: "target_selection",
    battleQuestionKey: null,
  })
}

const PURCHASE_PHASES: ReadonlySet<string> = new Set(["store", "playing", "battle_royale"])

/**
 * Member step of a powerup purchase: records a pending request. Rules allow
 * members to create requests for their own team only; they cannot mint
 * powerup docs directly (that would bypass the PlayPoints cost, which rules
 * cannot verify atomically). The charge uses the canonical catalog cost.
 */
export async function requestPowerup(
  db: Firestore,
  sessionId: string,
  uid: string,
  teamId: string,
  powerupType: PowerupType,
): Promise<{ ok: true; requestId: string } | { ok: false; error: string }> {
  const cost = powerupCost(powerupType)
  if (!Number.isFinite(cost)) return { ok: false, error: "Unknown power-up." }
  const session = await readSession(db, sessionId)
  if (!session) return { ok: false, error: "Session not found." }
  if (!PURCHASE_PHASES.has(session.gamePhase)) {
    return { ok: false, error: "Purchases are not available right now." }
  }
  const playerSnap = await getDoc(playerDocRef(db, sessionId, uid))
  if (!playerSnap.exists()) return { ok: false, error: "Join the session first." }
  const player = mapPlayerDoc(playerSnap.id, playerSnap.data() as Record<string, unknown>)
  if (player.teamId !== teamId) return { ok: false, error: "That is not your team." }
  if (player.playPoints < cost) return { ok: false, error: "Not enough PlayPoints." }
  try {
    const ref = await addDoc(powerupRequestsRef(db, sessionId), {
      uid,
      teamId,
      powerupType,
      cost,
      status: "pending",
      createdAt: serverTimestamp(),
    })
    return { ok: true, requestId: ref.id }
  } catch (e) {
    return txError(e, "Could not place your order.")
  }
}

/**
 * Presenter step of a purchase: debit + mint + mark fulfilled commit in ONE
 * transaction, so the PlayPoints cost is enforced rather than trusted.
 * Concurrent fulfills of the same request contend on the request doc: the
 * first wins, the rest report already-handled. A request whose balance
 * evaporated since ordering is marked rejected (no debit, no mint).
 */
export async function fulfillPowerupRequest(
  db: Firestore,
  sessionId: string,
  actorUid: string,
  requestId: string,
): Promise<
  | { ok: true; status: "fulfilled" | "rejected" }
  | { ok: false; error: string }
> {
  try {
    const outcome = await runTransaction(
      db,
      async (tx): Promise<"fulfilled" | "rejected"> => {
        const sessionSnap = await tx.get(liveSessionRef(db, sessionId))
        if (!sessionSnap.exists()) throw new Error("Session not found.")
        const sessionData = (sessionSnap.data() as Record<string, unknown>) ?? {}
        const session = mapLiveSessionDoc(sessionSnap.id, sessionData)
        if (session.presenterUid !== actorUid) {
          throw new Error("Only the presenter can fulfill orders.")
        }
        const reqRef = powerupRequestDocRef(db, sessionId, requestId)
        const reqSnap = await tx.get(reqRef)
        if (!reqSnap.exists()) throw new Error("Order not found.")
        const req = mapPowerupRequestDoc(reqSnap.id, reqSnap.data() as Record<string, unknown>)
        if (req.status !== "pending") throw new Error("Order already handled.")
        const cost = powerupCost(req.powerupType)
        if (!Number.isFinite(cost)) {
          tx.update(reqRef, { status: "rejected" })
          return "rejected"
        }
        const playerRef = playerDocRef(db, sessionId, req.uid)
        const playerSnap = await tx.get(playerRef)
        if (!playerSnap.exists()) {
          tx.update(reqRef, { status: "rejected" })
          return "rejected"
        }
        const player = mapPlayerDoc(playerSnap.id, playerSnap.data() as Record<string, unknown>)
        if (player.teamId !== req.teamId || player.playPoints < cost) {
          tx.update(reqRef, { status: "rejected" })
          return "rejected"
        }
        // Debit and mint commit together; concurrent fulfills contend on
        // the request doc, so losers observe fulfilled/rejected and stop.
        tx.update(playerRef, { playPoints: player.playPoints - cost })
        const powerupRef = doc(collection(db, `liveSessions/${sessionId}/teams/${req.teamId}/powerups`))
        tx.set(powerupRef, {
          type: req.powerupType,
          ownerUid: req.uid,
          isUsed: false,
          createdAt: serverTimestamp(),
        })
        tx.update(reqRef, { status: "fulfilled" })
        return "fulfilled"
      },
    )
    return { ok: true, status: outcome }
  } catch (e) {
    return txError(e, "Could not fulfill the order.")
  }
}

/**
 * Fulfill every pending request for a session (drives the presenter's
 * auto-fulfillment listener). Sequential: each order is its own small
 * transaction, and failures are per-order, never batch-fatal.
 */
export async function fulfillPendingPowerupRequests(
  db: Firestore,
  sessionId: string,
  actorUid: string,
): Promise<{ fulfilled: number; rejected: number }> {
  let fulfilled = 0
  let rejected = 0
  let pending: { id: string }[] = []
  try {
    const snap = await getDocs(
      query(powerupRequestsRef(db, sessionId), where("status", "==", "pending")),
    )
    pending = snap.docs.map((d) => ({ id: d.id }))
  } catch {
    return { fulfilled, rejected }
  }
  for (const { id } of pending) {
    const r = await fulfillPowerupRequest(db, sessionId, actorUid, id)
    if (r.ok && r.status === "fulfilled") fulfilled++
    else if (r.ok) rejected++
  }
  return { fulfilled, rejected }
}

export async function showBattleLog(
  db: Firestore,
  sessionId: string,
  actorUid: string,
): Promise<{ ok: true } | { ok: false; error: string }> {
  const r = await requirePresenter(db, sessionId, actorUid)
  if (!r.ok) return r
  if (r.session.gamePhase !== "battle_royale") return { ok: false, error: "Not in battle royale." }
  if (r.session.battlePhase !== "results") {
    return { ok: false, error: "Battle log is only available after results." }
  }
  await updateDoc(liveSessionRef(db, sessionId), { battlePhase: "battle_log" })
  return { ok: true }
}

export async function showPodium(
  db: Firestore,
  sessionId: string,
  actorUid: string,
): Promise<{ ok: true } | { ok: false; error: string }> {
  const r = await requirePresenter(db, sessionId, actorUid)
  if (!r.ok) return r
  if (r.session.gamePhase !== "battle_royale") return { ok: false, error: "Not in battle royale." }
  if (r.session.battlePhase !== "battle_log") {
    return { ok: false, error: "Podium is available after the battle log." }
  }
  await updateDoc(liveSessionRef(db, sessionId), { battlePhase: "podium" })
  return { ok: true }
}

export async function leaveBattleRoyaleAfterPodium(
  db: Firestore,
  sessionId: string,
  actorUid: string,
): Promise<{ ok: true } | { ok: false; error: string }> {
  const r = await requirePresenter(db, sessionId, actorUid)
  if (!r.ok) return r
  if (r.session.gamePhase !== "battle_royale") return { ok: false, error: "Not in battle royale." }
  if (r.session.battlePhase !== "podium") return { ok: false, error: "Not on the podium screen." }
  await updateDoc(liveSessionRef(db, sessionId), {
    gamePhase: "playing",
    battlePhase: null,
    battleQuestionKey: null,
  })
  return { ok: true }
}

/**
 * B4 presenter Back nav: one step back in the results → battle_log → podium
 * chain (battle_log → results, podium → battle_log). Presenter-only; audience
 * clients follow battlePhase via subscription. Forward auto-advance (8s +
 * Skip/Stay) is unchanged — Back simply re-sets the previous phase so its
 * countdown restarts.
 */
export async function goBackBattlePhase(
  db: Firestore,
  sessionId: string,
  actorUid: string,
): Promise<{ ok: true; battlePhase: BattlePhase } | { ok: false; error: string }> {
  const r = await requirePresenter(db, sessionId, actorUid)
  if (!r.ok) return r
  if (r.session.gamePhase !== "battle_royale") return { ok: false, error: "Not in battle royale." }
  const cur = r.session.battlePhase
  if (cur === "battle_log") {
    await updateDoc(liveSessionRef(db, sessionId), { battlePhase: "results" })
    return { ok: true, battlePhase: "results" }
  }
  if (cur === "podium") {
    await updateDoc(liveSessionRef(db, sessionId), { battlePhase: "battle_log" })
    return { ok: true, battlePhase: "battle_log" }
  }
  return { ok: false, error: "Nothing to go back to." }
}

export async function resetBattleTargetSelection(
  db: Firestore,
  sessionId: string,
  actorUid: string,
): Promise<{ ok: true } | { ok: false; error: string }> {
  const r = await requirePresenter(db, sessionId, actorUid)
  if (!r.ok) return r
  try {
    const [prepSnap, selSnap] = await Promise.all([
      getDocs(teamPrepRef(db, sessionId)),
      getDocs(powerupSelectionsRef(db, sessionId)),
    ])
    const batch = writeBatch(db)
    for (const d of prepSnap.docs) batch.delete(d.ref)
    for (const d of selSnap.docs) batch.delete(d.ref)
    batch.update(liveSessionRef(db, sessionId), {
      battlePhase: "target_selection",
      battleQuestionKey: null,
    })
    await batch.commit()
  } catch (e) {
    return txError(e, "Could not reset battle round.")
  }
  return { ok: true }
}

// ---------------------------------------------------------------------------
// Battle member/leader actions
// ---------------------------------------------------------------------------

export async function claimBattlePowerup(
  db: Firestore,
  sessionId: string,
  uid: string,
  args: { powerupType: PowerupType; healingTargetTeamId?: string },
): Promise<{ ok: true } | { ok: false; error: string }> {
  const session = await readSession(db, sessionId)
  if (!session) return { ok: false, error: "Session not found." }
  if (session.gamePhase !== "battle_royale") return { ok: false, error: "Not in battle royale phase." }
  if ((session.battlePhase ?? "target_selection") !== "target_selection") {
    return { ok: false, error: "Power-ups can only be chosen during target selection." }
  }
  const playerSnap = await getDoc(playerDocRef(db, sessionId, uid))
  if (!playerSnap.exists()) return { ok: false, error: "Join a team first." }
  const player = mapPlayerDoc(playerSnap.id, playerSnap.data() as Record<string, unknown>)
  if (!player.teamId) return { ok: false, error: "Join a team first." }
  const myTeamId = player.teamId

  const prepSnap = await getDoc(teamPrepDocRef(db, sessionId, myTeamId))
  const prepData = prepSnap.exists() ? (prepSnap.data() as Record<string, unknown>) : {}
  if (typeof prepData.targetTeamId !== "string" || !prepData.targetTeamId) {
    return { ok: false, error: "Your leader must choose an attack target first." }
  }

  const { powerupType, healingTargetTeamId } = args
  if (powerupType === "healing_potion") {
    if (!healingTargetTeamId) return { ok: false, error: "Choose a team to receive the healing potion." }
    if (healingTargetTeamId === myTeamId) return { ok: false, error: "Heal another team, not your own." }
    const htSnap = await getDoc(teamDocRef(db, sessionId, healingTargetTeamId))
    if (!htSnap.exists()) return { ok: false, error: "Invalid heal target." }
    const ht = mapTeamDoc(htSnap.id, htSnap.data() as Record<string, unknown>)
    if (ht.hp <= 0 || ht.status === "downed") return { ok: false, error: "Cannot heal a downed team." }
  } else if (healingTargetTeamId) {
    return { ok: false, error: "Healing target only applies to healing potion." }
  }

  // Verify ownership of an unused powerup
  const powerupsSnap = await getDocs(
    query(teamPowerupsRef(db, sessionId, myTeamId), where("ownerUid", "==", uid), where("type", "==", powerupType), where("isUsed", "==", false)),
  )
  if (powerupsSnap.empty) {
    return { ok: false, error: "You don't have an unused power-up of that type." }
  }

  const selSnap = await getDocs(powerupSelectionsRef(db, sessionId))
  const selections = selSnap.docs.map((d) =>
    mapPowerupSelectionDoc(d.id, d.data() as Record<string, unknown>),
  )
  const existing = selections.find((s) => s.teamId === myTeamId && s.pickerUid === uid)
  if (
    (!existing && isPowerupTypeTakenByTeammate(selections, powerupType, myTeamId, uid)) ||
    (existing && existing.powerupType !== powerupType && isPowerupTypeTakenByTeammate(selections, powerupType, myTeamId, uid))
  ) {
    return { ok: false, error: "A teammate has already chosen this power-up type this round." }
  }

  await setDoc(
    powerupSelectionDocRef(db, sessionId, uid),
    {
      teamId: myTeamId,
      powerupType,
      pickerUid: uid,
      status: "confirmed",
      healingTargetTeamId: powerupType === "healing_potion" ? healingTargetTeamId ?? null : null,
      updatedAt: serverTimestamp(),
    },
    { merge: true },
  )
  return { ok: true }
}

export async function clearBattlePowerupClaim(
  db: Firestore,
  sessionId: string,
  uid: string,
): Promise<{ ok: true } | { ok: false; error: string }> {
  const session = await readSession(db, sessionId)
  if (!session) return { ok: false, error: "Session not found." }
  if (session.gamePhase !== "battle_royale") return { ok: false, error: "Not in battle royale phase." }
  try {
    await deleteDoc(powerupSelectionDocRef(db, sessionId, uid))
  } catch (e) {
    return txError(e, "Could not clear your power-up choice.")
  }
  return { ok: true }
}

export async function selectBattleTarget(
  db: Firestore,
  sessionId: string,
  uid: string,
  targetTeamId: string,
): Promise<{ ok: true } | { ok: false; error: string }> {
  const playerSnap = await getDoc(playerDocRef(db, sessionId, uid))
  if (!playerSnap.exists()) return { ok: false, error: "Join a team first." }
  const player = mapPlayerDoc(playerSnap.id, playerSnap.data() as Record<string, unknown>)
  if (!player.teamId) return { ok: false, error: "Join a team first." }
  const teamSnap = await getDoc(teamDocRef(db, sessionId, player.teamId))
  if (!teamSnap.exists()) return { ok: false, error: "Team not found." }
  const team = mapTeamDoc(teamSnap.id, teamSnap.data() as Record<string, unknown>)
  if (team.leaderUid !== uid) return { ok: false, error: "Only the team leader can choose a target." }
  if (targetTeamId === player.teamId) return { ok: false, error: "Cannot target your own team." }
  await setDoc(
    teamPrepDocRef(db, sessionId, player.teamId),
    { teamId: player.teamId, targetTeamId, updatedAt: serverTimestamp() },
    { merge: true },
  )
  return { ok: true }
}

export async function lockBattleTeam(
  db: Firestore,
  sessionId: string,
  uid: string,
  locked: boolean,
): Promise<{ ok: true } | { ok: false; error: string }> {
  const playerSnap = await getDoc(playerDocRef(db, sessionId, uid))
  if (!playerSnap.exists()) return { ok: false, error: "Join a team first." }
  const player = mapPlayerDoc(playerSnap.id, playerSnap.data() as Record<string, unknown>)
  if (!player.teamId) return { ok: false, error: "Join a team first." }
  const teamSnap = await getDoc(teamDocRef(db, sessionId, player.teamId))
  if (!teamSnap.exists()) return { ok: false, error: "Team not found." }
  const team = mapTeamDoc(teamSnap.id, teamSnap.data() as Record<string, unknown>)
  if (team.leaderUid !== uid) return { ok: false, error: "Only the team leader can lock in." }
  await setDoc(
    teamPrepDocRef(db, sessionId, player.teamId),
    { teamId: player.teamId, locked, updatedAt: serverTimestamp() },
    { merge: true },
  )
  return { ok: true }
}

/**
 * Presenter "Random target" (B1): fill every alive team that has no valid
 * target (missing, self, or downed/unknown) with the same deterministic
 * fallback rule startQuestion uses in-tx. Idempotent: repeated calls pick
 * the same targets because the seed is stable (battleQuestionKey when a
 * round is staged, else the session id).
 */
export async function assignRandomBattleTargets(
  db: Firestore,
  sessionId: string,
  actorUid: string,
): Promise<{ ok: true; assigned: number } | { ok: false; error: string }> {
  const r = await requirePresenter(db, sessionId, actorUid)
  if (!r.ok) return r
  if (r.session.gamePhase !== "battle_royale") return { ok: false, error: "Not in battle royale." }
  const seed = r.session.battleQuestionKey ?? sessionId
  const [teamsSnap, prepSnap] = await Promise.all([
    getDocs(teamsRef(db, sessionId)),
    getDocs(teamPrepRef(db, sessionId)),
  ])
  const teams = teamsSnap.docs.map((d) => mapTeamDoc(d.id, d.data() as Record<string, unknown>))
  const prepByTeam = new Map(
    prepSnap.docs.map((d) => {
      const row = mapTeamPrepDoc(d.id, d.data() as Record<string, unknown>)
      return [row.teamId, row] as const
    }),
  )
  const aliveIds = teams
    .filter((t) => t.hp > 0)
    .map((t) => t.teamId)
    .sort()
  const aliveSet = new Set(aliveIds)
  const batch = writeBatch(db)
  let assigned = 0
  for (const t of teams) {
    if (t.hp <= 0) continue
    if (
      isValidBattleTarget({
        targetTeamId: prepByTeam.get(t.teamId)?.targetTeamId,
        teamId: t.teamId,
        aliveTeamIds: aliveSet,
      })
    ) {
      continue
    }
    const fallback = pickBattleFallbackTarget({ teamId: t.teamId, candidateTeamIds: aliveIds, seed })
    if (!fallback) continue
    batch.set(
      teamPrepDocRef(db, sessionId, t.teamId),
      { teamId: t.teamId, targetTeamId: fallback, updatedAt: serverTimestamp() },
      { merge: true },
    )
    assigned++
  }
  if (assigned === 0) return { ok: true, assigned: 0 }
  try {
    await batch.commit()
  } catch (e) {
    return txError(e, "Could not assign random targets.")
  }
  return { ok: true, assigned }
}

// ---------------------------------------------------------------------------
// Battle resolution (presenter, on stopQuestion)
// ---------------------------------------------------------------------------

export async function resolveBattleRound(
  db: Firestore,
  sessionId: string,
  questionKey: string,
  correctOptionIndex: number,
): Promise<{ ok: true } | { ok: false; error: string }> {
  // Pre-tx: read-only input + ref discovery. Transactions cannot run queries
  // (document reads only), so every document the tx must observe gets an
  // already-known ref here; the tx re-reads them all fresh and ALL damage
  // math is recomputed from those fresh snapshots — never from the data
  // below, which may be stale by commit time.
  const [teamsSnap, playersSnap, subsSnap, prepSnap, selSnap] = await Promise.all([
    getDocs(teamsRef(db, sessionId)),
    getDocs(playersRef(db, sessionId)),
    getDocs(query(questionSubmissionsRef(db, sessionId), where("questionKey", "==", questionKey))),
    getDocs(teamPrepRef(db, sessionId)),
    getDocs(powerupSelectionsRef(db, sessionId)),
  ])

  const teamRefs = teamsSnap.docs.map((d) => d.ref)
  const teamIds = teamsSnap.docs.map((d) => d.id)
  const playerUids = playersSnap.docs.map((d) => d.id)
  const playerRefs = playerUids.map((uid) => playerDocRef(db, sessionId, uid))

  // Candidate submission refs: deterministic ids for every known player
  // (catches answers that commit after this snapshot) plus every observed doc
  // ref (covers legacy random ids). Deduped by id; all re-read fresh in tx.
  const subRefsById = new Map<string, DocumentReference>()
  for (const uid of playerUids) {
    const id = submissionDocId(uid, questionKey)
    subRefsById.set(id, doc(questionSubmissionsRef(db, sessionId), id))
  }
  for (const d of subsSnap.docs) {
    if (!subRefsById.has(d.id)) subRefsById.set(d.id, d.ref)
  }
  const subRefs = [...subRefsById.values()]

  // Prep doc ids equal team ids; selection ids equal picker uids. Include the
  // deterministic refs (mid-flight rows become visible in tx) plus observed
  // refs (legacy shape), deduped by id.
  const prepRefsById = new Map<string, DocumentReference>()
  for (const teamId of teamIds) {
    prepRefsById.set(teamId, teamPrepDocRef(db, sessionId, teamId))
  }
  for (const d of prepSnap.docs) {
    if (!prepRefsById.has(d.id)) prepRefsById.set(d.id, d.ref)
  }
  const prepRefs = [...prepRefsById.values()]

  const selRefsById = new Map<string, DocumentReference>()
  for (const uid of playerUids) {
    selRefsById.set(uid, powerupSelectionDocRef(db, sessionId, uid))
  }
  for (const d of selSnap.docs) {
    if (!selRefsById.has(d.id)) selRefsById.set(d.id, d.ref)
  }
  const selRefs = [...selRefsById.values()]

  // Powerup docs live in per-team subcollections under random ids, so their
  // refs can only be discovered by query (outside the tx). Discovery uses the
  // pre-tx selections, but AUTHORITY stays with the fresh in-tx recompute: a
  // candidate is marked used only if it still matches a freshly-confirmed row
  // and still reads isUsed === false inside the tx.
  const preRows = dedupePowerupRows(
    selSnap.docs
      .map((d) => mapPowerupSelectionDoc(d.id, d.data() as Record<string, unknown>))
      .filter((s) => s.status === "confirmed"),
  )
  const powerupCandidates: Array<{
    ref: DocumentReference
    teamId: string
    pickerUid: string
    powerupType: string
  }> = []
  // Fanned out in parallel: serial awaits here would add one RTT per
  // confirmed power-up to every End in battle mode.
  const powerupSnaps = await Promise.all(
    preRows.map((r) =>
      getDocs(
        query(
          teamPowerupsRef(db, sessionId, r.teamId),
          where("ownerUid", "==", r.pickerUid),
          where("type", "==", r.powerupType),
          where("isUsed", "==", false),
        ),
      ),
    ),
  )
  preRows.forEach((r, i) => {
    const first = powerupSnaps[i]?.docs[0]
    if (first) {
      powerupCandidates.push({
        ref: first.ref,
        teamId: r.teamId,
        pickerUid: r.pickerUid,
        powerupType: r.powerupType,
      })
    }
  })

  const summaryRef = doc(roundSummariesRef(db, sessionId))
  try {
    await runTransaction(db, async (tx) => {
      // All reads first: transactions reject reads issued after writes.
      const sessionRef = liveSessionRef(db, sessionId)
      const [
        sessionSnap,
        teamSnaps,
        freshPlayerSnaps,
        freshSubSnaps,
        freshPrepSnaps,
        freshSelSnaps,
        powerSnaps,
      ] = await Promise.all([
        tx.get(sessionRef),
        Promise.all(teamRefs.map((ref) => tx.get(ref))),
        Promise.all(playerRefs.map((ref) => tx.get(ref))),
        Promise.all(subRefs.map((ref) => tx.get(ref))),
        Promise.all(prepRefs.map((ref) => tx.get(ref))),
        Promise.all(selRefs.map((ref) => tx.get(ref))),
        Promise.all(powerupCandidates.map((c) => tx.get(c.ref))),
      ])
      if (!sessionSnap.exists()) throw new Error("Session not found.")
      const sessionData = (sessionSnap.data() as Record<string, unknown>) ?? {}
      // Compare-and-set: a concurrent resolve already flipped battlePhase to
      // results for this question, so this call is a no-op (idempotent).
      if (
        sessionData["battlePhase"] === "results" &&
        sessionData["battleQuestionKey"] === questionKey
      ) {
        return
      }
      // Expected-state precondition: only the currently-active round may
      // resolve to results. A stale retry for q1 after q2 started must not
      // flip the session back to q1 results, so it fails typed with no write.
      if (
        sessionData["battlePhase"] !== "question_active" ||
        sessionData["battleQuestionKey"] !== questionKey
      ) {
        throw new Error(`stale-round: expected question_active/${questionKey}.`)
      }

      // ---- Recompute EVERYTHING from the fresh snapshots above. No value
      // derived from the pre-tx queries is used for a write below. ----
      const freshTeams: Array<{ ref: DocumentReference } & TeamDoc> = []
      teamSnaps.forEach((s, i) => {
        if (s.exists()) {
          freshTeams.push({
            ref: teamRefs[i]!,
            ...mapTeamDoc(s.id, s.data() as Record<string, unknown>),
          })
        }
      })
      const freshPlayers = freshPlayerSnaps
        .filter((s) => s.exists())
        .map((s) => mapPlayerDoc(s.id, s.data() as Record<string, unknown>))
      const freshSubs = freshSubSnaps
        .filter((s) => s.exists())
        .map((s) => mapQuestionSubmissionDoc(s.id, s.data() as Record<string, unknown>))
      const freshPrep = freshPrepSnaps
        .filter((s) => s.exists())
        .map((s) => mapTeamPrepDoc(s.id, s.data() as Record<string, unknown>))
      const freshSelections = freshSelSnaps
        .filter((s) => s.exists())
        .map((s) => mapPowerupSelectionDoc(s.id, s.data() as Record<string, unknown>))

      const targets: Record<string, string> = {}
      for (const row of freshPrep) {
        if (row.targetTeamId) targets[row.teamId] = row.targetTeamId
      }

      const subByUid = new Map<string, QuestionSubmissionDoc>()
      for (const s of freshSubs) {
        if (!subByUid.has(s.uid)) subByUid.set(s.uid, s)
      }

      // B2 tiered damage (replaces the old >85% cliff). Per-team accuracy ->
      // tier -> base via the shared pure helpers; mitigation (shield first,
      // then deflect on the remainder) goes through the single
      // applyShieldThenDeflect path, aggregated per defender.
      const tierOf = new Map<string, BattleDamageTier>()
      const pct = new Map<string, number>()
      for (const t of freshTeams) {
        if (t.hp <= 0) continue
        const members = freshPlayers.filter((p) => p.teamId === t.teamId)
        if (members.length === 0) {
          tierOf.set(t.teamId, "miss")
          pct.set(t.teamId, 0)
          continue
        }
        let correct = 0
        for (const m of members) {
          const s = subByUid.get(m.uid)
          if (s && s.optionIndex === correctOptionIndex) correct++
        }
        pct.set(t.teamId, Math.round((correct / members.length) * 100))
        tierOf.set(t.teamId, tierForAccuracy(correct, members.length))
      }

      const rows = dedupePowerupRows(freshSelections.filter((s) => s.status === "confirmed"))

      const attackerFlags = (teamId: string): { doubleDamage: boolean; criticalHit: boolean } => {
        let doubleDamage = false
        let criticalHit = false
        for (const r of rows) {
          if (r.teamId !== teamId) continue
          if (r.powerupType === "double_damage") doubleDamage = true
          if (r.powerupType === "critical_hit") criticalHit = true
        }
        return { doubleDamage, criticalHit }
      }
      const shieldsFor = (teamId: string): number =>
        rows.filter((r) => r.teamId === teamId && r.powerupType === "shield").length
      const hasDeflect = (teamId: string): boolean =>
        rows.some((r) => r.teamId === teamId && r.powerupType === "deflect")

      const attackDamage = new Map<string, number>()
      for (const t of freshTeams) {
        if (t.hp <= 0) continue
        if (!targets[t.teamId]) continue
        const tier = tierOf.get(t.teamId) ?? "miss"
        const base = baseDamageForTier(tier, attackerFlags(t.teamId))
        if (base <= 0) continue
        attackDamage.set(t.teamId, base)
      }

      const rawIncoming = new Map<string, number>()
      for (const [attackerId, dmg] of attackDamage) {
        const tid = targets[attackerId]
        if (!tid) continue
        rawIncoming.set(tid, (rawIncoming.get(tid) ?? 0) + dmg)
      }

      const hpBefore = new Map(freshTeams.map((t) => [t.teamId, t.hp]))
      const hpAfter = new Map(hpBefore)
      const deflectBack = new Map<string, number>()
      // Per-target mitigation telemetry for the B3 battle-log lines.
      const blockedByTarget = new Map<string, number>()
      const bouncedTotalByTarget = new Map<string, number>()

      for (const [targetId, rawTotal] of rawIncoming) {
        // Single stacking path: shield first, deflect on the remainder.
        const { toTarget, bounced, blocked } = applyShieldThenDeflect({
          raw: rawTotal,
          shieldCount: shieldsFor(targetId),
          hasDeflect: hasDeflect(targetId),
        })
        blockedByTarget.set(targetId, blocked)
        bouncedTotalByTarget.set(targetId, bounced)
        if (bounced > 0) {
          const attackers = [...attackDamage.entries()]
            .filter(([attackerId]) => targets[attackerId] === targetId)
            .map(([attackerId, base]) => ({ teamId: attackerId, base }))
          const shares = distributeDeflectBounce({ attackers, bouncedTotal: bounced, rawTotal })
          for (const [attackerId, share] of shares) {
            deflectBack.set(attackerId, (deflectBack.get(attackerId) ?? 0) + share)
          }
        } else {
          hpAfter.set(targetId, Math.max(0, (hpAfter.get(targetId) ?? 0) - toTarget))
        }
      }
      for (const [attackerId, back] of deflectBack) {
        hpAfter.set(attackerId, Math.max(0, (hpAfter.get(attackerId) ?? 0) - back))
      }
      for (const r of rows) {
        if (r.powerupType === "medkit") hpAfter.set(r.teamId, (hpAfter.get(r.teamId) ?? 0) + 2)
        if (r.powerupType === "step_up") hpAfter.set(r.teamId, (hpAfter.get(r.teamId) ?? 0) + 1)
        if (r.powerupType === "healing_potion" && r.healingTargetTeamId) {
          hpAfter.set(r.healingTargetTeamId, (hpAfter.get(r.healingTargetTeamId) ?? 0) + 1)
        }
      }

      const teamById = new Map(freshTeams.map((t) => [t.teamId, t]))
      const entries = freshTeams
        .filter((t) => (hpBefore.get(t.teamId) ?? 0) > 0)
        .map((t) => {
          const targetId = targets[t.teamId] ?? ""
          const targetTeam = targetId ? teamById.get(targetId) : undefined
          const tier = tierOf.get(t.teamId) ?? "miss"
          const base = attackDamage.get(t.teamId) ?? 0
          return {
            attackerTeamId: t.teamId,
            targetTeamId: targetId,
            attackerName: t.name,
            targetName: targetTeam?.name ?? (targetId ? "Unknown" : "—"),
            wasCorrect: tier !== "miss",
            attackerCorrectPercentage: pct.get(t.teamId) ?? 0,
            damage: targetId ? base : 0,
            targetHpBefore: targetId ? (hpBefore.get(targetId) ?? 0) : 0,
            targetHpAfter: targetId ? (hpAfter.get(targetId) ?? 0) : 0,
            targetDowned: targetId ? (hpAfter.get(targetId) ?? 0) === 0 : false,
            damageTier: tier,
            shieldBlocked: targetId ? (blockedByTarget.get(targetId) ?? 0) : 0,
            deflectedDamage: deflectBack.get(t.teamId) ?? 0,
          }
        })

      for (const t of freshTeams) {
        const after = hpAfter.get(t.teamId) ?? t.hp
        if (after !== t.hp) {
          tx.update(t.ref, { hp: after, status: after === 0 ? "downed" : "active" })
        } else if (after === 0 && t.status !== "downed") {
          tx.update(t.ref, { status: "downed" })
        }
      }
      // Mark powerups used only when the candidate still backs a freshly
      // confirmed row and still reads unused: never a blind write from the
      // pre-tx discovery. A fresh row with no discovered candidate (selection
      // confirmed after discovery) still deals damage above, but has no known
      // doc to mark — residual of doc-only transactions.
      const consumed = new Set<number>()
      for (const r of rows) {
        const idx = powerupCandidates.findIndex(
          (c, i) =>
            !consumed.has(i) &&
            c.teamId === r.teamId &&
            c.pickerUid === r.pickerUid &&
            c.powerupType === r.powerupType &&
            powerSnaps[i]!.exists() &&
            (powerSnaps[i]!.data() as Record<string, unknown>).isUsed !== true,
        )
        if (idx >= 0) {
          consumed.add(idx)
          tx.update(powerupCandidates[idx]!.ref, { isUsed: true })
        }
      }
      tx.update(sessionRef, { battlePhase: "results", battleQuestionKey: questionKey })
      tx.set(summaryRef, { questionKey, entries, createdAt: serverTimestamp() })
    })
  } catch (e) {
    return txError(e, "Could not resolve the battle round.")
  }
  return { ok: true }
}
