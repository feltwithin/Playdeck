import type { ItemFormat } from "./types"

/** Guessing floor c: 5-option MCQ vs typed input (engine.md §1). */
export function guessFloor(format: ItemFormat): number {
  return format === "mcq" ? 0.2 : 0
}

/** P(correct | θ) = c + (1 − c) · σ(θ − b), discrimination fixed at 1. */
export function pCorrect(theta: number, b: number, c: number): number {
  return c + (1 - c) / (1 + Math.exp(b - theta))
}
