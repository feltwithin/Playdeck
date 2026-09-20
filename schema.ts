import { schema as s } from "jazz-tools"

/**
 * PlayDeck data model on Jazz v2 (local-first relational tables).
 *
 * - Flat tables keyed by `sessionId`. There are no server-side joins;
 *   clients subscribe per table and join in memory.
 * - Jazz row IDs are UUIDs. One-per-user invariants (votes, submissions,
 *   players) are enforced with `db.exclusiveTransaction` read-then-write
 *   instead of deterministic IDs.
 * - Millisecond timestamps are plain `int` columns (SQLite INTEGER is 64-bit).
 * - `slides`, `closedPollKeys`, `counts` are JSON/array columns;
 *   structural validation lives in TypeScript (mutations).
 */
const schema = {
  decks: s.table({
    ownerId: s.uuid(),
    title: s.string(),
    /** Raw lesson markdown — the source of truth. Slides are derived on read. */
    markdown: s.string().optional(),
    updatedAt: s.string(),
    createdAt: s.string().optional(),
  }),

  liveSessions: s.table({
    presenterId: s.uuid(),
    /** Deck this session was started from (snapshot; not a FK — survives deck edits). */
    deckId: s.uuid(),
    deckTitle: s.string(),
    markdown: s.string(),
    activeSlideIndex: s.int(),
    status: s.enum("live", "ended"),
    isLobbyVisible: s.boolean(),
    closedPollKeys: s.array(s.string()),
    /** Internal compare-and-set guard: at most one open question per session. */
    openQuestionKey: s.string().optional(),
    /** Short human join code. Source of truth; capability for /join. */
    joinCode: s.string().optional(),
    createdAt: s.string(),
    updatedAt: s.string(),
  }),

  players: s.table({
    sessionId: s.ref("liveSessions"),
    /** Jazz account ID of the guest/presenter who owns this row. */
    uid: s.uuid(),
    name: s.string(),
    playPoints: s.int(),
  }),

  pollVotes: s.table({
    sessionId: s.ref("liveSessions"),
    uid: s.uuid(),
    pollKey: s.string(),
    optionIndex: s.int(),
  }),

  questionStates: s.table({
    sessionId: s.ref("liveSessions"),
    questionKey: s.string(),
    status: s.enum("idle", "open", "revealed"),
    openedAtMs: s.float().optional(),
    deadlineMs: s.float().optional(),
    durationSec: s.int().optional(),
    correctOptionIndex: s.int().optional(),
    awardsSettled: s.boolean().optional(),
  }),

  questionSubmissions: s.table({
    sessionId: s.ref("liveSessions"),
    uid: s.uuid(),
    questionKey: s.string(),
    optionIndex: s.int(),
    /** Client clock at submit; used for Kahoot speed scoring on reveal. */
    submittedAtMs: s.float().optional(),
  }),

  questionResults: s.table({
    sessionId: s.ref("liveSessions"),
    questionKey: s.string(),
    counts: s.array(s.int()),
    answeredCount: s.int(),
    correctOptionIndex: s.int().optional(),
  }),

  /** Persistent TakeAway class. `joinCode` is the capability for student redeem. */
  classes: s.table({
    ownerId: s.uuid(),
    name: s.string(),
    joinCode: s.string(),
    createdAt: s.string(),
    updatedAt: s.string(),
  }),

  classMembers: s.table({
    classId: s.ref("classes"),
    uid: s.uuid(),
    name: s.string(),
    joinedAt: s.string(),
  }),

  takeaways: s.table({
    classId: s.ref("classes"),
    ownerId: s.uuid(),
    title: s.string(),
    markdown: s.string(),
    createdAt: s.string(),
    updatedAt: s.string(),
  }),
}

type AppSchema = s.Schema<typeof schema>
export const app: s.App<AppSchema> = s.defineApp(schema)

export type DeckRow = s.RowOf<typeof app.decks>
export type LiveSessionRow = s.RowOf<typeof app.liveSessions>
export type PlayerRow = s.RowOf<typeof app.players>
export type PollVoteRow = s.RowOf<typeof app.pollVotes>
export type QuestionStateRow = s.RowOf<typeof app.questionStates>
export type QuestionSubmissionRow = s.RowOf<typeof app.questionSubmissions>
export type QuestionResultRow = s.RowOf<typeof app.questionResults>
export type ClassRow = s.RowOf<typeof app.classes>
export type ClassMemberRow = s.RowOf<typeof app.classMembers>
export type TakeawayRow = s.RowOf<typeof app.takeaways>

export type PlayDeckApp = typeof app
