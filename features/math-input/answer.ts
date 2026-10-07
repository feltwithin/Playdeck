/**
 * Typed (math-input) answers, shared by TakeAway lessons and live decks.
 *
 * Authoring: after the `?` prompt, one or more `**Answer:**` markers (LaTeX,
 * `$…$` optional), an optional `**Tolerance:**` and an optional
 * `**Explain:**` (rest of the block). A `pmatrix`/`bmatrix`/`matrix` answer
 * makes a matrix input; anything else is a single expression.
 */

/** An expected answer or a student's response. Matrix cells are LaTeX. */
export type MathAnswer =
  { kind: "expression"; latex: string } | { kind: "matrix"; rows: string[][] }

export type MathAnswerSpec = {
  /** Accepted answers, all of the same kind; matching any one is correct. */
  answers: MathAnswer[]
  /** Absolute tolerance for numeric comparison (default: exact). */
  tolerance?: number
}

const ANSWER_RE = /^\*\*Answer:\*\*\s*(.*)$/
const TOLERANCE_RE = /^\*\*Tolerance:\*\*\s*(.*)$/
const EXPLAIN_RE = /^(?:\*\*Explain:\*\*|Explain:)\s*(.*)$/i

const MATRIX_ENV_RE = /^\\begin\{([pbBvV]?matrix)\}([\s\S]*)\\end\{\1\}$/

/** True when a block has an `**Answer:**` marker at the start of a line. */
export function hasAnswerMarker(text: string): boolean {
  return /^\s*\*\*Answer:\*\*/m.test(text)
}

/** True for a line that starts the answer section or follows it. */
export function isAnswerSectionMarker(line: string): boolean {
  const tr = line.trim()
  return ANSWER_RE.test(tr) || TOLERANCE_RE.test(tr) || EXPLAIN_RE.test(tr)
}

/** Strip one `$…$` / `$$…$$` wrapper from an authored answer. */
function unwrapMath(raw: string): string {
  const t = raw.trim()
  const m = /^\$\$([\s\S]*)\$\$$/.exec(t) ?? /^\$([\s\S]*)\$$/.exec(t)
  return (m ? m[1] : t).trim()
}

/**
 * Parse an authored answer. Matrix environments split into rows (`\\`) and
 * cells (`&`); ragged or empty matrices are rejected.
 */
export function parseAnswerLatex(
  raw: string
): { ok: true; answer: MathAnswer } | { ok: false; reason: string } {
  const latex = unwrapMath(raw)
  if (!latex) return { ok: false, reason: "Answer must not be empty." }
  const env = MATRIX_ENV_RE.exec(latex)
  if (!env) return { ok: true, answer: { kind: "expression", latex } }
  const rows = env[2]
    .split(/\\\\/)
    .map((row) => row.trim())
    .filter((row) => row !== "")
    .map((row) => row.split("&").map((cell) => cell.trim()))
  if (rows.length === 0) return { ok: false, reason: "Matrix answer is empty." }
  const cols = rows[0].length
  if (rows.some((row) => row.length !== cols)) {
    return { ok: false, reason: "Matrix answer rows have different lengths." }
  }
  if (rows.some((row) => row.some((cell) => cell === ""))) {
    return { ok: false, reason: "Matrix answer has an empty cell." }
  }
  return { ok: true, answer: { kind: "matrix", rows } }
}

/** LaTeX for an answer (no `$` delimiters); matrices as `pmatrix`. */
export function answerToLatex(answer: MathAnswer): string {
  if (answer.kind === "expression") return answer.latex
  const body = answer.rows.map((row) => row.join(" & ")).join(" \\\\ ")
  return `\\begin{pmatrix}${body}\\end{pmatrix}`
}

/** Display-math markdown for an answer. */
export function answerToMarkdown(answer: MathAnswer): string {
  return `$$${answerToLatex(answer)}$$`
}

export type AnswerSection = MathAnswerSpec & { explanation?: string }

/**
 * Parse the answer section: `lines` must start at the first marker. Each
 * marker's body runs until the next marker; `**Explain:**` takes the rest.
 */
export function parseAnswerSection(
  lines: readonly string[]
): { ok: true; section: AnswerSection } | { ok: false; reason: string } {
  const rawAnswers: string[] = []
  let toleranceRaw: string | undefined
  let explanation: string | undefined
  let i = 0
  while (i < lines.length) {
    const tr = lines[i].trim()
    const explainMatch = EXPLAIN_RE.exec(tr)
    if (explainMatch) {
      explanation = [explainMatch[1], ...lines.slice(i + 1)].join("\n").trim()
      if (!explanation) {
        return { ok: false, reason: "Explanation must not be empty." }
      }
      break
    }
    const answerMatch = ANSWER_RE.exec(tr)
    const toleranceMatch = TOLERANCE_RE.exec(tr)
    if (!answerMatch && !toleranceMatch) {
      if (tr === "") {
        i++
        continue
      }
      return {
        ok: false,
        reason: "Expected **Answer:**, **Tolerance:** or **Explain:**.",
      }
    }
    const body = [(answerMatch ?? toleranceMatch)![1]]
    i++
    while (i < lines.length && !isAnswerSectionMarker(lines[i])) {
      body.push(lines[i])
      i++
    }
    const joined = body.join("\n").trim()
    if (answerMatch) rawAnswers.push(joined)
    else if (toleranceRaw != null) {
      return { ok: false, reason: "Only one **Tolerance:** is allowed." }
    } else toleranceRaw = joined
  }

  if (rawAnswers.length === 0) {
    return { ok: false, reason: "An **Answer:** is required." }
  }
  const answers: MathAnswer[] = []
  for (const raw of rawAnswers) {
    const parsed = parseAnswerLatex(raw)
    if (!parsed.ok) return { ok: false, reason: parsed.reason }
    answers.push(parsed.answer)
  }
  if (answers.some((a) => a.kind !== answers[0].kind)) {
    return {
      ok: false,
      reason: "All **Answer:** lines must be matrices, or none of them.",
    }
  }

  let tolerance: number | undefined
  if (toleranceRaw != null) {
    tolerance = Number(toleranceRaw)
    if (!toleranceRaw || !Number.isFinite(tolerance) || tolerance < 0) {
      return {
        ok: false,
        reason: "**Tolerance:** must be a non-negative number.",
      }
    }
  }

  return {
    ok: true,
    section: {
      answers,
      ...(tolerance != null ? { tolerance } : {}),
      ...(explanation != null ? { explanation } : {}),
    },
  }
}
