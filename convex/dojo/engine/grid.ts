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
 * Random-walk diffusion: convolve with Normal(0, sd) on the grid (engine.md
 * §2, drift). θ moves while a student learns and while they're away, so old
 * evidence should count for less. Mass that would leave the grid stays at
 * the edge it was heading for, so the mean doesn't jump toward 0.
 */
export function drift(post: readonly number[], driftSd: number): number[] {
  if (driftSd <= 0) return [...post]
  const step = GRID[1] - GRID[0]
  const reach = Math.ceil((4 * driftSd) / step)
  const kernel = Array.from({ length: 2 * reach + 1 }, (_, k) =>
    Math.exp(-0.5 * (((k - reach) * step) / driftSd) ** 2)
  )
  const kTotal = kernel.reduce((s, w) => s + w, 0)
  const out = new Array<number>(GRID_SIZE).fill(0)
  for (let i = 0; i < GRID_SIZE; i++) {
    if (post[i] === 0) continue
    for (let k = 0; k < kernel.length; k++) {
      const j = Math.min(Math.max(i + k - reach, 0), GRID_SIZE - 1)
      out[j] += (post[i] * kernel[k]) / kTotal
    }
  }
  return normalise(out)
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
