import {
  PersistedWriteRejectedError,
  type Db,
  type TransactionScope,
} from "jazz-tools"

import { app } from "@/schema"
import { nowIso } from "@/features/live/deck-mutations"
import {
  liveSessionById,
  liveSessionByJoinCode,
  liveSessionByPresenterDeck,
  playerBySessionUid,
  playersBySession,
  pollVoteByVoter,
  questionStateByKey,
  resultByKey,
  submissionByVoter,
  submissionsBySession,
} from "@/features/live/refs"
import {
  generateJoinCode,
  JOIN_CODE_TTL_SECONDS,
  normalizeJoinCode,
} from "@/features/live/join-codes"
import {
  computeExtendedDeadline,
  hasAnotherOpenQuestion,
  MAX_QUESTION_DURATION_SEC,
  QUESTION_EXTEND_DEFAULT_SEC,
  validatePollVote,
  validateQuestionDuration,
} from "@/features/live/live-session-state"
import { scoreKahootAnswer } from "@/features/live/kahoot-score"
import type {
  LiveSessionDoc,
  PlayerDoc,
  PollVoteDoc,
  QuestionResultDoc,
  QuestionStateDoc,
  QuestionSubmissionDoc,
} from "@/features/live/types"

// ---------------------------------------------------------------------------
// Mutation notes.
//
// - Reads: `db.one(query)` / `db.all(query)`. Natural
//   keys (sessionId+uid, sessionId+questionKey, ...) replace deterministic
//   document IDs — Jazz row IDs are UUIDs.
// - Single mutations apply local-first instantly and sync in the background.
// - `runTransaction` -> `runExclusive` (db.exclusiveTransaction + authority
//   wait + bounded conflict retries). The authority serializes concurrent
//   writers via optimistic concurrency.
// - `writeBatch` -> `db.transaction` (mergeable multi-write, local commit).
// - `increment` / `arrayUnion` don't exist: read-then-write inside an
//   exclusive transaction instead.
// - Row `id` (UUID) is used for writes; domain keys (`uid`,
//   `questionKey`, `code`) are used for lookups and logic.
// ---------------------------------------------------------------------------

// ---------------------------------------------------------------------------
// Mappers (Jazz row -> plain types)
// ---------------------------------------------------------------------------

export function mapLiveSessionDoc(
  id: string,
  data: Record<string, unknown>,
): LiveSessionDoc {
  return {
    id,
    deckId: typeof data.deckId === "string" ? data.deckId : "",
    deckTitle: typeof data.deckTitle === "string" ? data.deckTitle : "",
    markdown: typeof data.markdown === "string" ? data.markdown : "",
    activeSlideIndex:
      typeof data.activeSlideIndex === "number" ? data.activeSlideIndex : 0,
    status: data.status === "ended" ? "ended" : "live",
    isLobbyVisible: data.isLobbyVisible !== false,
    presenterUid:
      typeof data.presenterId === "string"
        ? data.presenterId
        : typeof data.presenterUid === "string"
          ? data.presenterUid
          : "",
    closedPollKeys: Array.isArray(data.closedPollKeys)
      ? (data.closedPollKeys as unknown[]).filter((x): x is string => typeof x === "string")
      : [],
    // Edge rejects null on s.string().optional(); we store "" as unset.
    joinCode:
      typeof data.joinCode === "string" && data.joinCode.length > 0
        ? data.joinCode
        : null,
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
  const submittedAtMs = data.submittedAtMs
  return {
    id,
    uid: typeof data.uid === "string" ? data.uid : "",
    questionKey: typeof data.questionKey === "string" ? data.questionKey : "",
    optionIndex: typeof data.optionIndex === "number" ? data.optionIndex : 0,
    submittedAtMs:
      typeof submittedAtMs === "number" && Number.isFinite(submittedAtMs)
        ? submittedAtMs
        : null,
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

function asRecord(row: unknown): Record<string, unknown> {
  return row as Record<string, unknown>
}

async function readSession(db: Db, sessionId: string) {
  const row = await db.one(liveSessionById(sessionId))
  if (!row) return null
  return mapLiveSessionDoc(row.id, asRecord(row))
}

async function requirePresenter(
  db: Db,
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
// Exclusive-transaction runner (replaces Jazz runTransaction).
// Retries authority rejections (write conflicts) with fresh reads; local
// validation throws propagate immediately without retry.
// ---------------------------------------------------------------------------

// Client-side serialization for exclusive transactions. Concurrent
// exclusive transactions from one Db contend on the same snapshot and the
// authority rejects the loser; the loser's fresh retry can then observe the
// rejected attempt's not-yet-rolled-back staging and conflict again. Chaining
// same-client exclusive transactions avoids the pathological overlap
// entirely (the second starts after the first commits and reads settled
// state), while cross-client contention still resolves via authority retries
// below. Safe: no exclusive callback ever nests another exclusive transaction.
let exclusiveChain: Promise<void> = Promise.resolve()

async function runExclusive<T>(
  db: Db,
  fn: (tx: TransactionScope<"exclusive">) => Promise<T>,
  attempts = 3,
): Promise<T> {
  const prev = exclusiveChain
  let release!: () => void
  exclusiveChain = new Promise<void>((r) => {
    release = r
  })
  await prev
  try {
    let last: unknown = null
    for (let i = 0; i < attempts; i++) {
      try {
        const res = await db.exclusiveTransaction(fn)
        // Production: wait settles durability. Test gated Db may already
        // have awaited wait() inside exclusiveTransaction — then this is a
        // no-op resolve. Conflict rejections can surface from either call.
        return await res.wait()
      } catch (e) {
        last = e
        if (
          i + 1 < attempts &&
          (e instanceof PersistedWriteRejectedError || isTransportError(e))
        ) {
          await new Promise((r) => setTimeout(r, 100 * (i + 1)))
          continue
        }
        throw e
      }
    }
    throw last
  } finally {
    release()
  }
}

const TRANSPORT_FALLBACK =
  "Lost connection to the live server. Try Go Live again."

/**
 * Jazz sync drops surface as raw DOM Events (or `new Error(event)` whose
 * message is literally "[object Event]"). Those are retryable transport
 * blips, not application errors.
 */
export function isTransportError(e: unknown): boolean {
  if (typeof Event !== "undefined" && e instanceof Event) return true
  if (e !== null && typeof e === "object") {
    let raw: unknown
    try {
      raw = (e as { message?: unknown }).message
    } catch {
      return false
    }
    if (typeof raw === "string" && /^\[object (?:Error)?Event\]$/.test(raw.trim())) {
      return true
    }
  }
  return false
}

function logMutationError(fallback: string, e: unknown): void {
  try {
    if (typeof Event !== "undefined" && e instanceof Event) {
      const msg =
        "message" in e && typeof (e as { message?: unknown }).message === "string"
          ? (e as { message: string }).message
          : undefined
      console.error(
        "[live-mutation]",
        fallback,
        msg ? { type: e.type, message: msg } : { type: e.type },
      )
      return
    }
    console.error("[live-mutation]", fallback, e)
  } catch {
    // Logging must never throw.
  }
}

function txError(e: unknown, fallback: string): { ok: false; error: string } {
  if (e instanceof PersistedWriteRejectedError) {
    // Authority rejections include permission denials — never surface raw
    // ACL noise to the audience; callers pass a contextual fallback.
    return { ok: false, error: fallback }
  }
  if (isTransportError(e)) {
    logMutationError(fallback, e)
    return { ok: false, error: TRANSPORT_FALLBACK }
  }
  const message = toErrorMessage(e)
  if (message) {
    if (
      /missing or insufficient permissions/i.test(message) ||
      /permission-denied/i.test(message)
    ) {
      return { ok: false, error: fallback }
    }
    return { ok: false, error: message }
  }
  // Nothing displayable (blank, non-error): keep the raw value in the
  // console for diagnosis and show the contextual fallback in the UI.
  logMutationError(fallback, e)
  return { ok: false, error: fallback }
}

/**
 * Coerce any rejection value into displayable text, or null when there is
 * nothing useful to show. Transport layers surface failures as DOM Events
 * (or `new Error(event)`, whose message is literally "[object Event]") —
 * those must never reach a toast description.
 */
export function toErrorMessage(e: unknown): string | null {
  if (e instanceof PersistedWriteRejectedError) return null
  if (isTransportError(e)) return null
  if (typeof e === "string") {
    const t = e.trim()
    return t.length > 0 ? t : null
  }
  if (e !== null && (typeof e === "object" || typeof e === "function")) {
    let raw: unknown
    try {
      raw = (e as { message?: unknown }).message
    } catch {
      return null
    }
    if (typeof raw === "string") {
      const t = raw.trim()
      if (t.length > 0 && !/^\[object [^\]]+\]$/.test(t)) return t
    }
  }
  return null
}

// Single-row compare-and-set guard for "exactly one open question".
// Stored on the session row (presenter-writable, ignored by readers) so the
// check and the state change commit atomically inside one transaction.
function readOpenQuestionKey(data: Record<string, unknown> | undefined): string | null {
  const v = data?.["openQuestionKey"]
  return typeof v === "string" && v.length > 0 ? v : null
}

// ---------------------------------------------------------------------------
// Session lifecycle
// ---------------------------------------------------------------------------

/**
 * Start or resume a live session for this presenter+deck.
 * Resume (existing live row + code) is a plain write — no exclusive wait —
 * so a Cloud socket drop cannot reject an already-local session. Exclusive
 * is only used to mint a new row/code. If wait() still dies after a local
 * insert, recover by re-reading the live row.
 */
export async function goLive(
  db: Db,
  presenterUid: string,
  deckId: string,
  deckTitle: string,
  markdown: string,
  slideCount: number,
  activeSlideIndex: number,
): Promise<
  { ok: true; sessionId: string; code: string } | { ok: false; error: string }
> {
  if (!deckId.trim()) return { ok: false, error: "deckId is required" }
  if (slideCount < 1 || !markdown.trim()) {
    return { ok: false, error: "No slides to broadcast." }
  }
  const idx = Math.min(Math.max(0, activeSlideIndex), slideCount - 1)
  try {
    // Jazz alpha: exclusiveTransaction requires the client to exist first.
    const existing = await db.one(
      liveSessionByPresenterDeck(presenterUid, deckId),
    )
    const now = nowIso()
    if (existing) {
      const code =
        typeof existing.joinCode === "string" && existing.joinCode.length > 0
          ? existing.joinCode
          : null
      if (code) {
        // Already live with a code: plain update, no exclusive wait.
        db.update(app.liveSessions, existing.id, {
          deckTitle,
          markdown,
          activeSlideIndex: idx,
          updatedAt: now,
        })
        return { ok: true, sessionId: existing.id, code }
      }
    }

    return await runExclusive(db, async (tx) => {
      const row = await tx.one(
        liveSessionByPresenterDeck(presenterUid, deckId),
      )
      const stamp = nowIso()
      if (row) {
        const code =
          typeof row.joinCode === "string" && row.joinCode.length > 0
            ? row.joinCode
            : null
        if (code) {
          // Race: another path committed between the outer read and here.
          tx.update(app.liveSessions, row.id, {
            deckTitle,
            markdown,
            activeSlideIndex: idx,
            updatedAt: stamp,
          })
          return { ok: true as const, sessionId: row.id, code }
        }
        // Live row without a code (corrupt / mid-migration): mint one.
        for (let attempt = 0; attempt < 24; attempt++) {
          const candidate = generateJoinCode()
          const taken = await tx.one(liveSessionByJoinCode(candidate))
          if (taken && taken.id !== row.id) continue
          tx.update(app.liveSessions, row.id, {
            deckTitle,
            markdown,
            activeSlideIndex: idx,
            joinCode: candidate,
            updatedAt: stamp,
          })
          return { ok: true as const, sessionId: row.id, code: candidate }
        }
        throw new Error("Could not allocate a code")
      }

      for (let attempt = 0; attempt < 24; attempt++) {
        const code = generateJoinCode()
        const taken = await tx.one(liveSessionByJoinCode(code))
        if (taken) continue
        const inserted = tx.insert(app.liveSessions, {
          presenterId: presenterUid,
          deckId,
          deckTitle,
          markdown,
          activeSlideIndex: idx,
          status: "live" as const,
          isLobbyVisible: true,
          closedPollKeys: [] as string[],
          joinCode: code,
          openQuestionKey: "",
          createdAt: stamp,
          updatedAt: stamp,
        })
        return { ok: true as const, sessionId: inserted.id, code }
      }
      throw new Error("Could not allocate a code")
    })
  } catch (e) {
    // wait() may fail after a local insert. Only recover if the authority
    // has the row — a local-only hit would show students a code they cannot
    // resolve on their empty replica.
    try {
      const recovered = await db.one(
        liveSessionByPresenterDeck(presenterUid, deckId),
        { tier: "edge" },
      )
      const code =
        recovered &&
        typeof recovered.joinCode === "string" &&
        recovered.joinCode.length > 0
          ? recovered.joinCode
          : null
      if (recovered && code) {
        return { ok: true, sessionId: recovered.id, code }
      }
    } catch {
      // Fall through to txError.
    }
    return txError(
      e,
      isTransportError(e) ? TRANSPORT_FALLBACK : "Could not start the live session.",
    )
  }
}

export async function updateLiveSlideIndex(
  db: Db,
  sessionId: string,
  index: number,
  slideCount: number,
): Promise<void> {
  if (slideCount < 1) return
  const idx = Math.min(Math.max(0, index), slideCount - 1)
  const row = await db.one(liveSessionById(sessionId))
  if (!row) return
  db.update(app.liveSessions, row.id, {
    activeSlideIndex: idx,
    updatedAt: nowIso(),
  })
}

export async function replaceImportedLiveSlideSource(
  db: Db,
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
  const row = await db.one(liveSessionById(sessionId))
  if (!row) return false
  db.update(app.liveSessions, row.id, {
    markdown: next,
    updatedAt: nowIso(),
  })
  return true
}

/** End a live session and free its join code. Explicit End / Exit only. */
export async function endLiveSession(db: Db, sessionId: string): Promise<void> {
  const row = await db.one(liveSessionById(sessionId))
  if (!row) return
  db.update(app.liveSessions, row.id, {
    status: "ended",
    joinCode: "",
    updatedAt: nowIso(),
  })
}

export async function setLobbyVisible(
  db: Db,
  sessionId: string,
  actorUid: string,
  visible: boolean,
): Promise<void> {
  const r = await requirePresenter(db, sessionId, actorUid)
  if (!r.ok) return
  const row = await db.one(liveSessionById(sessionId))
  if (!row) return
  db.update(app.liveSessions, row.id, { isLobbyVisible: visible })
}

/**
 * Rotate the join code on a live session. Taken = another live row holds it.
 */
export async function changeSessionJoinCode(
  db: Db,
  sessionId: string,
  actorUid: string,
  newCode: string,
): Promise<{ ok: true; code: string } | { ok: false; error: string }> {
  const newN = normalizeJoinCode(newCode)
  if (!newN) {
    return {
      ok: false,
      error: "Invalid code format (must be 6 digits)",
    }
  }
  try {
    return await runExclusive(db, async (tx) => {
      const row = await tx.one(liveSessionById(sessionId))
      if (!row) throw new Error("Session not found.")
      if (row.presenterId !== actorUid) {
        throw new Error("Only the presenter can do that.")
      }
      if (row.status !== "live") throw new Error("Session is not live.")
      const current =
        typeof row.joinCode === "string" && row.joinCode.length > 0
          ? row.joinCode
          : null
      if (current === newN) return { ok: true as const, code: newN }
      const taken = await tx.one(liveSessionByJoinCode(newN))
      if (taken && taken.id !== sessionId) {
        throw new Error("taken")
      }
      tx.update(app.liveSessions, row.id, {
        joinCode: newN,
        updatedAt: nowIso(),
      })
      return { ok: true as const, code: newN }
    })
  } catch (e) {
    if (e instanceof Error && e.message === "taken") {
      return { ok: false, error: "Code is already in use" }
    }
    return txError(e, "Could not change code")
  }
}

/** Resolve a join code to a live (non-expired) session. */
export async function resolveJoinCode(
  db: Db,
  code: string,
): Promise<{ ok: true; sessionId: string } | { ok: false; error: string }> {
  const normalized = normalizeJoinCode(code)
  if (!normalized) return { ok: false, error: "Invalid code" }
  // Edge: student replica is empty until the server pushes the presenter's row.
  const row = await db.one(liveSessionByJoinCode(normalized), { tier: "edge" })
  if (!row || typeof row.id !== "string") {
    return { ok: false, error: "Not found" }
  }
  const updatedAt =
    typeof row.updatedAt === "string" ? Date.parse(row.updatedAt) : NaN
  if (
    Number.isFinite(updatedAt) &&
    Date.now() - updatedAt > JOIN_CODE_TTL_SECONDS * 1000
  ) {
    return { ok: false, error: "Not found" }
  }
  return { ok: true, sessionId: row.id }
}

// ---------------------------------------------------------------------------
// Players
// ---------------------------------------------------------------------------

export async function joinLiveSession(
  db: Db,
  sessionId: string,
  uid: string,
  name: string,
): Promise<void> {
  const session = await readSession(db, sessionId)
  if (!session) return
  if (session.presenterUid === uid) return
  const existing = await db.one(playerBySessionUid(sessionId, uid))
  if (existing) {
    const trimmed = name.trim()
    if (trimmed && existing.name !== trimmed) {
      db.update(app.players, existing.id, { name: trimmed })
    }
    return
  }
  db.insert(app.players, { sessionId, uid, name: name.trim() || "Player", playPoints: 0 })
}

export async function kickPlayer(
  db: Db,
  sessionId: string,
  actorUid: string,
  targetUid: string,
): Promise<void> {
  const r = await requirePresenter(db, sessionId, actorUid)
  if (!r.ok) return
  try {
    await db.transaction(async (tx) => {
      const votes = await tx.all(app.pollVotes.where({ sessionId, uid: targetUid }))
      for (const v of votes) tx.delete(app.pollVotes, v.id)
      const subs = await tx.all(submissionsBySession(sessionId, { uid: targetUid }))
      for (const s of subs) tx.delete(app.questionSubmissions, s.id)
      const player = await tx.one(playerBySessionUid(sessionId, targetUid))
      if (player) tx.delete(app.players, player.id)
    })
  } catch {
    // Best-effort fallback: the single delete still removes the roster row
    // when the wider prune transaction cannot commit.
    try {
      const player = await db.one(playerBySessionUid(sessionId, targetUid))
      if (player) db.delete(app.players, player.id)
    } catch {
      // best-effort kick
    }
  }
}

export async function closePoll(
  db: Db,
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
  const row = await db.one(liveSessionById(sessionId))
  if (!row) return { ok: false, error: "Session not found." }
  const keys = Array.isArray(row.closedPollKeys) ? [...row.closedPollKeys] : []
  if (!keys.includes(pollKey)) keys.push(pollKey)
  db.update(app.liveSessions, row.id, { closedPollKeys: keys })
  return { ok: true }
}

export async function upsertPollVote(
  db: Db,
  sessionId: string,
  uid: string,
  args: { pollKey: string; optionIndex: number; optionCount: number },
): Promise<{ ok: true; warnings?: string[] } | { ok: false; error: string }> {
  const v = validatePollVote(args)
  if (!v.ok) return v
  // One vote row per voter+poll (found by query, not deterministic ID):
  // concurrent votes contend in one exclusive transaction, so the loser
  // retries and overwrites instead of duplicating. Re-votes update the row
  // in place: delete+insert in one exclusive transaction conflicts under
  // concurrency (the delete targets a row committed after the transaction
  // staged), while an update retries cleanly.
  try {
    await runExclusive(db, async (tx) => {
      const sessionRow = await tx.one(liveSessionById(sessionId))
      if (!sessionRow) throw new Error("Session not found.")
      const session = mapLiveSessionDoc(sessionRow.id, asRecord(sessionRow))
      if (session.presenterUid === uid) {
        throw new Error("Presenters cannot vote on their own polls.")
      }
      if (session.closedPollKeys.includes(args.pollKey)) {
        throw new Error("This poll is closed.")
      }
      const existing = await tx.one(pollVoteByVoter(sessionId, uid, args.pollKey))
      if (existing) {
        // Re-vote: overwrite atomically, no extra award.
        tx.update(app.pollVotes, existing.id, { optionIndex: args.optionIndex })
        return
      }
      tx.insert(app.pollVotes, {
        sessionId,
        uid,
        pollKey: args.pollKey,
        optionIndex: args.optionIndex,
      })
    })
  } catch (e) {
    return txError(e, "Could not record your vote.")
  }
  // Hygiene for legacy random-ID duplicates: the canonical vote is already
  // committed above, so extra rows can only be leftovers. Best-effort only.
  const warnings: string[] = []
  try {
    const dupes = await db.all(
      app.pollVotes.where({ sessionId, uid, pollKey: args.pollKey }),
    )
    const seen = new Set<string>()
    for (const d of dupes) {
      if (!seen.has(d.uid)) {
        seen.add(d.uid)
        continue
      }
      try {
        db.delete(app.pollVotes, d.id)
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
// shaped so the state flip commits in ONE small exclusive transaction, and
// the revealed snapshot fans out before the heavier award fan-out runs.
// Awards settle inside one exclusive transaction per round — never per-player
// round-trips — and dedupe by uid. Idempotence rides on the awardsSettled
// compare-and-set, so repeats report zero new awards.
// ---------------------------------------------------------------------------

/** Read fresh submissions and pay Kahoot speed points to each correct uid. */
async function awardCorrectSubmissions(
  db: Db,
  sessionId: string,
  questionKey: string,
  effectiveCorrect: number | null,
): Promise<{ awardedCount: number; warnings: string[] }> {
  if (effectiveCorrect == null) return { awardedCount: 0, warnings: [] }
  try {
    return await runExclusive(
      db,
      async (tx) => {
        const stateRow = await tx.one(questionStateByKey(sessionId, questionKey))
        const state = stateRow
          ? mapQuestionStateDoc(stateRow.id, asRecord(stateRow))
          : null
        const openedAtMs = state?.openedAtMs ?? null
        const durationMs =
          state?.deadlineMs != null && openedAtMs != null
            ? Math.max(0, state.deadlineMs - openedAtMs)
            : state?.durationSec != null && state.durationSec > 0
              ? state.durationSec * 1000
              : null

        const subs = await tx.all(submissionsBySession(sessionId, { questionKey }))
        const mapped = subs.map((d) => mapQuestionSubmissionDoc(d.id, asRecord(d)))
        // First correct submission per uid wins (duplicates should not exist).
        const byUid = new Map<string, (typeof mapped)[number]>()
        for (const s of mapped) {
          if (s.optionIndex !== effectiveCorrect) continue
          if (!s.uid) continue
          if (!byUid.has(s.uid)) byUid.set(s.uid, s)
        }
        if (byUid.size === 0) return { awardedCount: 0, warnings: [] as string[] }

        const players = await tx.all(playersBySession(sessionId))
        let awardedCount = 0
        const warnings: string[] = []
        for (const [uid, sub] of byUid) {
          const player = players.find((p) => p.uid === uid)
          if (!player) {
            warnings.push(`Could not award ${uid}: player not found.`)
            continue
          }
          const elapsedMs =
            sub.submittedAtMs != null && openedAtMs != null
              ? sub.submittedAtMs - openedAtMs
              : null
          const points = scoreKahootAnswer({
            correct: true,
            elapsedMs,
            durationMs,
          })
          if (points <= 0) continue
          tx.update(app.players, player.id, {
            playPoints: player.playPoints + points,
          })
          awardedCount++
        }
        return { awardedCount, warnings }
      },
      1,
    )
  } catch (e) {
    return {
      awardedCount: 0,
      warnings: [`Could not award points: ${e instanceof Error ? e.message : String(e)}`],
    }
  }
}

/**
 * Publish room-readable reveal aggregates for a question. Answer rows are
 * locked to owner+presenter, so the presenter publishes counts on reveal;
 * the audience renders these instead of anyone's submission rows.
 * Best-effort: failures are warnings, never thrown.
 */
export async function publishQuestionResult(
  db: Db,
  sessionId: string,
  questionKey: string,
  correctOptionIndex: number | null,
): Promise<{ warnings: string[] }> {
  try {
    const subs = await db.all(submissionsBySession(sessionId, { questionKey }))
    const mapped = subs.map((d) => mapQuestionSubmissionDoc(d.id, asRecord(d)))
    const maxIdx = mapped.reduce((m, s) => Math.max(m, s.optionIndex), -1)
    const counts = Array.from({ length: Math.max(maxIdx + 1, 1) }, () => 0)
    const voters = new Set<string>()
    for (const s of mapped) {
      if (s.optionIndex >= 0 && s.optionIndex < counts.length) {
        counts[s.optionIndex]! += 1
      }
      if (s.uid) voters.add(s.uid)
    }
    const existing = await db.one(resultByKey(sessionId, questionKey))
    if (existing) {
      db.update(app.questionResults, existing.id, {
        counts,
        answeredCount: voters.size,
        correctOptionIndex,
      })
    } else {
      db.insert(app.questionResults, {
        sessionId,
        questionKey,
        counts,
        answeredCount: voters.size,
        correctOptionIndex,
      })
    }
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
  db: Db,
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
  // Fast-path: one small query for OTHER open questions. Presenter auth plus
  // the revealed/idempotent checks run authoritatively inside the exclusive
  // transaction below, so a tap commits after 1 cheap query + 1 small commit.
  try {
    const openStates = (
      await db.all(app.questionStates.where({ sessionId, status: "open" }))
    ).map((d) => mapQuestionStateDoc(d.id, asRecord(d)))
    if (hasAnotherOpenQuestion(openStates, questionKey)) {
      return {
        ok: false,
        error: "Another question is already open. Stop it before starting a new one.",
      }
    }
  } catch (e) {
    return txError(e, "Could not start the question.")
  }
  const openedAtMs = Date.now()
  const deadlineMs = durationSec == null ? null : openedAtMs + durationSec * 1000
  try {
    await runExclusive(db, async (tx) => {
      const sessionRow = await tx.one(liveSessionById(sessionId))
      if (!sessionRow) throw new Error("Session not found.")
      const session = mapLiveSessionDoc(sessionRow.id, asRecord(sessionRow))
      if (session.presenterUid !== actorUid) {
        throw new Error("Only the presenter can do that.")
      }
      const openKey = readOpenQuestionKey(asRecord(sessionRow))
      if (openKey && openKey !== questionKey) {
        throw new Error("Another question is already open. Stop it before starting a new one.")
      }
      const stateRow = await tx.one(questionStateByKey(sessionId, questionKey))
      const status = stateRow
        ? (mapQuestionStateDoc(stateRow.id, asRecord(stateRow)).status as string)
        : "idle"
      if (status === "revealed") {
        throw new Error("This question has already been revealed.")
      }
      if (status === "open" && openKey === questionKey) return
      if (stateRow) {
        tx.update(app.questionStates, stateRow.id, {
          status: "open",
          openedAtMs,
          deadlineMs,
          durationSec,
          correctOptionIndex: correctOptionIndex ?? null,
          awardsSettled: false,
        })
      } else {
        tx.insert(app.questionStates, {
          sessionId,
          questionKey,
          status: "open",
          openedAtMs,
          deadlineMs,
          durationSec,
          correctOptionIndex: correctOptionIndex ?? null,
          awardsSettled: false,
        })
      }
      tx.update(app.liveSessions, sessionRow.id, { openQuestionKey: questionKey })
    })
  } catch (e) {
    return txError(e, "Could not start the question.")
  }
  return { ok: true }
}

export async function stopQuestion(
  db: Db,
  sessionId: string,
  actorUid: string,
  questionKey: string,
  correctOptionIndex?: number,
): Promise<
  | { ok: true; awardedCount: number; warnings?: string[] }
  | { ok: false; error: string }
> {
  // Phase 1 (claim): one tiny exclusive transaction — presenter check,
  // revealed flip, awardsSettled claim, openQuestionKey clear — so the
  // revealed snapshot fans out to every client before awards are computed.
  // Phase 2 (settle): fresh submission read + awards in one commit.
  // A correct answer that commits any time before the settle read is paid.
  // Idempotence rides on the awardsSettled compare-and-set, so repeats
  // report zero new awards.
  let effectiveCorrect: number | null = null
  let needsAwards = false
  let touchedReveal = false
  try {
    const claim = await runExclusive(
      db,
      async (tx): Promise<{
        needsAwards: boolean
        effective: number | null
        touched: boolean
      }> => {
        const sessionRow = await tx.one(liveSessionById(sessionId))
        if (!sessionRow) throw new Error("Session not found.")
        const session = mapLiveSessionDoc(sessionRow.id, asRecord(sessionRow))
        if (session.presenterUid !== actorUid) {
          throw new Error("Only the presenter can do that.")
        }
        const stateRow = await tx.one(questionStateByKey(sessionId, questionKey))
        if (!stateRow) {
          throw new Error("This question has not been started yet.")
        }
        const state = mapQuestionStateDoc(stateRow.id, asRecord(stateRow))
        const current = state.status
        const storedCorrect = state.correctOptionIndex
        const effective = correctOptionIndex ?? storedCorrect ?? null
        const settled = state.awardsSettled === true
        // Idempotent: an already-revealed + settled question pays nobody
        // twice. A revealed but unsettled question (audience closeExpired
        // flipped status without awards) settles below.
        if (current === "revealed" && settled) {
          return { needsAwards: false, effective, touched: false }
        }
        if (current === "revealed" && !settled && effective == null) {
          tx.update(app.questionStates, stateRow.id, { awardsSettled: true })
          return { needsAwards: false, effective, touched: true }
        }
        tx.update(app.questionStates, stateRow.id, {
          status: "revealed",
          awardsSettled: true,
        })
        if (readOpenQuestionKey(asRecord(sessionRow)) === questionKey) {
          tx.update(app.liveSessions, sessionRow.id, { openQuestionKey: "" })
        }
        return { needsAwards: effective != null, effective, touched: true }
      },
    )
    effectiveCorrect = claim.effective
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

  return warnings.length > 0 ? { ok: true, awardedCount, warnings } : { ok: true, awardedCount }
}

export async function expireQuestion(
  db: Db,
  sessionId: string,
  questionKey: string,
  nowMs: number = Date.now(),
  correctOptionIndexOverride?: number,
): Promise<
  | { ok: true; awardedCount: number; expired: boolean; warnings?: string[] }
  | { ok: false; error: string }
> {
  // Presenter-path auto-expiry: full reveal + awards + session cleanup.
  // Requires presenter permission for player/session writes. Audience
  // fallback is closeExpiredQuestion() below (status-only, any-client).
  // Idempotent: open->revealed once; revealed+settled repeats get
  // expired:false with zero new awards; revealed-but-unsettled (audience
  // closed) settles awards here.
  let awardedCount = 0
  let expired = false
  let effectiveCorrect: number | null | undefined
  const awardWarnings: string[] = []
  try {
    const claim = await runExclusive(
      db,
      async (tx): Promise<{
        didExpire: boolean
        needsAwards: boolean
        effective: number | null
      }> => {
        const stateRow = await tx.one(questionStateByKey(sessionId, questionKey))
        if (!stateRow) {
          throw new Error("This question has not been started yet.")
        }
        const state = mapQuestionStateDoc(stateRow.id, asRecord(stateRow))
        const settled = state.awardsSettled === true
        if (state.status === "revealed" && settled) {
          return { didExpire: false, needsAwards: false, effective: null }
        }
        if (state.status === "revealed" && !settled) {
          // Audience closed without awards — settle now without deadline check
          // (deadline already passed when it closed).
        } else {
          if (state.status !== "open") {
            throw new Error("This question is not open.")
          }
          if (state.deadlineMs == null || Number.isNaN(state.deadlineMs)) {
            throw new Error("This question has no deadline yet.")
          }
          if (nowMs < state.deadlineMs) {
            throw new Error("not-expired: deadline has not passed yet.")
          }
        }
        const correct = correctOptionIndexOverride ?? state.correctOptionIndex ?? null
        const sessionRow = await tx.one(liveSessionById(sessionId))
        tx.update(app.questionStates, stateRow.id, { status: "revealed", awardsSettled: true })
        if (sessionRow) {
          if (readOpenQuestionKey(asRecord(sessionRow)) === questionKey) {
            tx.update(app.liveSessions, sessionRow.id, { openQuestionKey: "" })
          }
        }
        return { didExpire: true, needsAwards: correct != null, effective: correct }
      },
    )
    expired = claim.didExpire
    effectiveCorrect = claim.effective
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

  return awardWarnings.length > 0
    ? { ok: true, awardedCount, expired, warnings: awardWarnings }
    : { ok: true, awardedCount, expired }
}

export async function closeExpiredQuestion(
  db: Db,
  sessionId: string,
  questionKey: string,
  nowMs: number = Date.now(),
): Promise<{ ok: true; closed: boolean } | { ok: false; error: string }> {
  // Audience fallback: any client may flip open->revealed once the stored
  // deadline has passed. Status-only (no awards, no session touch);
  // presenter settles awards via stopQuestion()/expireQuestion() which check
  // awardsSettled.
  try {
    const didClose = await runExclusive(db, async (tx): Promise<boolean> => {
      const stateRow = await tx.one(questionStateByKey(sessionId, questionKey))
      if (!stateRow) throw new Error("This question has not been started yet.")
      const state = mapQuestionStateDoc(stateRow.id, asRecord(stateRow))
      if (state.status === "revealed") return false
      if (state.status !== "open") throw new Error("This question is not open.")
      if (state.deadlineMs == null || Number.isNaN(state.deadlineMs)) {
        throw new Error("This question has no deadline yet.")
      }
      if (nowMs < state.deadlineMs) throw new Error("not-expired: deadline has not passed yet.")
      tx.update(app.questionStates, stateRow.id, { status: "revealed" })
      return true
    })
    return { ok: true, closed: didClose }
  } catch (e) {
    return txError(e, "Could not close the expired question.")
  }
}

// ---------------------------------------------------------------------------
// Presenter pacing: extend deadline + restart question. Both are
// presenter-only; deadlineMs stays authoritative — the countdown hooks derive
// from it, so a bump just moves the shared deadline. No schema change.
// ---------------------------------------------------------------------------

/**
 * Bump an open question's deadlineMs by extraSec (default +10s), clamped so
 * the total open time never exceeds MAX_QUESTION_DURATION_SEC from
 * openedAtMs. Status-only timer move: awards, submissions, and session state
 * are untouched, so the live countdown simply gains time.
 */
export async function extendQuestionDeadline(
  db: Db,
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
    const claimed = await runExclusive(
      db,
      async (tx): Promise<{ deadlineMs: number; clamped: boolean }> => {
        const sessionRow = await tx.one(liveSessionById(sessionId))
        if (!sessionRow) throw new Error("Session not found.")
        const session = mapLiveSessionDoc(sessionRow.id, asRecord(sessionRow))
        if (session.presenterUid !== actorUid) {
          throw new Error("Only the presenter can do that.")
        }
        const stateRow = await tx.one(questionStateByKey(sessionId, questionKey))
        if (!stateRow) {
          throw new Error("This question has not been started yet.")
        }
        const state = mapQuestionStateDoc(stateRow.id, asRecord(stateRow))
        if (state.status !== "open") {
          throw new Error("Only an open question can be extended.")
        }
        const computed = computeExtendedDeadline({
          openedAtMs: state.openedAtMs,
          deadlineMs: state.deadlineMs,
          extraSec,
        })
        if (!computed.ok) throw new Error(computed.error)
        // Narrow write: only deadlineMs moves, so the correct-option lock
        // and awardsSettled monotonicity are untouched. durationSec is
        // preserved intentionally (extend is a deadline bump, not a duration
        // change — restart reverts to the original duration).
        tx.update(app.questionStates, stateRow.id, {
          deadlineMs: computed.deadlineMs,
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
  db: Db,
  sessionId: string,
  actorUid: string,
  questionKey: string,
  durationSec: number,
): Promise<{ ok: true; deadlineMs: number } | { ok: false; error: string }> {
  if (!questionKey) return { ok: false, error: "Missing question." }
  const durationCheck = validateQuestionDuration(durationSec)
  if (!durationCheck.ok) return durationCheck
  try {
    const claimed = await runExclusive(db, async (tx): Promise<{ deadlineMs: number }> => {
      const sessionRow = await tx.one(liveSessionById(sessionId))
      if (!sessionRow) throw new Error("Session not found.")
      const session = mapLiveSessionDoc(sessionRow.id, asRecord(sessionRow))
      if (session.presenterUid !== actorUid) {
        throw new Error("Only the presenter can do that.")
      }
      const stateRow = await tx.one(questionStateByKey(sessionId, questionKey))
      if (!stateRow) {
        throw new Error("This question has not been started yet.")
      }
      const state = mapQuestionStateDoc(stateRow.id, asRecord(stateRow))
      if (state.status !== "open") {
        throw new Error("Only an open question can get a timer.")
      }
      if (state.deadlineMs != null) {
        throw new Error("This question already has a timer. Use +10s to add time.")
      }
      const openedAtMs = Date.now()
      const deadlineMs = openedAtMs + durationCheck.durationSec * 1000
      tx.update(app.questionStates, stateRow.id, {
        openedAtMs,
        deadlineMs,
        durationSec: durationCheck.durationSec,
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
 * previous answers so the (sessionId, uid, questionKey) answer slot is
 * reusable — otherwise re-submit would fail with "already answered". Stale
 * reveal aggregates for the key (questionResults) are
 * cleared too so the next reveal publishes fresh.
 */
export async function restartQuestion(
  db: Db,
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
  // Fast-path discovery (authority stays with the fresh reads in the
  // transaction / sequential writes below).
  let storedStatus: string | null
  let storedSettled: boolean
  let subIds: string[]
  let durationSec: number | null
  let correctOptionIndex: number | null
  try {
    const stateRow = await db.one(questionStateByKey(sessionId, questionKey))
    if (!stateRow) {
      return { ok: false, error: "This question has not been started yet." }
    }
    const stored = mapQuestionStateDoc(stateRow.id, asRecord(stateRow))
    storedStatus = stored.status
    storedSettled = stored.awardsSettled === true
    if (storedStatus !== "open" && storedStatus !== "revealed") {
      return { ok: false, error: "This question has not been started yet." }
    }
    const [openRows, subRows] = await Promise.all([
      db.all(app.questionStates.where({ sessionId, status: "open" })),
      db.all(submissionsBySession(sessionId, { questionKey })),
    ])
    const openStates = openRows.map((d) => mapQuestionStateDoc(d.id, asRecord(d)))
    if (hasAnotherOpenQuestion(openStates, questionKey)) {
      return {
        ok: false,
        error: "Another question is already open. Stop it before restarting this one.",
      }
    }
    const storedDuration = stored.durationSec
    const wantedDuration = opts?.durationSec ?? storedDuration
    if (wantedDuration == null) {
      durationSec = null
    } else {
      const durationCheck = validateQuestionDuration(wantedDuration)
      if (!durationCheck.ok) return durationCheck
      durationSec = durationCheck.durationSec
    }
    const storedCorrect = stored.correctOptionIndex
    if (opts?.correctOptionIndex != null) {
      if (
        !Number.isInteger(opts.correctOptionIndex) ||
        opts.correctOptionIndex < 0 ||
        opts.correctOptionIndex > 20
      ) {
        return { ok: false, error: "Invalid correct option." }
      }
      // The answer lock (no mid-question correct-option swaps) is enforced
      // here with a typed error instead of a permissions rejection.
      if (storedCorrect != null && opts.correctOptionIndex !== storedCorrect) {
        return { ok: false, error: "The correct answer is locked once set." }
      }
    }
    correctOptionIndex = opts?.correctOptionIndex ?? storedCorrect ?? null
    subIds = subRows.map((d) => d.id)
  } catch (e) {
    return txError(e, "Could not restart the question.")
  }

  const openedAtMs = Date.now()
  const deadlineMs = durationSec == null ? null : openedAtMs + durationSec * 1000

  // Open + unsettled: one atomic exclusive transaction — state reset,
  // stale-row deletes, and session re-point commit together, so no audience
  // submit can land in a gap and get stranded in the new round.
  if (storedStatus === "open" && !storedSettled) {
    try {
      const cleared = await runExclusive(db, async (tx): Promise<number> => {
        const sessionRow = await tx.one(liveSessionById(sessionId))
        if (!sessionRow) throw new Error("Session not found.")
        const session = mapLiveSessionDoc(sessionRow.id, asRecord(sessionRow))
        if (session.presenterUid !== actorUid) {
          throw new Error("Only the presenter can do that.")
        }
        const stateRow = await tx.one(questionStateByKey(sessionId, questionKey))
        if (!stateRow) {
          throw new Error("This question has not been started yet.")
        }
        const current = mapQuestionStateDoc(stateRow.id, asRecord(stateRow))
        if (current.status !== "open" || current.awardsSettled === true) {
          throw new Error("This question changed while restarting. Try again.")
        }
        for (const id of subIds) tx.delete(app.questionSubmissions, id)
        const resultRow = await tx.one(resultByKey(sessionId, questionKey))
        if (resultRow) tx.delete(app.questionResults, resultRow.id)
        tx.update(app.questionStates, stateRow.id, {
          openedAtMs,
          deadlineMs,
          durationSec,
          correctOptionIndex,
          awardsSettled: false,
        })
        tx.update(app.liveSessions, sessionRow.id, { openQuestionKey: questionKey })
        return subIds.length
      })
      return { ok: true, deadlineMs, clearedSubmissions: cleared }
    } catch (e) {
      return txError(e, "Could not restart the question.")
    }
  }

  // Revealed (or settled): replace the row. While revealed no submit can
  // land (submit requires status open), so clearing before the re-create
  // cannot strand a new-round answer.
  try {
    await db.transaction(async (tx) => {
      for (const id of subIds) tx.delete(app.questionSubmissions, id)
      const resultRow = await tx.one(resultByKey(sessionId, questionKey))
      if (resultRow) tx.delete(app.questionResults, resultRow.id)
    })
  } catch (e) {
    return txError(e, "Could not clear previous answers.")
  }
  try {
    const stateRow = await db.one(questionStateByKey(sessionId, questionKey))
    if (stateRow) db.delete(app.questionStates, stateRow.id)
    db.insert(app.questionStates, {
      sessionId,
      questionKey,
      status: "open",
      openedAtMs,
      deadlineMs,
      durationSec,
      correctOptionIndex,
      awardsSettled: false,
    })
  } catch (e) {
    return txError(e, "Could not restart the question.")
  }
  try {
    const row = await db.one(liveSessionById(sessionId))
    if (!row) throw new Error("Session not found.")
    db.update(app.liveSessions, row.id, { openQuestionKey: questionKey })
  } catch (e) {
    return txError(e, "Could not restart the question.")
  }
  return { ok: true, deadlineMs, clearedSubmissions: subIds.length }
}

export async function submitQuestionAnswer(
  db: Db,
  sessionId: string,
  uid: string,
  args: { questionKey: string; optionIndex: number; optionCount: number },
): Promise<{ ok: true } | { ok: false; error: string }> {
  const v = validatePollVote({ optionIndex: args.optionIndex, optionCount: args.optionCount })
  if (!v.ok) return v
  // One answer row per voter+question (found by query): concurrent
  // double-submits contend in one exclusive transaction, so the loser
  // retries, sees the existing answer, and fails typed.
  try {
    await runExclusive(db, async (tx) => {
      const sessionRow = await tx.one(liveSessionById(sessionId))
      if (!sessionRow) throw new Error("Session not found.")
      const session = mapLiveSessionDoc(sessionRow.id, asRecord(sessionRow))
      if (session.presenterUid === uid) {
        throw new Error("Presenters cannot answer their own questions.")
      }
      const stateRow = await tx.one(questionStateByKey(sessionId, args.questionKey))
      const status = stateRow
        ? mapQuestionStateDoc(stateRow.id, asRecord(stateRow)).status
        : "idle"
      if (status !== "open") {
        throw new Error("This question is not accepting answers right now.")
      }
      const existing = await tx.one(submissionByVoter(sessionId, uid, args.questionKey))
      if (existing) {
        throw new Error("You have already answered this question.")
      }
      tx.insert(app.questionSubmissions, {
        sessionId,
        uid,
        questionKey: args.questionKey,
        optionIndex: args.optionIndex,
        submittedAtMs: Date.now(),
      })
    })
  } catch (e) {
    return txError(e, "Could not submit your answer.")
  }
  return { ok: true }
}
