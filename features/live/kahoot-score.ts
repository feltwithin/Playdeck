/** Kahoot classic base points (hundreds scale). */
export const KAHOOT_BASE_POINTS = 1000

/**
 * Kahoot classic: correct + speed only.
 * wrong → 0; untimed correct → 1000;
 * timed → round(1000 * (1 - (elapsed/duration)/2)) → 500..1000.
 */
export function scoreKahootAnswer(args: {
  correct: boolean
  /** Elapsed ms from open to submit; ignored when durationMs is null. */
  elapsedMs: number | null
  /** Question window in ms; null = untimed (full base). */
  durationMs: number | null
}): number {
  if (!args.correct) return 0
  if (args.durationMs == null || !(args.durationMs > 0)) {
    return KAHOOT_BASE_POINTS
  }
  // ponytail: clamp clock skew; shared clock if classrooms complain
  const elapsed =
    args.elapsedMs == null || !Number.isFinite(args.elapsedMs)
      ? args.durationMs
      : Math.min(Math.max(args.elapsedMs, 0), args.durationMs)
  return Math.round(KAHOOT_BASE_POINTS * (1 - elapsed / args.durationMs / 2))
}
