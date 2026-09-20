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

export interface DeckListItem {
  id: string
  title: string
  updated_at: string
}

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
  createdAt: string
  updatedAt: string
}

export interface PlayerDoc {
  id: string
  uid: string
  name: string
  playPoints: number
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
  /** Client clock at submit; used for Kahoot speed scoring on reveal. */
  submittedAtMs?: number | null
}

export interface QuestionStateDoc {
  id: string
  questionKey: string
  status: QuestionLiveStatus
  openedAtMs?: number | null
  deadlineMs?: number | null
  durationSec?: number | null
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
