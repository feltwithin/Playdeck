/** Discrete θ posterior (engine.md §2). */

export const GRID_SIZE = 41
export const GRID: readonly number[] = Array.from(
  { length: GRID_SIZE },
  (_, i) => Math.round((-4 + i * 0.2) * 10) / 10
)

const PRIOR_MEAN = 0
const PRIOR_SD = 1.5
const FLOOR = 1e-12

/** Discretised Normal(mean, sd) on the grid, normalised. */
export function discreteNormal(mean: number, sd: number): number[] {
  return normalise(GRID.map((x) => Math.exp(-0.5 * ((x - mean) / sd) ** 2)))
}

export function prior(): number[] {
  return discreteNormal(PRIOR_MEAN, PRIOR_SD)
}

/** Clamp each entry to ≥ 1e-12, then scale to sum 1. */
export function normalise(post: readonly number[]): number[] {
  const clamped = post.map((p) => Math.max(p, FLOOR))
  const total = clamped.reduce((s, p) => s + p, 0)
  return clamped.map((p) => p / total)
}

export function mean(post: readonly number[]): number {
  return post.reduce((s, p, i) => s + p * GRID[i], 0)
}

export function sd(post: readonly number[]): number {
  const m = mean(post)
  return Math.sqrt(post.reduce((s, p, i) => s + p * (GRID[i] - m) ** 2, 0))
}

/** Σ post[i] for GRID[i] < b (rule C). */
export function pBelow(post: readonly number[], b: number): number {
  return post.reduce((s, p, i) => (GRID[i] < b ? s + p : s), 0)
}

/** P(θ ≥ b) (pass rule). */
export function pAtLeast(post: readonly number[], b: number): number {
  return 1 - pBelow(post, b)
}

/**
 * Lesson completion (SPEC decision 5): mix with a wider Normal around the
 * same mean, so the spread grows and the mean stays.
 */
export function widen(post: readonly number[]): number[] {
  const m = mean(post)
  const s = Math.max(sd(post), 1.0)
  const wide = truncatedNormalWithMean(m, s + 0.75)
  return normalise(post.map((p, i) => 0.5 * p + 0.5 * wide[i]))
}

/**
 * A discretised Normal whose mean *on the grid* is `target`. Truncation at
 * ±4 pulls a wide Normal's mean toward 0, so shift its centre to compensate.
 */
function truncatedNormalWithMean(target: number, spread: number): number[] {
  let centre = target
  let dist = discreteNormal(centre, spread)
  for (let i = 0; i < 30 && Math.abs(mean(dist) - target) > 1e-6; i++) {
    centre += target - mean(dist)
    dist = discreteNormal(centre, spread)
  }
  return dist
}
