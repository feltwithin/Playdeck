/**
 * Canonical audience-facing scoring copy.
 *
 * Point values live in `kahoot-score.ts` / the reveal award path; these
 * strings only describe feedback, so keep them in one place.
 */
export const SCORING_COPY = {
  /** Poll vote receipt (polls award no points). */
  POLL_VOTE_RECEIVED: "Thanks for voting",
  /** Question answer locked; points settle on reveal. */
  QUESTION_ANSWER_RECEIVED: "Answer locked",
  /** Reveal toast when correct — pass awarded points. */
  questionCorrectBonus(points: number): string {
    return `+${points}`
  },
} as const
