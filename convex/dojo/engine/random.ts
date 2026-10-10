import { hashString } from "../../../features/dojo/content/hash"

/** Seeded PRNG in [0, 1). The engine never calls `Math.random`. */
export function mulberry32(seed: number): () => number {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** 32-bit seed from any string (e.g. `${uid}:${servedAtMs}`). */
export function seedFrom(text: string): number {
  return parseInt(hashString(text).slice(-8), 16) >>> 0
}

export function pickOne<T>(rng: () => number, values: readonly T[]): T {
  return values[Math.floor(rng() * values.length)]
}

/** Fisher–Yates on a copy. */
export function shuffle<T>(rng: () => number, values: readonly T[]): T[] {
  const out = [...values]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  return out
}

/** Standard normal via Box–Muller. */
export function normal(rng: () => number, mean = 0, sd = 1): number {
  const u = 1 - rng()
  const v = rng()
  return mean + sd * Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v)
}
