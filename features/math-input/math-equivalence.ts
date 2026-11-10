import type { ComputeEngine, Expression } from "@cortex-js/compute-engine"

import type {
  MathAnswer,
  MathAnswerSpec,
  MathInputField,
} from "@/features/math-input/answer"
import { gradeBoxplot, isBoxplotLatex } from "@/features/math-input/boxplot"
import { decodeChoice, isChoiceLatex } from "@/features/math-input/choose"
import { gradeLogic, isLogicLatex } from "@/features/math-input/logic"
import { gradePlot, isPlotLatex } from "@/features/math-input/plot"
import { gradeVenn, isVennLatex } from "@/features/math-input/venn"

/**
 * Equivalence grading for typed lesson answers. Expressions are parsed by
 * Compute Engine (lazy-loaded), then compared numerically: constants
 * directly, expressions with variables by sampling random points. So `3/4`,
 * `0.75`, `\frac68` and `x=0.75` all match `\frac34`, and `2(x+1)` matches
 * `2x+2`.
 */

/** What the student submitted: one LaTeX string, or a grid of LaTeX cells. */
export type InputResponse =
  { kind: "expression"; latex: string } | { kind: "matrix"; rows: string[][] }

export type GradeResult = "correct" | "incorrect"

const RELATIVE_EPSILON = 1e-9
const SAMPLE_ATTEMPTS = 12
const SAMPLES_WANTED = 6
const SAMPLES_REQUIRED = 3

let enginePromise: Promise<ComputeEngine> | null = null

export function loadComputeEngine(): Promise<ComputeEngine> {
  enginePromise ??= import("@cortex-js/compute-engine").then(
    (mod) => new mod.ComputeEngine()
  )
  return enginePromise
}

/** Small deterministic PRNG so grading is reproducible. */
function mulberry32(seed: number): () => number {
  let a = seed
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function hasError(expr: Expression): boolean {
  if (!expr.isValid) return true
  const op = expr.operator
  return op === "Error" || op === "Nothing"
}

/** Drop a leading `x =` so students may write the answer as an equation. */
function stripAssignment(expr: Expression): Expression {
  // Structural check instead of `isFunction`, which would need a static
  // (non-lazy) import of Compute Engine.
  if (expr.operator !== "Equal" || !("ops" in expr)) return expr
  const [lhs, rhs] = (expr as { ops: ReadonlyArray<Expression> }).ops
  if (lhs && rhs && (lhs.operator === "Symbol" || lhs.operator === "String")) {
    return rhs
  }
  return expr
}

function numericValue(expr: Expression): number | null {
  const n = expr.N()
  const re = n.re
  const im = n.im
  if (!Number.isFinite(re) || !Number.isFinite(im)) return null
  // Complex results are never accepted as a real answer.
  if (Math.abs(im) > RELATIVE_EPSILON * Math.max(1, Math.abs(re))) return null
  return re
}

function close(a: number, b: number, tolerance?: number): boolean {
  if (tolerance != null && tolerance > 0) {
    return Math.abs(a - b) <= tolerance + RELATIVE_EPSILON
  }
  return (
    Math.abs(a - b) <= RELATIVE_EPSILON * Math.max(1, Math.abs(a), Math.abs(b))
  )
}

/**
 * The math field can leave invisible delimiters (`\left.`, `\right.`) around
 * mis-nested parens, e.g. `\left.k\left(9+k\right.\right)` for `k(9+k)`,
 * which Compute Engine rejects. Drop them and unwrap sized parens/brackets.
 */
function normalizeDelimiters(latex: string): string {
  return latex
    .replace(/\\left\.|\\right\./g, "")
    .replace(/\\left\s*([([])/g, "$1")
    .replace(/\\right\s*([)\]])/g, "$1")
}

/**
 * A slip in the math field can leave a superscript with no base, e.g.
 * `\frac{\sin x}{^{x^2+1}}`, which renders as a small denominator. Drop the
 * stray `^` at the start of the input or of a group.
 */
function dropBaselessSuperscripts(latex: string): string {
  return latex.replace(/(^|[{(])\s*\^/g, "$1")
}

/**
 * Compute Engine reads `\ln 2\cdot 2^x` as `\ln(2\cdot 2^x)`, but writers mean
 * `(\ln 2)\cdot 2^x`, and `\cos x\ln x` as `\cos(x\ln x)`. Parenthesize a bare
 * number or letter argument that is followed by an explicit product or by
 * another function.
 */
const BARE_FN = "ln|log|exp|sin|cos|tan|sec|csc|cot"
const BARE_ARGUMENT = new RegExp(
  `\\\\(${BARE_FN})(\\^(?:\\d|\\{[^{}]*\\}))?\\s*(\\d+(?:\\.\\d+)?|[a-zA-Z])\\s*(?=\\\\cdot|\\\\times|\\\\(?:${BARE_FN}|arc\\w+|sqrt)(?![a-zA-Z]))`,
  "g"
)
function parenthesizeBareArguments(latex: string): string {
  return latex.replace(BARE_ARGUMENT, "\\$1$2($3)")
}

function parse(ce: ComputeEngine, latex: string): Expression | null {
  const trimmed = parenthesizeBareArguments(latex.trim())
  if (!trimmed) return null
  const expr = ce.parse(trimmed)
  if (!hasError(expr)) return expr
  const normalized = dropBaselessSuperscripts(normalizeDelimiters(trimmed))
  if (normalized === trimmed) return null
  const retry = ce.parse(normalized)
  return hasError(retry) ? null : retry
}

/** Synchronous core; `ce` must already be loaded. */
export function expressionsEquivalentWith(
  ce: ComputeEngine,
  expectedLatex: string,
  studentLatex: string,
  tolerance?: number
): boolean {
  const expectedRaw = parse(ce, expectedLatex)
  const studentRaw = parse(ce, studentLatex)
  if (!expectedRaw || !studentRaw) return false
  const expected = stripAssignment(expectedRaw)
  // Only strip the student's `x =` when the expected answer is not itself an
  // equation; equations as answers are compared as written.
  const student =
    expectedRaw.operator === "Equal" ? studentRaw : stripAssignment(studentRaw)

  const vars = [...new Set([...expected.unknowns, ...student.unknowns])]
  if (vars.length === 0) {
    const a = numericValue(expected)
    const b = numericValue(student)
    return a != null && b != null && close(a, b, tolerance)
  }

  const rand = mulberry32(0x5eed)
  let matched = 0
  for (let attempt = 0; attempt < SAMPLE_ATTEMPTS; attempt++) {
    const point: Record<string, number> = {}
    for (const v of vars) point[v] = Math.round((rand() * 6 - 3) * 1000) / 1000
    const a = numericValue(expected.subs(point))
    const b = numericValue(student.subs(point))
    // Skip points where either side is undefined (poles, sqrt of negatives).
    if (a == null || b == null) continue
    if (!close(a, b, tolerance)) return false
    matched++
    if (matched >= SAMPLES_WANTED) break
  }
  return matched >= SAMPLES_REQUIRED
}

export async function expressionsEquivalent(
  expectedLatex: string,
  studentLatex: string,
  tolerance?: number
): Promise<boolean> {
  const ce = await loadComputeEngine()
  return expressionsEquivalentWith(ce, expectedLatex, studentLatex, tolerance)
}

function answerMatches(
  ce: ComputeEngine,
  answer: MathAnswer,
  response: InputResponse,
  tolerance?: number
): boolean {
  if (answer.kind === "expression") {
    return (
      response.kind === "expression" &&
      expressionsEquivalentWith(ce, answer.latex, response.latex, tolerance)
    )
  }
  if (response.kind !== "matrix") return false
  const expected = answer.rows
  const got = response.rows
  if (expected.length !== got.length) return false
  return expected.every(
    (row, r) =>
      row.length === got[r].length &&
      row.every((cell, c) =>
        expressionsEquivalentWith(ce, cell, got[r][c], tolerance)
      )
  )
}

function fieldMatches(
  ce: ComputeEngine,
  field: MathInputField,
  response: InputResponse,
  tolerance?: number
): boolean {
  return field.answers.some((answer) =>
    answerMatches(ce, answer, response, tolerance)
  )
}

/** Can each response be given its own field (one-to-one)? */
function matchAnyOrder(
  ce: ComputeEngine,
  fields: readonly MathInputField[],
  responses: readonly InputResponse[],
  tolerance?: number
): boolean {
  const ok = responses.map((response) =>
    fields.map((field) => fieldMatches(ce, field, response, tolerance))
  )
  const used = fields.map(() => false)
  const assign = (r: number): boolean => {
    if (r === responses.length) return true
    for (let f = 0; f < fields.length; f++) {
      if (used[f] || !ok[r][f]) continue
      used[f] = true
      if (assign(r + 1)) return true
      used[f] = false
    }
    return false
  }
  return assign(0)
}

/**
 * Correct when there is one response per field and each matches one of its
 * field's accepted answers: in place, or (`anyOrder`) one field each.
 */
export async function gradeInput(
  spec: MathAnswerSpec,
  responses: readonly InputResponse[]
): Promise<GradeResult> {
  if (responses.length !== spec.fields.length) return "incorrect"
  if (spec.boxplot) {
    const want = spec.fields[0].answers[0]
    const got = responses[0]
    return want?.kind === "expression" &&
      got.kind === "expression" &&
      gradeBoxplot(spec.boxplot, want.latex, got.latex, spec.tolerance)
      ? "correct"
      : "incorrect"
  }
  if (spec.plot) {
    const want = spec.fields[0].answers[0]
    const got = responses[0]
    return want?.kind === "expression" &&
      got.kind === "expression" &&
      gradePlot(want.latex, got.latex, spec.tolerance)
      ? "correct"
      : "incorrect"
  }
  if (spec.choose) {
    return gradeChoices(spec, responses) ? "correct" : "incorrect"
  }
  if (spec.venn) {
    const want = spec.fields[0].answers[0]
    const got = responses[0]
    return want?.kind === "expression" &&
      got.kind === "expression" &&
      gradeVenn(want.latex, got.latex)
      ? "correct"
      : "incorrect"
  }
  if (spec.logic) {
    const logic = spec.logic
    return spec.fields.every((field, i) => {
      const want = field.answers[0]
      const got = responses[i]
      return want?.kind === "expression" && got.kind === "expression" && gradeLogic(logic, want.latex, got.latex)
    })
      ? "correct"
      : "incorrect"
  }
  const ce = await loadComputeEngine()
  const ok = spec.anyOrder
    ? matchAnyOrder(ce, spec.fields, responses, spec.tolerance)
    : spec.fields.every((field, i) =>
        fieldMatches(ce, field, responses[i], spec.tolerance)
      )
  return ok ? "correct" : "incorrect"
}

/** Per slot of a `**Choose:**`: did the student pick the right option? */
export function choiceSlotsCorrect(
  spec: MathAnswerSpec,
  responses: readonly (InputResponse | null | undefined)[]
): boolean[] {
  return spec.fields.map((field, i) => {
    const want = field.answers[0]
    const got = responses[i]
    if (want?.kind !== "expression" || got?.kind !== "expression") return false
    const index = decodeChoice(got.latex)
    return index != null && index === decodeChoice(want.latex)
  })
}

function gradeChoices(spec: MathAnswerSpec, responses: readonly InputResponse[]): boolean {
  return choiceSlotsCorrect(spec, responses).every(Boolean)
}

/** Authoring check: does an expected answer parse cleanly? */
export async function answerParses(answer: MathAnswer): Promise<boolean> {
  // A box-plot answer is checked when it is authored (`parseBoxplotAnswer`), not by the CAS.
  if (answer.kind === "expression" && isBoxplotLatex(answer.latex)) return true
  if (answer.kind === "expression" && isPlotLatex(answer.latex)) return true
  if (answer.kind === "expression" && isVennLatex(answer.latex)) return true
  if (answer.kind === "expression" && isChoiceLatex(answer.latex)) return true
  if (answer.kind === "expression" && isLogicLatex(answer.latex)) return true
  const ce = await loadComputeEngine()
  const cells =
    answer.kind === "expression" ? [answer.latex] : answer.rows.flat()
  return cells.every((cell) => parse(ce, cell) != null)
}
