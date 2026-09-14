import {
  addDoc,
  arrayUnion,
  deleteDoc,
  getDoc,
  getDocs,
  increment,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
  type Firestore,
} from "firebase/firestore"

import { nowIso } from "@/features/firestore/deck-mutations"
import {
  liveSessionRef,
  playerDocRef,
  playersRef,
  pollVotesRef,
  powerupSelectionDocRef,
  powerupSelectionsRef,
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
  desiredTeamIds,
  hasAnotherOpenQuestion,
  isPowerupTypeTakenByTeammate,
  STACKABLE_POWERUP_TYPES,
  teamJoinLimit,
  validatePollVote,
} from "@/features/firestore/live-session-state"
import type {
  BattlePhase,
  LiveSessionDoc,
  PlayerDoc,
  PollVoteDoc,
  PowerupDoc,
  PowerupSelectionDoc,
  PowerupType,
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
  return {
    id,
    questionKey: typeof data.questionKey === "string" ? data.questionKey : id,
    status: status === "open" || status === "revealed" ? status : "idle",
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
    hp: typeof data.hp === "number" ? data.hp : 10,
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
  await deleteDoc(playerDocRef(db, sessionId, targetUid))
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
): Promise<{ ok: true } | { ok: false; error: string }> {
  const session = await readSession(db, sessionId)
  if (!session) return { ok: false, error: "Session not found." }
  if (session.presenterUid === uid) {
    return { ok: false, error: "Presenters cannot vote on their own polls." }
  }
  if (session.closedPollKeys.includes(args.pollKey)) {
    return { ok: false, error: "This poll is closed." }
  }
  const v = validatePollVote(args)
  if (!v.ok) return v

  const existing = await getDocs(
    query(
      pollVotesRef(db, sessionId),
      where("uid", "==", uid),
      where("pollKey", "==", args.pollKey),
    ),
  )
  const batch = writeBatch(db)
  const didVote = !existing.empty
  for (const d of existing.docs) {
    batch.delete(d.ref)
  }
  const { collection: col } = await import("firebase/firestore")
  const newRef = (await import("firebase/firestore")).doc(col(db, `liveSessions/${sessionId}/pollVotes`))
  batch.set(newRef, {
    uid,
    pollKey: args.pollKey,
    optionIndex: args.optionIndex,
    createdAt: serverTimestamp(),
  })
  await batch.commit()
  if (!didVote) {
    await awardPlayPoints(db, sessionId, uid, 10).catch(() => {})
  }
  return { ok: true }
}

// ---------------------------------------------------------------------------
// Questions
// ---------------------------------------------------------------------------

export async function startQuestion(
  db: Firestore,
  sessionId: string,
  actorUid: string,
  questionKey: string,
): Promise<{ ok: true } | { ok: false; error: string }> {
  const r = await requirePresenter(db, sessionId, actorUid)
  if (!r.ok) return r
  const statesSnap = await getDocs(questionStatesRef(db, sessionId))
  const states = statesSnap.docs.map((d) =>
    mapQuestionStateDoc(d.id, d.data() as Record<string, unknown>),
  )
  if (hasAnotherOpenQuestion(states, questionKey)) {
    return {
      ok: false,
      error: "Another question is already open. Stop it before starting a new one.",
    }
  }
  const existing = states.find((s) => s.questionKey === questionKey)
  if (existing?.status === "revealed") {
    return { ok: false, error: "This question has already been revealed." }
  }
  await setDoc(
    questionStateDocRef(db, sessionId, questionKey),
    { questionKey, status: "open", updatedAt: serverTimestamp() },
    { merge: true },
  )
  if (r.session.gamePhase === "battle_royale") {
    await updateDoc(liveSessionRef(db, sessionId), {
      battlePhase: "question_active",
      battleQuestionKey: questionKey,
    })
  }
  return { ok: true }
}

export async function stopQuestion(
  db: Firestore,
  sessionId: string,
  actorUid: string,
  questionKey: string,
  correctOptionIndex?: number,
): Promise<{ ok: true } | { ok: false; error: string }> {
  const r = await requirePresenter(db, sessionId, actorUid)
  if (!r.ok) return r
  const stateSnap = await getDoc(questionStateDocRef(db, sessionId, questionKey))
  if (!stateSnap.exists()) {
    return { ok: false, error: "This question has not been started yet." }
  }
  const current = (stateSnap.data() as Record<string, unknown>).status
  if (current === "revealed") return { ok: true }
  await updateDoc(questionStateDocRef(db, sessionId, questionKey), {
    status: "revealed",
  })

  if (correctOptionIndex != null) {
    const subsSnap = await getDocs(
      query(questionSubmissionsRef(db, sessionId), where("questionKey", "==", questionKey)),
    )
    const subs = subsSnap.docs.map((d) =>
      mapQuestionSubmissionDoc(d.id, d.data() as Record<string, unknown>),
    )
    const batch = writeBatch(db)
    for (const s of subs) {
      if (s.optionIndex === correctOptionIndex) {
        batch.update(playerDocRef(db, sessionId, s.uid), {
          playPoints: increment(20),
        })
      }
    }
    await batch.commit().catch(() => {})

    if (r.session.gamePhase === "battle_royale") {
      await resolveBattleRound(db, sessionId, questionKey, correctOptionIndex).catch(() => {})
    }
  }
  return { ok: true }
}

export async function submitQuestionAnswer(
  db: Firestore,
  sessionId: string,
  uid: string,
  args: { questionKey: string; optionIndex: number; optionCount: number },
): Promise<{ ok: true } | { ok: false; error: string }> {
  const session = await readSession(db, sessionId)
  if (!session) return { ok: false, error: "Session not found." }
  if (session.presenterUid === uid) {
    return { ok: false, error: "Presenters cannot answer their own questions." }
  }
  const stateSnap = await getDoc(questionStateDocRef(db, sessionId, args.questionKey))
  const status = stateSnap.exists()
    ? ((stateSnap.data() as Record<string, unknown>).status as string)
    : "idle"
  if (status !== "open") {
    return { ok: false, error: "This question is not accepting answers right now." }
  }
  const v = validatePollVote({ optionIndex: args.optionIndex, optionCount: args.optionCount })
  if (!v.ok) return v
  const existing = await getDocs(
    query(
      questionSubmissionsRef(db, sessionId),
      where("uid", "==", uid),
      where("questionKey", "==", args.questionKey),
    ),
  )
  if (!existing.empty) {
    return { ok: false, error: "You have already answered this question." }
  }
  await addDoc(questionSubmissionsRef(db, sessionId), {
    uid,
    questionKey: args.questionKey,
    optionIndex: args.optionIndex,
    createdAt: serverTimestamp(),
  })
  await awardPlayPoints(db, sessionId, uid, 10).catch(() => {})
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

  const [teamsSnap, playersSnap, prepSnap] = await Promise.all([
    getDocs(teamsRef(db, sessionId)),
    getDocs(playersRef(db, sessionId)),
    getDocs(teamPrepRef(db, sessionId)),
  ])

  const batch = writeBatch(db)
  for (let i = 0; i < count; i++) {
    const teamId = wanted[i]!
    batch.set(
      teamDocRef(db, sessionId, teamId),
      {
        teamId,
        name: TEAM_NAMES[i],
        color: TEAM_COLORS[i],
        hp: 10,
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
  await updateDoc(playerDocRef(db, sessionId, uid), { teamId })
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
    batch.update(d.ref, { hp: 10, status: "active", bankedPlayPoints: teamPoints })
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

export async function purchasePowerup(
  db: Firestore,
  sessionId: string,
  uid: string,
  teamId: string,
  powerupType: PowerupType,
  cost: number,
): Promise<{ ok: true } | { ok: false; error: string }> {
  const session = await readSession(db, sessionId)
  if (!session) return { ok: false, error: "Session not found." }
  if (session.gamePhase !== "store" && session.gamePhase !== "playing" && session.gamePhase !== "battle_royale") {
    return { ok: false, error: "Purchases are not available right now." }
  }
  const playerSnap = await getDoc(playerDocRef(db, sessionId, uid))
  if (!playerSnap.exists()) return { ok: false, error: "Join the session first." }
  const player = mapPlayerDoc(playerSnap.id, playerSnap.data() as Record<string, unknown>)
  if (player.teamId !== teamId) return { ok: false, error: "That is not your team." }
  if (player.playPoints < cost) return { ok: false, error: "Not enough PlayPoints." }
  const batch = writeBatch(db)
  batch.update(playerDocRef(db, sessionId, uid), { playPoints: increment(-cost) })
  const { collection: col, doc: docFn } = await import("firebase/firestore")
  const powerupRef = docFn(col(db, `liveSessions/${sessionId}/teams/${teamId}/powerups`))
  batch.set(powerupRef, {
    type: powerupType,
    ownerUid: uid,
    isUsed: false,
    createdAt: serverTimestamp(),
  })
  await batch.commit()
  return { ok: true }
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

export async function resetBattleTargetSelection(
  db: Firestore,
  sessionId: string,
  actorUid: string,
): Promise<void> {
  const r = await requirePresenter(db, sessionId, actorUid)
  if (!r.ok) return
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
  await deleteDoc(powerupSelectionDocRef(db, sessionId, uid)).catch(() => {})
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

// ---------------------------------------------------------------------------
// Battle resolution (presenter, on stopQuestion)
// ---------------------------------------------------------------------------

async function resolveBattleRound(
  db: Firestore,
  sessionId: string,
  questionKey: string,
  correctOptionIndex: number,
): Promise<void> {
  const [teamsSnap, playersSnap, subsSnap, prepSnap, selSnap] = await Promise.all([
    getDocs(teamsRef(db, sessionId)),
    getDocs(playersRef(db, sessionId)),
    getDocs(query(questionSubmissionsRef(db, sessionId), where("questionKey", "==", questionKey))),
    getDocs(teamPrepRef(db, sessionId)),
    getDocs(powerupSelectionsRef(db, sessionId)),
  ])
  const teams = teamsSnap.docs.map((d) => ({ ref: d.ref, ...mapTeamDoc(d.id, d.data() as Record<string, unknown>) }))
  const players = playersSnap.docs.map((d) => mapPlayerDoc(d.id, d.data() as Record<string, unknown>))
  const subs = subsSnap.docs.map((d) => mapQuestionSubmissionDoc(d.id, d.data() as Record<string, unknown>))
  const prep = prepSnap.docs.map((d) => mapTeamPrepDoc(d.id, d.data() as Record<string, unknown>))
  const selections = selSnap.docs.map((d) => mapPowerupSelectionDoc(d.id, d.data() as Record<string, unknown>))

  const targets: Record<string, string> = {}
  for (const row of prep) {
    if (row.targetTeamId) targets[row.teamId] = row.targetTeamId
  }

  const subByUid = new Map<string, QuestionSubmissionDoc>()
  for (const s of subs) {
    if (!subByUid.has(s.uid)) subByUid.set(s.uid, s)
  }

  const pass = new Map<string, boolean>()
  const perfect = new Map<string, boolean>()
  const pct = new Map<string, number>()
  for (const t of teams) {
    if (t.hp <= 0) {
      pass.set(t.teamId, false)
      perfect.set(t.teamId, false)
      continue
    }
    const members = players.filter((p) => p.teamId === t.teamId)
    if (members.length === 0) {
      pass.set(t.teamId, false)
      perfect.set(t.teamId, false)
      continue
    }
    let correct = 0
    for (const m of members) {
      const s = subByUid.get(m.uid)
      if (s && s.optionIndex === correctOptionIndex) correct++
    }
    const ratio = correct / members.length
    pass.set(t.teamId, ratio > 0.85)
    perfect.set(t.teamId, ratio === 1)
    pct.set(t.teamId, Math.round(ratio * 100))
  }

  const confirmed = selections.filter((s) => s.status === "confirmed")
  const seenNonStackable = new Set<string>()
  const rows: PowerupSelectionDoc[] = []
  for (const s of confirmed) {
    if (!STACKABLE_POWERUP_TYPES.has(s.powerupType)) {
      const key = `${s.teamId}:${s.powerupType}`
      if (seenNonStackable.has(key)) continue
      seenNonStackable.add(key)
    }
    rows.push(s)
  }

  const multFor = (teamId: string): number => {
    let m = 1
    const isPerfect = perfect.get(teamId) ?? false
    for (const r of rows) {
      if (r.teamId !== teamId) continue
      if (r.powerupType === "double_damage") m = Math.max(m, 2)
      if (r.powerupType === "critical_hit" && isPerfect) m = Math.max(m, 3)
    }
    return m
  }
  const shieldsFor = (teamId: string): number =>
    rows.filter((r) => r.teamId === teamId && r.powerupType === "shield").length
  const hasDeflect = (teamId: string): boolean =>
    rows.some((r) => r.teamId === teamId && r.powerupType === "deflect")

  const attackDamage = new Map<string, number>()
  for (const t of teams) {
    if (t.hp <= 0) continue
    if (!pass.get(t.teamId)) continue
    if (!targets[t.teamId]) continue
    attackDamage.set(t.teamId, multFor(t.teamId))
  }

  const rawIncoming = new Map<string, number>()
  for (const [attackerId, dmg] of attackDamage) {
    const tid = targets[attackerId]
    if (!tid) continue
    rawIncoming.set(tid, (rawIncoming.get(tid) ?? 0) + dmg)
  }

  const hpBefore = new Map(teams.map((t) => [t.teamId, t.hp]))
  const hpAfter = new Map(hpBefore)
  const deflectBack = new Map<string, number>()

  for (const [targetId, rawTotal] of rawIncoming) {
    const incoming = Math.max(0, rawTotal - shieldsFor(targetId))
    if (hasDeflect(targetId) && rawTotal > 0) {
      for (const [attackerId, dmg] of attackDamage) {
        if (targets[attackerId] !== targetId) continue
        const share = Math.round((dmg / rawTotal) * incoming)
        deflectBack.set(attackerId, (deflectBack.get(attackerId) ?? 0) + share)
      }
    } else {
      hpAfter.set(targetId, Math.max(0, (hpAfter.get(targetId) ?? 0) - incoming))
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

  const teamById = new Map(teams.map((t) => [t.teamId, t]))
  const batch = writeBatch(db)
  for (const t of teams) {
    const after = hpAfter.get(t.teamId) ?? t.hp
    if (after !== t.hp) {
      batch.update(t.ref, { hp: after, status: after === 0 ? "downed" : "active" })
    } else if (after === 0 && t.status !== "downed") {
      batch.update(t.ref, { status: "downed" })
    }
  }
  // Mark used powerups
  for (const r of rows) {
    const powerupsSnap = await getDocs(
      query(
        teamPowerupsRef(db, sessionId, r.teamId),
        where("ownerUid", "==", r.pickerUid),
        where("type", "==", r.powerupType),
        where("isUsed", "==", false),
      ),
    )
    const first = powerupsSnap.docs[0]
    if (first) batch.update(first.ref, { isUsed: true })
  }
  batch.update(liveSessionRef(db, sessionId), { battlePhase: "results", battleQuestionKey: questionKey })

  const entries = teams
    .filter((t) => (hpBefore.get(t.teamId) ?? 0) > 0)
    .map((t) => {
      const targetId = targets[t.teamId] ?? ""
      const targetTeam = targetId ? teamById.get(targetId) : undefined
      return {
        attackerTeamId: t.teamId,
        targetTeamId: targetId,
        attackerName: t.name,
        targetName: targetTeam?.name ?? (targetId ? "Unknown" : "—"),
        wasCorrect: pass.get(t.teamId) ?? false,
        attackerCorrectPercentage: pct.get(t.teamId) ?? 0,
        damage: pass.get(t.teamId) && targetId ? (attackDamage.get(t.teamId) ?? 0) : 0,
        targetHpBefore: targetId ? (hpBefore.get(targetId) ?? 0) : 0,
        targetHpAfter: targetId ? (hpAfter.get(targetId) ?? 0) : 0,
        targetDowned: targetId ? (hpAfter.get(targetId) ?? 0) === 0 : false,
      }
    })
  const { collection: col, doc: docFn } = await import("firebase/firestore")
  const summaryRef = docFn(col(db, `liveSessions/${sessionId}/roundSummaries`))
  batch.set(summaryRef, { questionKey, entries, createdAt: serverTimestamp() })
  await batch.commit()

  void questionStatesRef
  void roundSummariesRef
}
