import {
  getBattleRoyaleQuestionIndices,
  isBattleRoyaleMarker,
} from "@/features/decks/battle-royale-shuffle"
import type { RevealSlideModel } from "@/features/decks/slide-timeline"
import type {
  BattlePhase,
  GamePhase,
  QuestionLiveStatus,
} from "@/features/firestore/types"

/** Overlay the BR question surface should show (null = not in battle royale). */
export type BattleOverlayKind =
  | "target_selection"
  | "question_active"
  | "results"
  | "battle_log"
  | "podium"

/**
 * Decide which battle overlay to pin on the current question slide.
 *
 * Idle BR questions always show target_selection (equip/target prep), even when
 * battlePhase still lags as results/battle_log from the previous question key.
 * That lag used to fall through to a normal idle MCQ and skip the round loop.
 */
export function resolveBattleOverlay(args: {
  gamePhase: GamePhase | string | null | undefined
  battlePhase: BattlePhase | null | undefined
  battleQuestionKey: string | null | undefined
  questionKey: string
  questionStatus: QuestionLiveStatus | string
}): BattleOverlayKind | null {
  if (args.gamePhase !== "battle_royale") return null

  // Next question is idle until Launch — always reopen prep, regardless of a
  // leftover battlePhase from the previous round.
  if (args.questionStatus === "idle") return "target_selection"

  const phase = args.battlePhase ?? "target_selection"

  if (phase === "battle_log") {
    if (
      args.battleQuestionKey &&
      args.battleQuestionKey === args.questionKey
    ) {
      return "battle_log"
    }
    // Mismatched key on a non-idle question: treat as MCQ fall-through by
    // returning results-style handling — callers map unknown to QuestionSlideCard.
    return "results"
  }

  if (
    phase === "target_selection" ||
    phase === "question_active" ||
    phase === "results" ||
    phase === "podium"
  ) {
    return phase
  }

  return "results"
}

/** Find the first `# Battle Royale` marker slide index, or -1. */
export function findBattleRoyaleMarkerIndex(
  slides: readonly { title?: string | null }[],
): number {
  for (let i = 0; i < slides.length; i++) {
    if (isBattleRoyaleMarker(slides[i]?.title)) return i
  }
  return -1
}

/**
 * True when `activeIndex` is the last question in the BR section
 * (contiguous questions after the marker, stopping at Intermission / non-question).
 */
export function isLastBattleRoyaleQuestion(
  slides: RevealSlideModel[],
  activeIndex: number,
): boolean {
  const marker = findBattleRoyaleMarkerIndex(slides)
  if (marker < 0) return false
  const indices = getBattleRoyaleQuestionIndices(slides, marker)
  if (indices.length === 0) return false
  return indices[indices.length - 1] === activeIndex
}

export type BattleAdvanceAction =
  | { kind: "show_battle_log" }
  | { kind: "reset_then_next" }
  | { kind: "show_podium" }
  | { kind: "stay" }

/**
 * Single source of truth for presenter "Next" during battle royale:
 * results → battle log; battle log → reset+next or podium; otherwise stay.
 */
export function resolveBattleAdvanceAction(args: {
  battlePhase: BattlePhase | null | undefined
  activeSlideIndex: number
  slides: RevealSlideModel[]
}): BattleAdvanceAction {
  const phase = args.battlePhase ?? "target_selection"
  if (phase === "results") return { kind: "show_battle_log" }
  if (phase === "battle_log") {
    if (isLastBattleRoyaleQuestion(args.slides, args.activeSlideIndex)) {
      return { kind: "show_podium" }
    }
    return { kind: "reset_then_next" }
  }
  return { kind: "stay" }
}
