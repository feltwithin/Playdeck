/** Kahoot classic base points (hundreds scale). */
export const KAHOOT_BASE_POINTS = 1000

/**
 * Scoring window in ms, in priority order:
 * timer (deadline - open) → configured duration → actual open window
 * (reveal - open, for untimed questions the presenter stops manually).
 * null = fully untimed; scoreKahootAnswer awards flat base points.
 */
export function questionSpeedWindowMs(args: {
  openedAtMs?: number | null
  deadlineMs?: number | null
  durationSec?: number | null
  revealedAtMs?: number | null
}): number | null {
  if (args.deadlineMs != null && args.openedAtMs != null) {
    return Math.max(0, args.deadlineMs - args.openedAtMs)
  }
  if (args.durationSec != null && args.durationSec > 0) {
    return args.durationSec * 1000
  }
  if (args.openedAtMs != null && args.revealedAtMs != null) {
    return Math.max(0, args.revealedAtMs - args.openedAtMs)
  }
  return null
}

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
  const elapsed =
    args.elapsedMs == null || !Number.isFinite(args.elapsedMs)
      ? args.durationMs
      : Math.min(Math.max(args.elapsedMs, 0), args.durationMs)
  return Math.round(KAHOOT_BASE_POINTS * (1 - elapsed / args.durationMs / 2))
}
