import type { OptimisticLocalStore } from "convex/browser"
import type { ConvexReactClient } from "convex/react"
import type { FunctionArgs } from "convex/server"

import { api } from "@/convex/_generated/api"
import type { Doc, Id } from "@/convex/_generated/dataModel"
import {
  INPUT_CORRECT_INDEX,
  INPUT_INCORRECT_INDEX,
  type QuestionBlock,
} from "@/features/decks/parse-slide-question"
import { nowIso } from "@/features/live/deck-mutations"
import { fieldsToLatex, type MathAnswer } from "@/features/math-input/answer"
import { gradeInput } from "@/features/math-input/math-equivalence"
import { toErrorMessage } from "@/features/live/mutation-errors"
import type {
  LiveSessionDoc,
  PlayerDoc,
  PollVoteDoc,
  QuestionResultDoc,
  QuestionStateDoc,
  QuestionSubmissionDoc,
} from "@/features/live/types"

export { toErrorMessage }

/**
 * Client wrappers around the Convex live-session functions.
 *
 * Signatures mirror the old Jazz-era mutations (minus the local-first
 * transaction machinery). Identity (`uid` / `actorUid`) is derived
 * server-side from the Clerk token, so the legacy identity arguments are
 * intentionally ignored here — call sites keep passing them during the
 * migration.
 */

type Db = ConvexReactClient | null

const NOT_CONNECTED = "Not connected."

function sessionId(id: string): Id<"liveSessions"> {
  return id as Id<"liveSessions">
}

// ---------------------------------------------------------------------------
// Mappers (Convex document -> plain UI types)
// ---------------------------------------------------------------------------

function mapPick(raw: unknown): LiveSessionDoc["pick"] {
  if (!raw || typeof raw !== "object") return null
  const { uid, drawnAtMs } = raw as { uid?: unknown; drawnAtMs?: unknown }
  return {
    uid: typeof uid === "string" ? uid : null,
    drawnAtMs: typeof drawnAtMs === "number" ? drawnAtMs : 0,
  }
}

export function mapLiveSessionDoc(
  id: string,
  data: Record<string, unknown>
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
      ? (data.closedPollKeys as unknown[]).filter(
          (x): x is string => typeof x === "string"
        )
      : [],
    openQuestionKey:
      typeof data.openQuestionKey === "string" &&
      data.openQuestionKey.length > 0
        ? data.openQuestionKey
        : null,
    joinCode:
      typeof data.joinCode === "string" && data.joinCode.length > 0
        ? data.joinCode
        : null,
    requireFullNames: data.requireFullNames === true,
    instantFeedback: data.instantFeedback === true,
    pick: mapPick(data.pick),
    createdAt: typeof data.createdAt === "string" ? data.createdAt : nowIso(),
    updatedAt: typeof data.updatedAt === "string" ? data.updatedAt : nowIso(),
  }
}

export function mapPlayerDoc(
  id: string,
  data: Record<string, unknown>
): PlayerDoc {
  return {
    id,
    uid: typeof data.uid === "string" ? data.uid : id,
    name: typeof data.name === "string" ? data.name : "Player",
    playPoints: typeof data.playPoints === "number" ? data.playPoints : 0,
  }
}

export function mapPollVoteDoc(
  id: string,
  data: Record<string, unknown>
): PollVoteDoc {
  return {
    id,
    uid: typeof data.uid === "string" ? data.uid : "",
    pollKey: typeof data.pollKey === "string" ? data.pollKey : "",
    optionIndex: typeof data.optionIndex === "number" ? data.optionIndex : 0,
  }
}

export function mapQuestionStateDoc(
  id: string,
  data: Record<string, unknown>
): QuestionStateDoc {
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
    revealedAtMs: numOrNull(data.revealedAtMs),
    correctOptionIndex:
      typeof optIdx === "number" && Number.isInteger(optIdx) ? optIdx : null,
    awardsSettled:
      typeof data.awardsSettled === "boolean" ? data.awardsSettled : null,
  }
}

export function mapQuestionSubmissionDoc(
  id: string,
  data: Record<string, unknown>
): QuestionSubmissionDoc {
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
    answerLatex: typeof data.answerLatex === "string" ? data.answerLatex : null,
  }
}

export function mapQuestionResultDoc(
  id: string,
  data: Record<string, unknown>
): QuestionResultDoc {
  const rawCounts = Array.isArray(data.counts) ? data.counts : []
  const optIdx = data.correctOptionIndex
  return {
    id,
    questionKey: typeof data.questionKey === "string" ? data.questionKey : id,
    counts: rawCounts.map((c) =>
      typeof c === "number" && Number.isFinite(c) && c >= 0 ? Math.floor(c) : 0
    ),
    answeredCount:
      typeof data.answeredCount === "number" &&
      Number.isFinite(data.answeredCount) &&
      data.answeredCount >= 0
        ? Math.floor(data.answeredCount)
        : 0,
    correctOptionIndex:
      typeof optIdx === "number" && Number.isInteger(optIdx) ? optIdx : null,
  }
}

// ---------------------------------------------------------------------------
// Session lifecycle
// ---------------------------------------------------------------------------

export async function goLive(
  db: Db,
  _presenterUid: string,
  deckId: string,
  deckTitle: string,
  markdown: string,
  slideCount: number,
  activeSlideIndex: number
): Promise<
  { ok: true; sessionId: string; code: string } | { ok: false; error: string }
> {
  if (!db) return { ok: false, error: NOT_CONNECTED }
  try {
    const result = await db.mutation(api.liveSessions.goLive, {
      deckId,
      deckTitle,
      markdown,
      slideCount,
      activeSlideIndex,
    })
    return { ok: true, sessionId: result.sessionId, code: result.code }
  } catch (e) {
    return {
      ok: false,
      error: toErrorMessage(e) ?? "Could not start the live session.",
    }
  }
}

export async function updateLiveSlideIndex(
  db: Db,
  sessionIdValue: string,
  index: number,
  slideCount: number
): Promise<void> {
  if (!db) return
  await db.mutation(
    api.liveSessions.updateSlideIndex,
    {
      sessionId: sessionId(sessionIdValue),
      index,
      slideCount,
    },
    { optimisticUpdate: optimisticSlideIndex }
  )
}

/** Move the cached session to the new slide on click. */
export function optimisticSlideIndex(
  store: OptimisticLocalStore,
  args: FunctionArgs<typeof api.liveSessions.updateSlideIndex>
): void {
  if (args.slideCount < 1) return
  const queryArgs = { sessionId: args.sessionId }
  const session = store.getQuery(api.liveSessions.getState, queryArgs)
  if (!session) return
  store.setQuery(api.liveSessions.getState, queryArgs, {
    ...session,
    // Same clamp as the server.
    activeSlideIndex: Math.min(Math.max(0, args.index), args.slideCount - 1),
  })
}

export async function replaceImportedLiveSlideSource(
  db: Db,
  sessionIdValue: string,
  markdown: string,
  fromSrc: string,
  toSrc: string
): Promise<boolean> {
  if (!db) return false
  return await db.mutation(api.liveSessions.replaceImportedSource, {
    sessionId: sessionId(sessionIdValue),
    markdown,
    fromSrc,
    toSrc,
  })
}

/** End a live session and free its join code. Explicit End / Exit only. */
export async function endLiveSession(
  db: Db,
  sessionIdValue: string
): Promise<void> {
  if (!db) return
  await db.mutation(api.liveSessions.end, {
    sessionId: sessionId(sessionIdValue),
  })
}

export async function setLobbyVisible(
  db: Db,
  sessionIdValue: string,
  _actorUid: string,
  visible: boolean
): Promise<void> {
  if (!db) return
  await db.mutation(api.liveSessions.setLobbyVisible, {
    sessionId: sessionId(sessionIdValue),
    visible,
  })
}

export async function changeSessionJoinCode(
  db: Db,
  sessionIdValue: string,
  _actorUid: string,
  newCode: string
): Promise<{ ok: true; code: string } | { ok: false; error: string }> {
  if (!db) return { ok: false, error: NOT_CONNECTED }
  try {
    const result = await db.mutation(api.liveSessions.changeJoinCode, {
      sessionId: sessionId(sessionIdValue),
      newCode,
    })
    return { ok: true, code: result.code }
  } catch (e) {
    return { ok: false, error: toErrorMessage(e) ?? "Could not change code" }
  }
}

/** Resolve a join code to a live (non-expired) session. */
export async function resolveJoinCode(
  db: Db,
  code: string
): Promise<{ ok: true; sessionId: string } | { ok: false; error: string }> {
  if (!db) return { ok: false, error: NOT_CONNECTED }
  try {
    const result = await db.query(api.liveSessions.resolveJoinCode, { code })
    if (!result) return { ok: false, error: "Not found" }
    return { ok: true, sessionId: result.sessionId }
  } catch (e) {
    return { ok: false, error: toErrorMessage(e) ?? "Not found" }
  }
}

// ---------------------------------------------------------------------------
// Players
// ---------------------------------------------------------------------------

export async function joinLiveSession(
  db: Db,
  sessionIdValue: string,
  _uid: string,
  name: string
): Promise<void> {
  if (!db) return
  await db.mutation(api.players.join, {
    sessionId: sessionId(sessionIdValue),
    name,
  })
}

export async function kickPlayer(
  db: Db,
  sessionIdValue: string,
  _actorUid: string,
  targetUid: string
): Promise<void> {
  if (!db) return
  await db.mutation(api.players.kick, {
    sessionId: sessionId(sessionIdValue),
    targetUid,
  })
}

// ---------------------------------------------------------------------------
// Polls
// ---------------------------------------------------------------------------

export async function closePoll(
  db: Db,
  sessionIdValue: string,
  _actorUid: string,
  pollKey: string
): Promise<{ ok: true } | { ok: false; error: string }> {
  if (!db) return { ok: false, error: NOT_CONNECTED }
  try {
    await db.mutation(api.polls.closePoll, {
      sessionId: sessionId(sessionIdValue),
      pollKey,
    })
    return { ok: true }
  } catch (e) {
    return { ok: false, error: toErrorMessage(e) ?? "Could not close the poll." }
  }
}

/**
 * Show the viewer's vote in every cached tally for this poll on click; the
 * server result replaces it (or rolls it back if the vote is refused).
 */
export function optimisticPollVote(
  store: OptimisticLocalStore,
  args: FunctionArgs<typeof api.polls.upsertVote>,
  uid: string
): void {
  for (const { args: queryArgs, value } of store.getAllQueries(
    api.polls.listVotes
  )) {
    if (value === undefined || queryArgs.sessionId !== args.sessionId) continue
    if (queryArgs.pollKey != null && queryArgs.pollKey !== args.pollKey) continue
    const mine = value.find(
      (row) => row.uid === uid && row.pollKey === args.pollKey
    )
    const next = mine
      ? value.map((row) =>
          row === mine ? { ...row, optionIndex: args.optionIndex } : row
        )
      : [
          ...value,
          {
            _id: `optimistic:${args.pollKey}` as Id<"pollVotes">,
            _creationTime: Date.now(),
            sessionId: args.sessionId,
            uid,
            pollKey: args.pollKey,
            optionIndex: args.optionIndex,
          },
        ]
    store.setQuery(api.polls.listVotes, queryArgs, next)
  }
}

/** Save a seen question slide into the student's "Saved" TakeAway for the deck. */
export async function saveQuestionToTakeaway(
  db: Db,
  sessionIdValue: string,
  args: { slideIndex: number; questionKey: string }
): Promise<{ ok: true } | { ok: false; error: string }> {
  if (!db) return { ok: false, error: NOT_CONNECTED }
  try {
    await db.mutation(api.savedTakeaways.saveQuestion, {
      sessionId: sessionId(sessionIdValue),
      slideIndex: args.slideIndex,
      questionKey: args.questionKey,
    })
    return { ok: true }
  } catch (e) {
    return { ok: false, error: toErrorMessage(e) ?? "Could not save this question." }
  }
}

export async function unsaveQuestionFromTakeaway(
  db: Db,
  sessionIdValue: string,
  questionKey: string
): Promise<{ ok: true } | { ok: false; error: string }> {
  if (!db) return { ok: false, error: NOT_CONNECTED }
  try {
    await db.mutation(api.savedTakeaways.unsaveQuestion, {
      sessionId: sessionId(sessionIdValue),
      questionKey,
    })
    return { ok: true }
  } catch (e) {
    return { ok: false, error: toErrorMessage(e) ?? "Could not remove this question." }
  }
}

export async function upsertPollVote(
  db: Db,
  sessionIdValue: string,
  uid: string,
  args: { pollKey: string; optionIndex: number; optionCount: number }
): Promise<{ ok: true; warnings?: string[] } | { ok: false; error: string }> {
  if (!db) return { ok: false, error: NOT_CONNECTED }
  try {
    await db.mutation(
      api.polls.upsertVote,
      {
        sessionId: sessionId(sessionIdValue),
        pollKey: args.pollKey,
        optionIndex: args.optionIndex,
        optionCount: args.optionCount,
      },
      {
        optimisticUpdate: (store, mutationArgs) =>
          optimisticPollVote(store, mutationArgs, uid),
      }
    )
    return { ok: true }
  } catch (e) {
    return { ok: false, error: toErrorMessage(e) ?? "Could not record your vote." }
  }
}

// ---------------------------------------------------------------------------
// Questions
// ---------------------------------------------------------------------------

type QuestionStateRow = Doc<"questionStates">

/** Rewrite one cached question state (inserting a placeholder if missing). */
function patchLocalQuestionState(
  store: OptimisticLocalStore,
  sessionIdValue: Id<"liveSessions">,
  questionKey: string,
  fields: Partial<QuestionStateRow>
): void {
  const args = { sessionId: sessionIdValue }
  const rows = store.getQuery(api.questions.listStates, args)
  if (rows === undefined) return
  const existing = rows.find((row) => row.questionKey === questionKey)
  const next: QuestionStateRow[] = existing
    ? rows.map((row) => (row === existing ? { ...row, ...fields } : row))
    : [
        ...rows,
        {
          _id: `optimistic:${questionKey}` as Id<"questionStates">,
          _creationTime: Date.now(),
          sessionId: sessionIdValue,
          questionKey,
          status: "open",
          ...fields,
        },
      ]
  store.setQuery(api.questions.listStates, args, next)
}

function patchLocalOpenQuestionKey(
  store: OptimisticLocalStore,
  sessionIdValue: Id<"liveSessions">,
  openQuestionKey: string | undefined
): void {
  const args = { sessionId: sessionIdValue }
  const session = store.getQuery(api.liveSessions.getState, args)
  if (!session) return
  store.setQuery(api.liveSessions.getState, args, {
    ...session,
    openQuestionKey,
  })
}

/** Show the question as open on click; the server result replaces it. */
export function optimisticStartQuestion(
  store: OptimisticLocalStore,
  args: FunctionArgs<typeof api.questions.start>
): void {
  const openedAtMs = Date.now()
  patchLocalQuestionState(store, args.sessionId, args.questionKey, {
    status: "open",
    openedAtMs,
    deadlineMs:
      args.durationSec != null
        ? openedAtMs + args.durationSec * 1000
        : undefined,
    durationSec: args.durationSec,
    correctOptionIndex: args.correctOptionIndex,
    awardsSettled: false,
    revealedAtMs: undefined,
  })
  patchLocalOpenQuestionKey(store, args.sessionId, args.questionKey)
}

/** Show the question as revealed on click; the server result replaces it. */
export function optimisticStopQuestion(
  store: OptimisticLocalStore,
  args: FunctionArgs<typeof api.questions.stop>
): void {
  const rows = store.getQuery(api.questions.listStates, {
    sessionId: args.sessionId,
  })
  const existing = rows?.find((row) => row.questionKey === args.questionKey)
  if (!existing) return
  patchLocalQuestionState(store, args.sessionId, args.questionKey, {
    status: "revealed",
    revealedAtMs: Date.now(),
    awardsSettled: true,
    ...(args.correctOptionIndex != null
      ? { correctOptionIndex: args.correctOptionIndex }
      : {}),
  })
  const session = store.getQuery(api.liveSessions.getState, {
    sessionId: args.sessionId,
  })
  if (session?.openQuestionKey === args.questionKey) {
    patchLocalOpenQuestionKey(store, args.sessionId, undefined)
  }
}

export async function startQuestion(
  db: Db,
  sessionIdValue: string,
  _actorUid: string,
  questionKey: string,
  opts?: { durationSec?: number; correctOptionIndex?: number }
): Promise<{ ok: true } | { ok: false; error: string }> {
  if (!db) return { ok: false, error: NOT_CONNECTED }
  try {
    await db.mutation(
      api.questions.start,
      {
        sessionId: sessionId(sessionIdValue),
        questionKey,
        durationSec: opts?.durationSec,
        correctOptionIndex: opts?.correctOptionIndex,
      },
      { optimisticUpdate: optimisticStartQuestion }
    )
    return { ok: true }
  } catch (e) {
    return {
      ok: false,
      error: toErrorMessage(e) ?? "Could not start the question.",
    }
  }
}

export async function stopQuestion(
  db: Db,
  sessionIdValue: string,
  _actorUid: string,
  questionKey: string,
  correctOptionIndex?: number
): Promise<
  | { ok: true; awardedCount: number; warnings?: string[] }
  | { ok: false; error: string }
> {
  if (!db) return { ok: false, error: NOT_CONNECTED }
  try {
    const result = await db.mutation(
      api.questions.stop,
      {
        sessionId: sessionId(sessionIdValue),
        questionKey,
        correctOptionIndex,
      },
      { optimisticUpdate: optimisticStopQuestion }
    )
    return { ok: true, awardedCount: result.awardedCount }
  } catch (e) {
    return { ok: false, error: toErrorMessage(e) ?? "Could not stop the question." }
  }
}

export async function expireQuestion(
  db: Db,
  sessionIdValue: string,
  questionKey: string,
  _nowMs: number = Date.now(),
  correctOptionIndexOverride?: number
): Promise<
  | { ok: true; awardedCount: number; expired: boolean; warnings?: string[] }
  | { ok: false; error: string }
> {
  if (!db) return { ok: false, error: NOT_CONNECTED }
  try {
    const result = await db.mutation(api.questions.expire, {
      sessionId: sessionId(sessionIdValue),
      questionKey,
      correctOptionIndex: correctOptionIndexOverride,
    })
    return {
      ok: true,
      awardedCount: result.awardedCount,
      expired: result.expired,
    }
  } catch (e) {
    return {
      ok: false,
      error: toErrorMessage(e) ?? "Could not expire the question.",
    }
  }
}

export async function closeExpiredQuestion(
  db: Db,
  sessionIdValue: string,
  questionKey: string,
  _nowMs: number = Date.now()
): Promise<{ ok: true; closed: boolean } | { ok: false; error: string }> {
  if (!db) return { ok: false, error: NOT_CONNECTED }
  try {
    const result = await db.mutation(api.questions.closeExpired, {
      sessionId: sessionId(sessionIdValue),
      questionKey,
    })
    return { ok: true, closed: result.closed }
  } catch (e) {
    return {
      ok: false,
      error: toErrorMessage(e) ?? "Could not close the expired question.",
    }
  }
}

export async function extendQuestionDeadline(
  db: Db,
  sessionIdValue: string,
  _actorUid: string,
  questionKey: string,
  extraSec: number = 10
): Promise<
  | { ok: true; deadlineMs: number; clamped: boolean }
  | { ok: false; error: string }
> {
  if (!db) return { ok: false, error: NOT_CONNECTED }
  try {
    const result = await db.mutation(api.questions.extendDeadline, {
      sessionId: sessionId(sessionIdValue),
      questionKey,
      extraSec,
    })
    return {
      ok: true,
      deadlineMs: result.deadlineMs,
      clamped: result.clamped,
    }
  } catch (e) {
    return {
      ok: false,
      error: toErrorMessage(e) ?? "Could not extend the question.",
    }
  }
}

export async function setQuestionDeadline(
  db: Db,
  sessionIdValue: string,
  _actorUid: string,
  questionKey: string,
  durationSec: number
): Promise<{ ok: true; deadlineMs: number } | { ok: false; error: string }> {
  if (!db) return { ok: false, error: NOT_CONNECTED }
  try {
    const result = await db.mutation(api.questions.setDeadline, {
      sessionId: sessionId(sessionIdValue),
      questionKey,
      durationSec,
    })
    return { ok: true, deadlineMs: result.deadlineMs }
  } catch (e) {
    return {
      ok: false,
      error: toErrorMessage(e) ?? "Could not set the question timer.",
    }
  }
}

export async function restartQuestion(
  db: Db,
  sessionIdValue: string,
  _actorUid: string,
  questionKey: string,
  opts?: { durationSec?: number; correctOptionIndex?: number }
): Promise<
  | { ok: true; deadlineMs: number | null; clearedSubmissions: number }
  | { ok: false; error: string }
> {
  if (!db) return { ok: false, error: NOT_CONNECTED }
  try {
    const result = await db.mutation(api.questions.restart, {
      sessionId: sessionId(sessionIdValue),
      questionKey,
      durationSec: opts?.durationSec,
      correctOptionIndex: opts?.correctOptionIndex,
    })
    return {
      ok: true,
      deadlineMs: result.deadlineMs ?? null,
      clearedSubmissions: result.clearedSubmissions,
    }
  } catch (e) {
    return {
      ok: false,
      error: toErrorMessage(e) ?? "Could not restart the question.",
    }
  }
}

/**
 * Show the viewer's answer as submitted on click; the server result
 * replaces it (or rolls it back if the answer is refused).
 */
export function optimisticSubmitAnswer(
  store: OptimisticLocalStore,
  args: FunctionArgs<typeof api.questions.submit>,
  uid: string
): void {
  for (const { args: queryArgs, value } of store.getAllQueries(
    api.questions.listSubmissions
  )) {
    if (value === undefined || queryArgs.sessionId !== args.sessionId) continue
    if (queryArgs.questionKey != null && queryArgs.questionKey !== args.questionKey) {
      continue
    }
    if (value.some((row) => row.uid === uid && row.questionKey === args.questionKey)) {
      continue
    }
    store.setQuery(api.questions.listSubmissions, queryArgs, [
      {
        _id: `optimistic:${args.questionKey}` as Id<"questionSubmissions">,
        _creationTime: Date.now(),
        sessionId: args.sessionId,
        uid,
        questionKey: args.questionKey,
        optionIndex: args.optionIndex,
        submittedAtMs: Date.now(),
        ...(args.answerLatex != null ? { answerLatex: args.answerLatex } : {}),
      },
      ...value,
    ])
  }
}

export async function submitQuestionAnswer(
  db: Db,
  sessionIdValue: string,
  uid: string,
  args: {
    questionKey: string
    optionIndex: number
    optionCount: number
    /** Typed-answer questions: the LaTeX the student entered. */
    answerLatex?: string
  }
): Promise<{ ok: true } | { ok: false; error: string }> {
  if (!db) return { ok: false, error: NOT_CONNECTED }
  try {
    await db.mutation(
      api.questions.submit,
      {
        sessionId: sessionId(sessionIdValue),
        questionKey: args.questionKey,
        optionIndex: args.optionIndex,
        optionCount: args.optionCount,
        ...(args.answerLatex != null ? { answerLatex: args.answerLatex } : {}),
      },
      {
        optimisticUpdate: (store, mutationArgs) =>
          optimisticSubmitAnswer(store, mutationArgs, uid),
      }
    )
    return { ok: true }
  } catch (e) {
    return {
      ok: false,
      error: toErrorMessage(e) ?? "Could not submit your answer.",
    }
  }
}

/**
 * Typed-answer questions: grade on this device (Compute Engine is
 * client-only), then submit the outcome as option 0/1 with the LaTeX.
 */
export async function submitTypedQuestionAnswer(
  db: Db,
  sessionIdValue: string,
  uid: string,
  question: Pick<QuestionBlock, "questionKey" | "options" | "input">,
  responses: MathAnswer[]
): Promise<{ ok: true } | { ok: false; error: string }> {
  if (!question.input) {
    return { ok: false, error: "This question takes a typed answer." }
  }
  const graded = await gradeTypedQuestionResponse(question.input, responses)
  return await submitQuestionAnswer(db, sessionIdValue, uid, {
    questionKey: question.questionKey,
    optionIndex: graded.optionIndex,
    optionCount: question.options.length,
    answerLatex: graded.answerLatex,
  })
}

/**
 * Grade a typed answer on this device and map it to the synthetic
 * Correct/Incorrect option. Grading failures count as incorrect.
 */
export async function gradeTypedQuestionResponse(
  input: NonNullable<QuestionBlock["input"]>,
  responses: MathAnswer[]
): Promise<{ optionIndex: number; answerLatex: string }> {
  let correct = false
  try {
    correct = (await gradeInput(input, responses)) === "correct"
  } catch {
    correct = false
  }
  return {
    optionIndex: correct ? INPUT_CORRECT_INDEX : INPUT_INCORRECT_INDEX,
    answerLatex: fieldsToLatex(input, responses),
  }
}
