export type PowerupType =
  | "1/4"
  | "double_damage"
  | "shield"
  | "deflect"
  | "medkit"
  | "critical_hit"
  | "healing_potion"
  | "step_up"

export type QuestionLiveStatus = "idle" | "open" | "revealed"

export type GamePhase = "lobby" | "store" | "playing" | "battle_royale"
export type TeamFormationState = "idle" | "setup" | "open"
export type BattlePhase =
  | "target_selection"
  | "question_active"
  | "results"
  | "battle_log"
  | "podium"

export interface DeckSlideItem {
  id: string
  title: string
  body: string
}

export interface DeckDoc {
  id: string
  title: string
  updatedAt: string
  slides: DeckSlideItem[]
}

export interface DeckListItem {
  id: string
  title: string
  updated_at: string
}

export interface LiveSessionDoc {
  id: string
  deckTitle: string
  markdown: string
  activeSlideIndex: number
  status: "live" | "ended"
  isLobbyVisible: boolean
  presenterUid: string
  closedPollKeys: string[]
  teamFormationState: TeamFormationState
  gamePhase: GamePhase
  battlePhase?: BattlePhase
  battleQuestionKey?: string
  joinCode: string | null
  createdAt: string
  updatedAt: string
}

export interface PlayerDoc {
  id: string
  uid: string
  name: string
  playPoints: number
  teamId?: string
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

export interface TeamDoc {
  id: string
  teamId: string
  name: string
  color: string
  leaderUid?: string
  hp: number
  status: "active" | "downed"
  bankedPlayPoints: number
}

export interface PowerupDoc {
  id: string
  type: PowerupType
  ownerUid: string
  isUsed: boolean
}

export type PowerupRequestStatus = "pending" | "fulfilled" | "rejected"

export interface PowerupRequestDoc {
  id: string
  uid: string
  teamId: string
  powerupType: PowerupType
  /** Member-supplied price; fulfillment charges the canonical catalog cost. */
  cost: number
  status: PowerupRequestStatus
}

export interface QuestionResultDoc {
  id: string
  questionKey: string
  /** Sparse per-option tallies; index i holds votes for option i. */
  counts: number[]
  answeredCount: number
  correctOptionIndex?: number | null
}

export interface TeamPrepDoc {
  id: string
  teamId: string
  targetTeamId?: string
  locked?: boolean
}

export interface PowerupSelectionDoc {
  id: string
  teamId: string
  powerupType: PowerupType
  pickerUid: string
  status: "pending" | "confirmed"
  healingTargetTeamId?: string
}

export interface BattleRoundEntryDoc {
  attackerTeamId: string
  targetTeamId: string
  attackerName: string
  targetName: string
  wasCorrect: boolean
  attackerCorrectPercentage?: number
  damage: number
  targetHpBefore: number
  targetHpAfter: number
  targetDowned: boolean
  /**
   * Additive-optional Task B telemetry (rules-safe: roundSummaries entries
   * items are unvalidated lists). damageTier is the B2 tier, shieldBlocked
   * the damage absorbed by shields on the target, deflectedDamage the bounce
   * dealt back to THIS attacker.
   */
  damageTier?: "critical" | "solid" | "glancing" | "miss"
  shieldBlocked?: number
  deflectedDamage?: number
}

export interface BattleRoundSummaryDoc {
  id: string
  questionKey: string
  entries: BattleRoundEntryDoc[]
}
