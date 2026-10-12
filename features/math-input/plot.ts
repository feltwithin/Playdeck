/**
 * The plot-the-points exercise: a grid with most of the points already
 * drawn, and the student taps in the few that are missing. Used for scatter
 * diagrams and normal probability plots.
 *
 * Authoring (inside an input item, in place of the usual inputs):
 *
 *   **Plot:** x 0 to 10 step 1 "Hours"; y 0 to 100 step 10 "Score"; given (1,12) (2,18) (3,25)
 *   **Answer:** (7,40) (9,52)
 *
 * `given` points are drawn for the student (the prompt should say how many
 * are missing). `**Answer:**` lists only the points the student must add.
 * Points snap to the grid (multiples of each `step` from the axis start).
 * Axis labels (in quotes) are optional.
 *
 * Add a bare `steps` piece (`...; steps; given (0,0)`) for a CDF: every point,
 * given or added, is drawn as the left end of a flat step that runs to the
 * next point (open dot there), so the student builds the step function by
 * placing F(x) at each value of x.
 *
 * Like the box plot, the answer travels through the typed-answer pipeline
 * as one expression whose text is the canonical encoding below.
 */

export type PlotAxis = { min: number; max: number; step: number; label?: string }

/** `[x, y]`; a plain array because Convex has no tuple validator. */
export type PlotPoint = number[]

export type PlotSpec = {
  x: PlotAxis
  y: PlotAxis
  /** Points already on the grid. */
  given: PlotPoint[]
  /** Draw the points as a step function (a CDF): each point starts a flat step. */
  steps?: boolean
}

export const PLOT_PREFIX = "plot:"

const MAX_TICKS = 120
const MAX_POINTS = 40
const EPS = 1e-9

export function isPlotLatex(latex: string): boolean {
  return latex.startsWith(PLOT_PREFIX)
}

const fmt = (n: number) => String(Number(n.toFixed(6)))

function sortPoints(points: readonly PlotPoint[]): PlotPoint[] {
  return [...points].sort((a, b) => a[0] - b[0] || a[1] - b[1])
}

/** The canonical text of a set of points: sorted by x, then y. */
export function encodePlot(points: readonly PlotPoint[]): string {
  return PLOT_PREFIX + sortPoints(points).map(([x, y]) => `${fmt(x)},${fmt(y)}`).join(";")
}

/** Inverse of `encodePlot`; null when the text isn't a plot answer. */
export function decodePlot(latex: string): PlotPoint[] | null {
  if (!isPlotLatex(latex)) return null
  const body = latex.slice(PLOT_PREFIX.length)
  if (body === "") return []
  const points: PlotPoint[] = []
  for (const piece of body.split(";")) {
    const [a, b, ...rest] = piece.split(",")
    const x = Number(a)
    const y = Number(b)
    if (rest.length > 0 || !a || !b || !Number.isFinite(x) || !Number.isFinite(y)) return null
    points.push([x, y])
  }
  return points
}

export function plotTickCount(axis: PlotAxis): number {
  return Math.round((axis.max - axis.min) / axis.step) + 1
}

/** Snap a value to the nearest tick of the axis, clamped to it. */
export function snapPlotAxis(axis: PlotAxis, value: number): number {
  const steps = Math.round((value - axis.min) / axis.step)
  const clamped = Math.max(0, Math.min(plotTickCount(axis) - 1, steps))
  return Number((axis.min + clamped * axis.step).toFixed(6))
}

function onGrid(axis: PlotAxis, value: number): boolean {
  const steps = (value - axis.min) / axis.step
  return Math.abs(steps - Math.round(steps)) < 1e-6
}

const NUM = "(-?\\d+(?:\\.\\d+)?)"
const AXIS_RE = new RegExp(
  `^([xy])\\s+${NUM}\\s+to\\s+${NUM}\\s+step\\s+(\\d+(?:\\.\\d+)?)(?:\\s+"([^"]*)")?$`,
  "i"
)
const POINT_RE = new RegExp(`\\(\\s*${NUM}\\s*,\\s*${NUM}\\s*\\)`, "g")

function parsePoints(raw: string): PlotPoint[] | null {
  const rest = raw.replace(POINT_RE, "").trim()
  if (rest !== "") return null
  return Array.from(raw.matchAll(POINT_RE), (m) => [Number(m[1]), Number(m[2])] as PlotPoint)
}

function inside(spec: PlotSpec, [x, y]: PlotPoint): string | null {
  if (x < spec.x.min - EPS || x > spec.x.max + EPS || y < spec.y.min - EPS || y > spec.y.max + EPS) {
    return `(${fmt(x)}, ${fmt(y)}) is outside the axes.`
  }
  if (!onGrid(spec.x, x) || !onGrid(spec.y, y)) {
    return `(${fmt(x)}, ${fmt(y)}) is not on the grid (a multiple of each step from the axis start).`
  }
  return null
}

/** Parse the `**Plot:**` line, e.g. `x 0 to 10 step 1; y 0 to 100 step 10; given (1,2) (3,4)`. */
export function parsePlotSpec(
  raw: string
): { ok: true; spec: PlotSpec } | { ok: false; reason: string } {
  const usage =
    '**Plot:** must look like `x 0 to 10 step 1 "Hours"; y 0 to 100 step 10 "Score"; given (1,12) (2,18)` (labels and `given` are optional).'
  const pieces = raw.split(";").map((p) => p.trim()).filter(Boolean)
  const axes: Partial<Record<"x" | "y", PlotAxis>> = {}
  let given: PlotPoint[] = []
  let steps = false
  for (const piece of pieces) {
    if (/^steps$/i.test(piece)) {
      steps = true
      continue
    }
    if (/^given\b/i.test(piece)) {
      const parsed = parsePoints(piece.replace(/^given\b/i, ""))
      if (!parsed) return { ok: false, reason: "**Plot:** `given` takes points like (1,12) (2,18)." }
      given = parsed
      continue
    }
    const m = AXIS_RE.exec(piece)
    if (!m) return { ok: false, reason: usage }
    const which = m[1].toLowerCase() as "x" | "y"
    if (axes[which]) return { ok: false, reason: `**Plot:** ${which} is given twice.` }
    const axis: PlotAxis = { min: Number(m[2]), max: Number(m[3]), step: Number(m[4]), ...(m[5] ? { label: m[5] } : {}) }
    if (!(axis.max > axis.min) || !(axis.step > 0)) {
      return { ok: false, reason: `**Plot:** ${which} needs max > min and a positive step.` }
    }
    if (!onGrid(axis, axis.max)) return { ok: false, reason: `**Plot:** the ${which} step must divide the axis length.` }
    if (plotTickCount(axis) > MAX_TICKS) return { ok: false, reason: `**Plot:** at most ${MAX_TICKS} ticks per axis.` }
    axes[which] = axis
  }
  if (!axes.x || !axes.y) return { ok: false, reason: usage }
  const spec: PlotSpec = { x: axes.x, y: axes.y, given, ...(steps ? { steps } : {}) }
  for (const p of given) {
    const bad = inside(spec, p)
    if (bad) return { ok: false, reason: `**Plot:** given ${bad}` }
  }
  return { ok: true, spec }
}

/** Parse the authored answer (the points to add) into the canonical encoding. */
export function parsePlotAnswer(
  spec: PlotSpec,
  raw: string
): { ok: true; latex: string } | { ok: false; reason: string } {
  const points = parsePoints(raw)
  if (!points || points.length === 0) {
    return { ok: false, reason: "The **Answer:** of a **Plot:** lists the points to add, like (7,40) (9,52)." }
  }
  if (points.length > MAX_POINTS) return { ok: false, reason: `At most ${MAX_POINTS} points to add.` }
  const seen = new Set<string>(spec.given.map(([x, y]) => `${fmt(x)},${fmt(y)}`))
  for (const p of points) {
    const bad = inside(spec, p)
    if (bad) return { ok: false, reason: bad }
    const key = `${fmt(p[0])},${fmt(p[1])}`
    if (seen.has(key)) return { ok: false, reason: `(${key}) is listed twice or is already a given point.` }
    seen.add(key)
  }
  return { ok: true, latex: encodePlot(points) }
}

/** Correct when the student added exactly the expected points (within `tolerance`). */
export function gradePlot(expected: string, response: string, tolerance = 0): boolean {
  const want = decodePlot(expected)
  const got = decodePlot(response)
  if (!want || !got || want.length !== got.length) return false
  const tol = Math.max(tolerance, 1e-9)
  const a = sortPoints(want)
  const b = sortPoints(got)
  return a.every((p, i) => Math.abs(p[0] - b[i][0]) <= tol && Math.abs(p[1] - b[i][1]) <= tol)
}

/** A readable LaTeX line for the added points (the correct answer or the student's). */
export function plotAnswerToLatex(latex: string): string {
  const points = decodePlot(latex)
  if (!points) return "\\text{(no points)}"
  if (points.length === 0) return "\\text{(no points added)}"
  return points.map(([x, y]) => `(${fmt(x)}, ${fmt(y)})`).join(",\\ ")
}
