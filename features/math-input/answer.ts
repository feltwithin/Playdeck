/**
 * Typed (math-input) answers, shared by TakeAway lessons and live decks.
 *
 * Authoring: after the `?` prompt, one or more `**Answer:**` markers (LaTeX,
 * `$…$` optional), an optional `**Tolerance:**` and an optional
 * `**Explain:**` (rest of the block). A `pmatrix`/`bmatrix`/`matrix` answer
 * makes a matrix input; anything else is a single expression.
 *
 * Several inputs: start each with `**Input:** <label>` (inline Markdown,
 * e.g. `$k =$`, may be empty) followed by its `**Answer:**` lines. An
 * `**Order:** any` line lets the student fill the inputs in any order (for
 * "find all values" questions); otherwise each input is graded in place.
 */

/** An expected answer or a student's response. Matrix cells are LaTeX. */
export type MathAnswer =
  { kind: "expression"; latex: string } | { kind: "matrix"; rows: string[][] }

/** One input box the student fills in. */
export type MathInputField = {
  /** Inline Markdown shown before the box, e.g. `$k =$`. */
  label?: string
  /** Accepted answers, all of the same kind; matching any one is correct. */
  answers: MathAnswer[]
}

export type MathAnswerSpec = {
  /** One or more inputs (at most `MAX_INPUT_FIELDS`). */
  fields: MathInputField[]
  /** Absolute tolerance for numeric comparison (default: exact). */
  tolerance?: number
  /** Inputs may be filled in any order (each response matches one field). */
  anyOrder?: boolean
}

export const MAX_INPUT_FIELDS = 6

const ANSWER_RE = /^\*\*Answer:\*\*\s*(.*)$/
const INPUT_RE = /^\*\*Input:\*\*\s*(.*)$/
const ORDER_RE = /^\*\*Order:\*\*\s*(.*)$/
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
  return (
    ANSWER_RE.test(tr) ||
    INPUT_RE.test(tr) ||
    ORDER_RE.test(tr) ||
    TOLERANCE_RE.test(tr) ||
    EXPLAIN_RE.test(tr)
  )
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

function escapeLatexText(text: string): string {
  const named: Record<string, string> = {
    "\\": "\\textbackslash{}",
    "^": "\\textasciicircum{}",
    "~": "\\textasciitilde{}",
  }
  return text.replace(/[\\{}$&#%_^~]/g, (ch) => named[ch] ?? `\\${ch}`)
}

/** A field label as LaTeX: `$…$` spans as math, other text in `\text{}`. */
export function labelToLatex(label: string): string {
  return label
    .split(/(\$[^$]*\$)/)
    .map((part) => {
      if (/^\$[^$]*\$$/.test(part)) return part.slice(1, -1).trim()
      const text = part.trim()
      return text ? `\\text{${escapeLatexText(text)}}` : ""
    })
    .filter(Boolean)
    .join(" ")
}

/** True for an old-style question: one input without a label. */
export function isSingleInput(spec: MathAnswerSpec): boolean {
  return spec.fields.length === 1 && !spec.fields[0].label && !spec.anyOrder
}

function labelledLatex(field: MathInputField, answer: MathAnswer): string {
  const label = field.label ? labelToLatex(field.label) : ""
  return label ? `${label} ${answerToLatex(answer)}` : answerToLatex(answer)
}

/**
 * One LaTeX line for answers given per field (expected or typed): each with
 * its label, comma-separated. Any-order responses are sorted so equal sets
 * read the same.
 */
export function fieldsToLatex(
  spec: MathAnswerSpec,
  answers: readonly MathAnswer[]
): string {
  if (answers.length === 1 && isSingleInput(spec)) {
    return answerToLatex(answers[0])
  }
  const parts = answers.map((answer, i) =>
    labelledLatex(spec.fields[i] ?? spec.fields[0], answer)
  )
  if (spec.anyOrder) parts.sort()
  return parts.join(",\\quad ")
}

/** LaTeX for the expected answer (each field's first accepted answer). */
export function expectedAnswerLatex(spec: MathAnswerSpec): string {
  return fieldsToLatex(
    spec,
    spec.fields.map((field) => field.answers[0])
  )
}

export type AnswerSection = MathAnswerSpec & { explanation?: string }

/**
 * Parse the answer section: `lines` must start at the first marker. Each
 * marker's body runs until the next marker; `**Explain:**` takes the rest.
 */
export function parseAnswerSection(
  lines: readonly string[]
): { ok: true; section: AnswerSection } | { ok: false; reason: string } {
  // Raw answers per field; without `**Input:**` there is one unlabeled field.
  const rawFields: { label?: string; answers: string[] }[] = []
  let usesInputs = false
  let toleranceRaw: string | undefined
  let orderRaw: string | undefined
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
    const inputMatch = INPUT_RE.exec(tr)
    const orderMatch = ORDER_RE.exec(tr)
    const toleranceMatch = TOLERANCE_RE.exec(tr)
    const match = answerMatch ?? inputMatch ?? orderMatch ?? toleranceMatch
    if (!match) {
      if (tr === "") {
        i++
        continue
      }
      return {
        ok: false,
        reason:
          "Expected **Input:**, **Answer:**, **Order:**, **Tolerance:** or **Explain:**.",
      }
    }
    const body = [match[1]]
    i++
    while (i < lines.length && !isAnswerSectionMarker(lines[i])) {
      body.push(lines[i])
      i++
    }
    const joined = body.join("\n").trim()
    if (inputMatch) {
      if (rawFields.length > 0 && !usesInputs) {
        return {
          ok: false,
          reason:
            "Put every **Answer:** under an **Input:** when using inputs.",
        }
      }
      usesInputs = true
      rawFields.push({ ...(joined ? { label: joined } : {}), answers: [] })
    } else if (answerMatch) {
      if (rawFields.length === 0) rawFields.push({ answers: [] })
      rawFields[rawFields.length - 1].answers.push(joined)
    } else if (orderMatch) {
      if (orderRaw != null) {
        return { ok: false, reason: "Only one **Order:** is allowed." }
      }
      orderRaw = joined
    } else if (toleranceRaw != null) {
      return { ok: false, reason: "Only one **Tolerance:** is allowed." }
    } else toleranceRaw = joined
  }

  if (rawFields.length === 0) {
    return { ok: false, reason: "An **Answer:** is required." }
  }
  if (rawFields.length > MAX_INPUT_FIELDS) {
    return {
      ok: false,
      reason: `At most ${MAX_INPUT_FIELDS} **Input:** lines are allowed.`,
    }
  }
  const fields: MathInputField[] = []
  for (const raw of rawFields) {
    if (raw.answers.length === 0) {
      return { ok: false, reason: "Each **Input:** needs an **Answer:**." }
    }
    const answers: MathAnswer[] = []
    for (const text of raw.answers) {
      const parsed = parseAnswerLatex(text)
      if (!parsed.ok) return { ok: false, reason: parsed.reason }
      answers.push(parsed.answer)
    }
    if (answers.some((a) => a.kind !== answers[0].kind)) {
      return {
        ok: false,
        reason: usesInputs
          ? "An **Input:**'s answers must all be matrices, or none of them."
          : "All **Answer:** lines must be matrices, or none of them.",
      }
    }
    fields.push({ ...(raw.label ? { label: raw.label } : {}), answers })
  }

  let anyOrder = false
  if (orderRaw != null) {
    if (orderRaw.toLowerCase() !== "any") {
      return { ok: false, reason: "**Order:** must be `any`." }
    }
    anyOrder = true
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
      fields,
      ...(tolerance != null ? { tolerance } : {}),
      ...(anyOrder ? { anyOrder } : {}),
      ...(explanation != null ? { explanation } : {}),
    },
  }
}
