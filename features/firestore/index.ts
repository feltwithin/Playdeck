export { FirebaseAuthProvider, useAuthUser, useDisplayName } from "./auth-provider"
export { getFirebaseApp, getFirebaseAuth, getFirebaseDb, isFirebaseConfigured } from "./firebase-app"
export * from "./types"
export {
  aggregatePollCounts,
  aggregateQuestionCounts,
  countQuestionAnswers,
  getBattleLockedMap,
  getBattleTargetsMap,
  hasAnotherOpenQuestion,
  isPollClosed,
  myPollVote,
  myQuestionAnswer,
  questionStatus,
  useMyPollVote,
  usePollTally,
  useQuestionTally,
} from "./live-session-state"
