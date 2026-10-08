export type QuestionLiveStatus = "idle" | "open" | "revealed"

export interface DeckSlideItem {
  id: string
  title: string
  body: string
}

export interface DeckDoc {
  id: string
  title: string
  updatedAt: string
  /** Raw lesson markdown (source of truth; empty when unavailable). */
  markdown: string
  /** Derived for editor/preview/present; rebuilt from `markdown`. */
  slides: DeckSlideItem[]
}

/** Dashboard row: no markdown, just what a deck card shows. */
export interface DeckSummary {
  id: string
  title: string
  updatedAt: string
  firstSlideTitle: string | null
}

export interface DeckListItem {
  id: string
  title: string
  updated_at: string
}

export type LiveSessionMode = "slides" | "game"

export type GamePhase =
  | "lobby"
  | "countdown"
  | "question"
  | "reveal"
  | "leaderboard"
  | "podium"

export interface LiveSessionDoc {
  id: string
  deckId: string
  deckTitle: string
  markdown: string
  activeSlideIndex: number
  status: "live" | "ended"
  isLobbyVisible: boolean
  presenterUid: string
  closedPollKeys: string[]
  joinCode: string | null
  mode: LiveSessionMode
  /** Server-owned game phase; null outside game mode. */
  gamePhase: GamePhase | null
  gameQuestionKey: string | null
  /** Server clock when the countdown ends. */
  phaseEndsAtMs: number | null
  /** Students must save a full name before joining. */
  requireFullNames: boolean
  /** Students see their own result right after answering. */
  instantFeedback: boolean
  /** Fair-picker round: `uid` is the student currently drawn. */
  pick: { uid: string | null; drawnAtMs: number } | null
  createdAt: string
  updatedAt: string
}

export interface PlayerDoc {
  id: string
  uid: string
  name: string
  playPoints: number
  /** Game mode: consecutive correct answers. */
  streak: number
  /** Game mode: points earned on the last revealed question. */
  lastQuestionPoints: number | null
  /** Game mode: rank before the last revealed question. */
  prevRank: number | null
}

export interface PollVoteDoc {
  id: string
  uid: string
  pollKey: string
  optionIndex: number
}

export interface QuestionSubmissionDoc {
  id: string
  uid: string
  questionKey: string
  optionIndex: number
  /** Server clock at submit; used for Kahoot speed scoring on reveal. */
  submittedAtMs?: number | null
  /** Typed-answer questions: the LaTeX the student entered. */
  answerLatex?: string | null
}

export interface QuestionStateDoc {
  id: string
  questionKey: string
  status: QuestionLiveStatus
  openedAtMs?: number | null
  deadlineMs?: number | null
  durationSec?: number | null
  /** Server clock at settle; untimed speed window ends here. */
  revealedAtMs?: number | null
  correctOptionIndex?: number | null
  awardsSettled?: boolean | null
}

export interface QuestionResultDoc {
  id: string
  questionKey: string
  /** Sparse per-option tallies; index i holds votes for option i. */
  counts: number[]
  answeredCount: number
  correctOptionIndex?: number | null
}
