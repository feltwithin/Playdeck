import {
  collection,
  doc,
  type CollectionReference,
  type DocumentReference,
  type Firestore,
} from "firebase/firestore"

export function userDocRef(db: Firestore, uid: string) {
  return doc(db, "users", uid)
}

export function decksCollectionRef(db: Firestore, uid: string) {
  return collection(db, "users", uid, "decks")
}

export function deckDocRef(db: Firestore, uid: string, deckId: string) {
  return doc(db, "users", uid, "decks", deckId)
}

export function liveSessionRef(db: Firestore, sessionId: string) {
  return doc(db, "liveSessions", sessionId)
}

export function playersRef(db: Firestore, sessionId: string) {
  return collection(db, "liveSessions", sessionId, "players")
}

export function playerDocRef(db: Firestore, sessionId: string, uid: string) {
  return doc(db, "liveSessions", sessionId, "players", uid)
}

export function pollVotesRef(db: Firestore, sessionId: string) {
  return collection(db, "liveSessions", sessionId, "pollVotes")
}

export function questionStatesRef(db: Firestore, sessionId: string) {
  return collection(db, "liveSessions", sessionId, "questionStates")
}

export function questionStateDocRef(
  db: Firestore,
  sessionId: string,
  questionKey: string,
) {
  return doc(db, "liveSessions", sessionId, "questionStates", questionKey)
}

export function questionSubmissionsRef(db: Firestore, sessionId: string) {
  return collection(db, "liveSessions", sessionId, "questionSubmissions")
}

export function teamsRef(db: Firestore, sessionId: string) {
  return collection(db, "liveSessions", sessionId, "teams")
}

export function teamDocRef(db: Firestore, sessionId: string, teamId: string) {
  return doc(db, "liveSessions", sessionId, "teams", teamId)
}

export function teamPowerupsRef(
  db: Firestore,
  sessionId: string,
  teamId: string,
) {
  return collection(db, "liveSessions", sessionId, "teams", teamId, "powerups")
}

export function teamPrepRef(db: Firestore, sessionId: string) {
  return collection(db, "liveSessions", sessionId, "teamPrep")
}

export function teamPrepDocRef(
  db: Firestore,
  sessionId: string,
  teamId: string,
) {
  return doc(db, "liveSessions", sessionId, "teamPrep", teamId)
}

export function powerupSelectionsRef(db: Firestore, sessionId: string) {
  return collection(db, "liveSessions", sessionId, "powerupSelections")
}

export function powerupSelectionDocRef(
  db: Firestore,
  sessionId: string,
  pickerUid: string,
) {
  return doc(db, "liveSessions", sessionId, "powerupSelections", pickerUid)
}

export function roundSummariesRef(db: Firestore, sessionId: string) {
  return collection(db, "liveSessions", sessionId, "roundSummaries")
}

export function joinCodeDocRef(db: Firestore, code: string) {
  return doc(db, "joinCodes", code.toUpperCase())
}

export type { CollectionReference, DocumentReference }
