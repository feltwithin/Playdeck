/**
 * The box-plot exercise: the student drags the parts of a box plot onto a
 * number line (whisker ends, quartiles, median, optionally the fences and
 * any outliers) and is graded on where they put them.
 *
 * Authoring (inside an input item, in place of the usual inputs):
 *
 *   **Boxplot:** 0 to 60 step 5 fences outliers
 *   **Answer:** low=22 q1=25 median=28 q3=31 high=33 lowfence=16 highfence=40 outliers=60
 *
 * `fences` makes the student place the two fences; `outliers` lets them drop
 * outlier dots. The axis runs from the first to the second number, and parts
 * snap to multiples of `step` from the first number.
 *
 * The answer (and the student's response) travels through the existing
 * typed-answer pipeline as one expression whose text is the canonical
 * encoding below, so storage, grading calls and validators need no new shape.
 */

export type BoxplotSpec = {
  axis: { min: number; max: number; step: number }
  /** The student also places the lower and upper fence. */
  fences: boolean
  /** The student may drop outlier dots beyond the whiskers. */
  outliers: boolean
}

export type BoxplotPart =
  | "low"
  | "q1"
  | "median"
  | "q3"
  | "high"
  | "lowfence"
  | "highfence"

export type BoxplotValues = Partial<Record<BoxplotPart, number>> & {
  outliers: number[]
}

export const BOXPLOT_PREFIX = "boxplot:"

export const BOXPLOT_PART_LABELS: Record<BoxplotPart, string> = {
  low: "Lower whisker",
  q1: "Q1",
  median: "Median",
  q3: "Q3",
  high: "Upper whisker",
  lowfence: "Lower fence",
  highfence: "Upper fence",
}

const MAX_TICKS = 400
const EPS = 1e-9

/** The parts the student must place for this spec, in answer order. */
export function requiredParts(spec: BoxplotSpec): BoxplotPart[] {
  return [
    "low",
    "q1",
    "median",
    "q3",
    "high",
    ...(spec.fences ? (["lowfence", "highfence"] as const) : []),
  ]
}

export function isBoxplotLatex(latex: string): boolean {
  return latex.startsWith(BOXPLOT_PREFIX)
}

function fmt(n: number): string {
  return String(Number(n.toFixed(6)))
}

/** The canonical text of a set of values: fixed part order, sorted outliers. */
export function encodeBoxplot(spec: BoxplotSpec, values: BoxplotValues): string {
  const parts = requiredParts(spec).map((p) => `${p}=${fmt(values[p] as number)}`)
  if (spec.outliers) {
    const sorted = [...values.outliers].sort((a, b) => a - b).map(fmt)
    parts.push(`outliers=${sorted.join(",")}`)
  }
  return BOXPLOT_PREFIX + parts.join(";")
}

/** Inverse of `encodeBoxplot`; null when the text isn't a box-plot answer. */
export function decodeBoxplot(latex: string): BoxplotValues | null {
  if (!isBoxplotLatex(latex)) return null
  const values: BoxplotValues = { outliers: [] }
  for (const piece of latex.slice(BOXPLOT_PREFIX.length).split(";")) {
    const eq = piece.indexOf("=")
    if (eq < 0) return null
    const key = piece.slice(0, eq)
    const raw = piece.slice(eq + 1)
    if (key === "outliers") {
      const nums = raw === "" ? [] : raw.split(",").map(Number)
      if (nums.some((n) => !Number.isFinite(n))) return null
      values.outliers = nums
    } else if (key in BOXPLOT_PART_LABELS) {
      const n = Number(raw)
      if (!Number.isFinite(n)) return null
      values[key as BoxplotPart] = n
    } else return null
  }
  return values
}

/** Number of ticks on the axis (inclusive of both ends). */
export function tickCount(axis: BoxplotSpec["axis"]): number {
  return Math.round((axis.max - axis.min) / axis.step) + 1
}

/** Snap an axis value to the nearest tick, clamped to the axis. */
export function snapToAxis(axis: BoxplotSpec["axis"], value: number): number {
  const steps = Math.round((value - axis.min) / axis.step)
  const clamped = Math.max(0, Math.min(tickCount(axis) - 1, steps))
  return Number((axis.min + clamped * axis.step).toFixed(6))
}

function onGrid(axis: BoxplotSpec["axis"], value: number): boolean {
  const steps = (value - axis.min) / axis.step
  return Math.abs(steps - Math.round(steps)) < 1e-6
}

/** Parse the `**Boxplot:**` line, e.g. `0 to 60 step 5 fences outliers`. */
export function parseBoxplotSpec(
  raw: string
): { ok: true; spec: BoxplotSpec } | { ok: false; reason: string } {
  const m =
    /^(-?\d+(?:\.\d+)?)\s+to\s+(-?\d+(?:\.\d+)?)\s+step\s+(\d+(?:\.\d+)?)((?:\s+(?:fences|outliers))*)\s*$/i.exec(
      raw.trim()
    )
  if (!m) {
    return {
      ok: false,
      reason:
        "**Boxplot:** must look like `0 to 60 step 5` (optionally followed by `fences` and/or `outliers`).",
    }
  }
  const min = Number(m[1])
  const max = Number(m[2])
  const step = Number(m[3])
  if (!(max > min) || !(step > 0)) {
    return { ok: false, reason: "**Boxplot:** needs max > min and a positive step." }
  }
  const axis = { min, max, step }
  if (!onGrid(axis, max)) {
    return { ok: false, reason: "**Boxplot:** the step must divide the axis length." }
  }
  if (tickCount(axis) > MAX_TICKS) {
    return { ok: false, reason: `**Boxplot:** at most ${MAX_TICKS} ticks.` }
  }
  const flags = m[4].toLowerCase()
  return {
    ok: true,
    spec: { axis, fences: flags.includes("fences"), outliers: flags.includes("outliers") },
  }
}

/** Parse the authored answer line into the canonical encoding, with sanity checks. */
export function parseBoxplotAnswer(
  spec: BoxplotSpec,
  raw: string
): { ok: true; latex: string } | { ok: false; reason: string } {
  const values: BoxplotValues = { outliers: [] }
  const seen = new Set<string>()
  for (const token of raw.trim().split(/\s+/).filter(Boolean)) {
    const eq = token.indexOf("=")
    if (eq < 0) return { ok: false, reason: `Expected key=value, got "${token}".` }
    const key = token.slice(0, eq).toLowerCase()
    const value = token.slice(eq + 1)
    if (seen.has(key)) return { ok: false, reason: `"${key}" is given twice.` }
    seen.add(key)
    if (key === "outliers") {
      if (!spec.outliers) {
        return { ok: false, reason: "Add `outliers` to **Boxplot:** to use outliers=…" }
      }
      const nums = value === "" || value === "none" ? [] : value.split(",").map(Number)
      if (nums.some((n) => !Number.isFinite(n))) {
        return { ok: false, reason: "outliers must be numbers separated by commas, or `none`." }
      }
      values.outliers = nums
    } else if (key in BOXPLOT_PART_LABELS) {
      const n = Number(value)
      if (!value || !Number.isFinite(n)) return { ok: false, reason: `${key} must be a number.` }
      values[key as BoxplotPart] = n
    } else {
      return { ok: false, reason: `Unknown part "${key}".` }
    }
  }
  for (const part of requiredParts(spec)) {
    if (!seen.has(part)) return { ok: false, reason: `Missing ${part}=… in the answer.` }
  }
  if (spec.outliers && !seen.has("outliers")) {
    return { ok: false, reason: "Missing outliers=… (use outliers=none for no outliers)." }
  }
  if (!spec.fences && (seen.has("lowfence") || seen.has("highfence"))) {
    return { ok: false, reason: "Add `fences` to **Boxplot:** to use fences." }
  }
  const everything = [
    ...requiredParts(spec).map((p) => values[p] as number),
    ...values.outliers,
  ]
  for (const n of everything) {
    if (n < spec.axis.min - EPS || n > spec.axis.max + EPS) {
      return { ok: false, reason: `${n} is outside the axis.` }
    }
    if (!onGrid(spec.axis, n)) {
      return { ok: false, reason: `${n} is not a multiple of the step from the axis start.` }
    }
  }
  const { low, q1, median, q3, high } = values as Record<BoxplotPart, number>
  if (!(low <= q1 && q1 <= median && median <= q3 && q3 <= high)) {
    return { ok: false, reason: "Need low ≤ q1 ≤ median ≤ q3 ≤ high." }
  }
  if (spec.fences && !(values.lowfence! <= q1 && values.highfence! >= q3)) {
    return { ok: false, reason: "The fences must lie outside the box." }
  }
  if (values.outliers.some((o) => o >= low && o <= high)) {
    return { ok: false, reason: "An outlier must lie beyond a whisker." }
  }
  return { ok: true, latex: encodeBoxplot(spec, values) }
}

/** Correct when every part matches (within `tolerance`) and the outliers are the same set. */
export function gradeBoxplot(
  spec: BoxplotSpec,
  expected: string,
  response: string,
  tolerance = 0
): boolean {
  const want = decodeBoxplot(expected)
  const got = decodeBoxplot(response)
  if (!want || !got) return false
  const tol = Math.max(tolerance, 1e-9)
  for (const part of requiredParts(spec)) {
    const a = want[part]
    const b = got[part]
    if (a == null || b == null || Math.abs(a - b) > tol) return false
  }
  if (!spec.outliers) return true
  const w = [...want.outliers].sort((a, b) => a - b)
  const g = [...got.outliers].sort((a, b) => a - b)
  return w.length === g.length && w.every((x, i) => Math.abs(x - g[i]) <= tol)
}

/** A readable LaTeX line for a box-plot answer (the correct answer or the student's). */
export function boxplotAnswerToLatex(spec: BoxplotSpec, latex: string): string {
  const v = decodeBoxplot(latex)
  if (!v) return "\\text{(no plot)}"
  const parts = [
    `\\text{whiskers } ${fmt(v.low!)} \\text{ to } ${fmt(v.high!)}`,
    `Q_1 = ${fmt(v.q1!)}`,
    `\\text{median } ${fmt(v.median!)}`,
    `Q_3 = ${fmt(v.q3!)}`,
  ]
  if (spec.fences) {
    parts.push(`\\text{fences } ${fmt(v.lowfence!)} \\text{ and } ${fmt(v.highfence!)}`)
  }
  if (spec.outliers) {
    parts.push(
      v.outliers.length
        ? `\\text{outliers } ${[...v.outliers].sort((a, b) => a - b).map(fmt).join(", ")}`
        : "\\text{no outliers}"
    )
  }
  return parts.join(",\\ ")
}
