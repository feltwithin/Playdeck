/**
 * Canonical audience-facing scoring copy.
 *
 * Point values live in the fulfillment path
 * (`live-session-mutations.ts`); these strings only describe them, so keep
 * them in one place instead of triplicating literals across toasts.
 */
export const SCORING_COPY = {
  /** Poll participation award. */
  POLL_VOTE_RECEIVED: "+10 participation",
  /** Question bonus when the locked answer is correct (10 base + 20 bonus). */
  QUESTION_CORRECT_BONUS: "+30 total if correct (10+20 bonus)",
  /** Question answer receipt: participation now, bonus if correct. */
  QUESTION_ANSWER_RECEIVED:
    "+10 participation · +30 total if correct (10+20 bonus)",
} as const
