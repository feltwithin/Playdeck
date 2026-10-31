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
 *
 * Fill in the formula: a `**Template:**` line (LaTeX) in place of the
 * inputs, with each blank written `\blank{key}` (alternates `\blank{a|b}`).
 * Each blank becomes a field; the stored template numbers them `\blank{0}`…
 *
 * Box plot: a `**Boxplot:**` line (axis, `fences`, `outliers`) plus one
 * `**Answer:**` of `part=value` pairs; see `boxplot.ts`.
 *
 * Plot the points: a `**Plot:**` line (axes and the given points) plus one
 * `**Answer:**` listing the points the student must add; see `plot.ts`.
 *
 * Shade a Venn diagram: a `**Venn:**` line (the sets) plus one `**Answer:**`
 * set expression; see `venn.ts`.
 *
 * Fill in a tree: a `**Tree:**` block of branches whose labels hold
 * `\blank{answer}`s, graded in place like a template; see `tree.ts`.
 *
 * Fill in the blanks from choices: a `**Choose:**` Markdown block whose
 * `[[a / b {correct}]]` slots the student picks from; see `choose.ts`.
 *
 * Boolean logic: a `**Logic:**`, `**TruthTable:**` or `**KMap:**` line (the
 * variables) plus its `**Answer:**` function(s); see `logic.ts`.
 */

import {
  decodeChoice,
  encodeChoice,
  parseChooseBody,
  type ChooseSpec,
} from "@/features/math-input/choose"
import {
  boxplotAnswerToLatex,
  isBoxplotLatex,
  parseBoxplotAnswer,
  parseBoxplotSpec,
  type BoxplotSpec,
} from "@/features/math-input/boxplot"
import {
  isPlotLatex,
  parsePlotAnswer,
  parsePlotSpec,
  plotAnswerToLatex,
  type PlotSpec,
} from "@/features/math-input/plot"
import {
  isLogicLatex,
  logicAnswersToLatex,
  parseLogicAnswers,
  parseLogicSpec,
  type LogicSpec,
} from "@/features/math-input/logic"
import { treeToLatex, parseTreeSpec, type TreeSpec } from "@/features/math-input/tree"
import {
  isVennLatex,
  parseVennAnswer,
  parseVennSpec,
  vennAnswerToLatex,
  type VennSpec,
} from "@/features/math-input/venn"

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
  /** LaTeX shown with the blanks `\blank{i}` in place; blank i is field i. */
  template?: string
  /** Drag-and-drop box plot; the one field's answer is its canonical encoding. */
  boxplot?: BoxplotSpec
  /** Tap points onto a grid; the one field's answer is the encoded points to add. */
  plot?: PlotSpec
  /** Tap regions of a Venn diagram; the one field's answer is the encoded shaded regions. */
  venn?: VennSpec
  /** A tree with blanks in its labels (`\blank{i}`); blank i is field i, graded in place. */
  tree?: TreeSpec
  /** Markdown with choice slots (`[[i]]`); slot i is field i, its answer the encoded option. */
  choose?: ChooseSpec
  /** A Boolean expression, truth table or K-map; each field's answer is an encoded truth table. */
  logic?: LogicSpec
}

export const MAX_INPUT_FIELDS = 6
export const MAX_TEMPLATE_BLANKS = 12

const ANSWER_RE = /^\*\*Answer:\*\*\s*(.*)$/
const TEMPLATE_RE = /^\*\*Template:\*\*\s*(.*)$/
const INPUT_RE = /^\*\*Input:\*\*\s*(.*)$/
const BOXPLOT_RE = /^\*\*Boxplot:\*\*\s*(.*)$/
const PLOT_RE = /^\*\*Plot:\*\*\s*(.*)$/
const VENN_RE = /^\*\*Venn:\*\*\s*(.*)$/
const TREE_RE = /^\*\*Tree:\*\*\s*(.*)$/
const CHOOSE_RE = /^\*\*Choose:\*\*\s*(.*)$/
const LOGIC_RE = /^\*\*(?:Logic|TruthTable|KMap):\*\*\s*(.*)$/
const ORDER_RE = /^\*\*Order:\*\*\s*(.*)$/
const TOLERANCE_RE = /^\*\*Tolerance:\*\*\s*(.*)$/
const EXPLAIN_RE = /^(?:\*\*Explain:\*\*|Explain:)\s*(.*)$/i

const MATRIX_ENV_RE = /^\\begin\{([pbBvV]?matrix)\}([\s\S]*)\\end\{\1\}$/

/** True when a block has an `**Answer:**` or `**Template:**` marker at the start of a line. */
export function hasAnswerMarker(text: string): boolean {
  return /^\s*\*\*(?:Answer|Template|Boxplot|Plot|Venn|Tree|Choose|Logic|TruthTable|KMap):\*\*/m.test(text)
}

/** True for a line that starts the answer section or follows it. */
export function isAnswerSectionMarker(line: string): boolean {
  const tr = line.trim()
  return (
    ANSWER_RE.test(tr) ||
    TEMPLATE_RE.test(tr) ||
    BOXPLOT_RE.test(tr) ||
    PLOT_RE.test(tr) ||
    VENN_RE.test(tr) ||
    TREE_RE.test(tr) ||
    CHOOSE_RE.test(tr) ||
    LOGIC_RE.test(tr) ||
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
  return (
    spec.fields.length === 1 &&
    !spec.fields[0].label &&
    !spec.anyOrder &&
    !spec.template &&
    !spec.boxplot &&
    !spec.plot &&
    !spec.venn &&
    !spec.tree &&
    !spec.choose &&
    !spec.logic
  )
}

const BLANK_OPEN = "\\blank{"

/**
 * Split a template at its `\blank{…}` groups (braces balanced inside):
 * `text` has one more entry than `blanks`. Null when a group never closes.
 */
function splitBlanks(template: string): { text: string[]; blanks: string[] } | null {
  const text: string[] = []
  const blanks: string[] = []
  let rest = template
  for (;;) {
    const start = rest.indexOf(BLANK_OPEN)
    if (start < 0) break
    let depth = 1
    let end = start + BLANK_OPEN.length
    for (; end < rest.length && depth > 0; end++) {
      if (rest[end] === "\\") end++
      else if (rest[end] === "{") depth++
      else if (rest[end] === "}") depth--
    }
    if (depth > 0) return null
    text.push(rest.slice(0, start))
    blanks.push(rest.slice(start + BLANK_OPEN.length, end - 1))
    rest = rest.slice(end)
  }
  text.push(rest)
  return { text, blanks }
}

/** Split a blank's key at top-level `|` into its accepted answers. */
function splitAlternates(key: string): string[] {
  const parts: string[] = []
  let depth = 0
  let from = 0
  for (let i = 0; i < key.length; i++) {
    const ch = key[i]
    if (ch === "\\") i++
    else if (ch === "{") depth++
    else if (ch === "}") depth--
    else if (ch === "|" && depth === 0) {
      parts.push(key.slice(from, i))
      from = i + 1
    }
  }
  parts.push(key.slice(from))
  return parts.map((part) => part.trim())
}

/**
 * Parse an authored `**Template:**`: each `\blank{key}` becomes a field and
 * the template keeps `\blank{0}`, `\blank{1}`… in its place.
 */
export function parseTemplate(
  raw: string
):
  | { ok: true; template: string; fields: MathInputField[] }
  | { ok: false; reason: string } {
  return parseBlanks(unwrapMath(raw), "A **Template:**")
}

/** Parse the labels of a `**Tree:**`: blanks are numbered across all of them, in order. */
export function parseTreeLabels(
  labels: readonly string[]
):
  | { ok: true; labels: string[]; fields: MathInputField[] }
  | { ok: false; reason: string } {
  const parsed = parseBlanks(labels.join(LABEL_SEP), "A **Tree:**")
  if (!parsed.ok) return parsed
  return { ok: true, labels: parsed.template.split(LABEL_SEP), fields: parsed.fields }
}

const LABEL_SEP = "\u0001"

function parseBlanks(
  text: string,
  who: string
):
  | { ok: true; template: string; fields: MathInputField[] }
  | { ok: false; reason: string } {
  const split = splitBlanks(text)
  if (!split) return { ok: false, reason: "A \\blank{…} never closes." }
  if (split.blanks.length === 0) {
    return { ok: false, reason: `${who} needs at least one \\blank{answer}.` }
  }
  if (split.blanks.length > MAX_TEMPLATE_BLANKS) {
    return {
      ok: false,
      reason: `${who} allows at most ${MAX_TEMPLATE_BLANKS} blanks.`,
    }
  }
  const fields: MathInputField[] = []
  for (const key of split.blanks) {
    const answers: MathAnswer[] = []
    for (const alt of splitAlternates(key)) {
      const parsed = parseAnswerLatex(alt)
      if (!parsed.ok) return { ok: false, reason: `Blank ${fields.length + 1}: ${parsed.reason}` }
      if (parsed.answer.kind !== "expression") {
        return { ok: false, reason: "A template blank can't be a matrix." }
      }
      answers.push(parsed.answer)
    }
    fields.push({ answers })
  }
  const template = split.text
    .map((text, i) => (i < split.blanks.length ? `${text}${BLANK_OPEN}${i}}` : text))
    .join("")
  return { ok: true, template, fields }
}

/** A stored template with blank i replaced by `fill(i)`. */
export function fillTemplate(template: string, fill: (index: number) => string): string {
  const split = splitBlanks(template)
  if (!split) return template
  return split.text
    .map((text, i) => (i < split.blanks.length ? `${text}${fill(Number(split.blanks[i]))}` : text))
    .join("")
}

/** MathLive's id for blank i (`\placeholder[id]{}` prompts). */
export function templatePromptId(index: number): string {
  return `b${index}`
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
  if (spec.boxplot) {
    const a = answers[0]
    return a?.kind === "expression" && isBoxplotLatex(a.latex)
      ? boxplotAnswerToLatex(spec.boxplot, a.latex)
      : "\\text{(no plot)}"
  }
  if (spec.plot) {
    const a = answers[0]
    return a?.kind === "expression" && isPlotLatex(a.latex)
      ? plotAnswerToLatex(a.latex)
      : "\\text{(no points)}"
  }
  if (spec.venn) {
    const a = answers[0]
    return a?.kind === "expression" && isVennLatex(a.latex)
      ? vennAnswerToLatex(spec.venn, a.latex)
      : "\\text{(nothing shaded)}"
  }
  if (spec.logic) {
    return logicAnswersToLatex(
      spec.logic,
      answers.map((a) => (a?.kind === "expression" && isLogicLatex(a.latex) ? a.latex : undefined))
    )
  }
  if (spec.choose) {
    const choose = spec.choose
    return answers
      .map((answer, i) => {
        const index = answer?.kind === "expression" ? decodeChoice(answer.latex) : null
        const option = index != null ? choose.options[i]?.[index] : undefined
        return `(${i + 1})\\ ${option != null ? labelToLatex(option) : "\\text{?}"}`
      })
      .join(",\\quad ")
  }
  if (spec.tree) {
    return treeToLatex(spec.tree, (label) =>
      fillTemplate(label, (i) =>
        answers[i] ? `\\boxed{${answerToLatex(answers[i])}}` : "\\boxed{\\phantom{0}}"
      )
    )
  }
  if (spec.template) {
    return fillTemplate(spec.template, (i) =>
      answers[i] ? `\\boxed{${answerToLatex(answers[i])}}` : "\\boxed{\\phantom{0}}"
    )
  }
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
  let templateRaw: string | undefined
  let boxplotRaw: string | undefined
  let plotRaw: string | undefined
  let vennRaw: string | undefined
  let treeRaw: string | undefined
  let chooseRaw: string | undefined
  let logicRaw: { marker: "Logic" | "TruthTable" | "KMap"; body: string } | undefined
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
    const templateMatch = TEMPLATE_RE.exec(tr)
    const boxplotMatch = BOXPLOT_RE.exec(tr)
    const plotMatch = PLOT_RE.exec(tr)
    const vennMatch = VENN_RE.exec(tr)
    const treeMatch = TREE_RE.exec(tr)
    const chooseMatch = CHOOSE_RE.exec(tr)
    const logicMatch = LOGIC_RE.exec(tr)
    const inputMatch = INPUT_RE.exec(tr)
    const orderMatch = ORDER_RE.exec(tr)
    const toleranceMatch = TOLERANCE_RE.exec(tr)
    const match =
      answerMatch ??
      templateMatch ??
      boxplotMatch ??
      plotMatch ??
      vennMatch ??
      treeMatch ??
      chooseMatch ??
      logicMatch ??
      inputMatch ??
      orderMatch ??
      toleranceMatch
    if (!match) {
      if (tr === "") {
        i++
        continue
      }
      return {
        ok: false,
        reason:
          "Expected **Input:**, **Answer:**, **Template:**, **Logic:**, **Order:**, **Tolerance:** or **Explain:**.",
      }
    }
    const body = [match[1]]
    i++
    while (i < lines.length && !isAnswerSectionMarker(lines[i])) {
      body.push(lines[i])
      i++
    }
    const joined = body.join("\n").trim()
    if (templateMatch) {
      if (templateRaw != null) {
        return { ok: false, reason: "Only one **Template:** is allowed." }
      }
      templateRaw = joined
    } else if (boxplotMatch) {
      if (boxplotRaw != null) {
        return { ok: false, reason: "Only one **Boxplot:** is allowed." }
      }
      boxplotRaw = joined
    } else if (plotMatch) {
      if (plotRaw != null) {
        return { ok: false, reason: "Only one **Plot:** is allowed." }
      }
      plotRaw = joined
    } else if (vennMatch) {
      if (vennRaw != null) {
        return { ok: false, reason: "Only one **Venn:** is allowed." }
      }
      vennRaw = joined
    } else if (treeMatch) {
      if (treeRaw != null) {
        return { ok: false, reason: "Only one **Tree:** is allowed." }
      }
      treeRaw = joined
    } else if (chooseMatch) {
      if (chooseRaw != null) {
        return { ok: false, reason: "Only one **Choose:** is allowed." }
      }
      chooseRaw = joined
    } else if (logicMatch) {
      if (logicRaw != null) {
        return { ok: false, reason: "Only one **Logic:**, **TruthTable:** or **KMap:** is allowed." }
      }
      const marker = /^\*\*(\w+):/.exec(tr)![1] as "Logic" | "TruthTable" | "KMap"
      logicRaw = { marker, body: joined }
    } else if (inputMatch) {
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

  let template: string | undefined
  let boxplot: BoxplotSpec | undefined
  let plot: PlotSpec | undefined
  let venn: VennSpec | undefined
  let tree: TreeSpec | undefined
  let choose: ChooseSpec | undefined
  let logic: LogicSpec | undefined
  const fields: MathInputField[] = []
  if (logicRaw != null) {
    if (
      chooseRaw != null || vennRaw != null || treeRaw != null || plotRaw != null || boxplotRaw != null ||
      templateRaw != null || usesInputs || orderRaw != null || toleranceRaw != null
    ) {
      return {
        ok: false,
        reason: `A **${logicRaw.marker}:** takes only its **Answer:** line(s) (and **Explain:**).`,
      }
    }
    const spec = parseLogicSpec(logicRaw.marker, logicRaw.body)
    if (!spec.ok) return spec
    const parsed = parseLogicAnswers(spec.value, rawFields[0]?.answers ?? [])
    if (!parsed.ok) return parsed
    logic = spec.value
    rawFields.length = 0
    fields.push(...parsed.value.map((latex) => ({ answers: [{ kind: "expression" as const, latex }] })))
  } else if (chooseRaw != null) {
    if (
      vennRaw != null || treeRaw != null || plotRaw != null || boxplotRaw != null ||
      templateRaw != null || rawFields.length > 0 || orderRaw != null || toleranceRaw != null
    ) {
      return {
        ok: false,
        reason: "A **Choose:** holds its answers in [[…]] blanks; drop the other answer lines (only **Explain:** may follow).",
      }
    }
    const parsed = parseChooseBody(chooseRaw, MAX_TEMPLATE_BLANKS)
    if (!parsed.ok) return parsed
    choose = parsed.spec
    fields.push(
      ...parsed.correct.map((index) => ({
        answers: [{ kind: "expression" as const, latex: encodeChoice(index) }],
      }))
    )
  } else if (vennRaw != null) {
    if (plotRaw != null || boxplotRaw != null || templateRaw != null || treeRaw != null || usesInputs || orderRaw != null) {
      return {
        ok: false,
        reason: "A **Venn:** takes one **Answer:** and nothing else (no **Plot:**, **Boxplot:**, **Input:**, **Template:**, **Tree:** or **Order:**).",
      }
    }
    if (rawFields.length !== 1 || rawFields[0].answers.length !== 1) {
      return { ok: false, reason: "A **Venn:** needs exactly one **Answer:** line." }
    }
    const spec = parseVennSpec(vennRaw)
    if (!spec.ok) return spec
    const answer = parseVennAnswer(spec.spec, rawFields[0].answers[0])
    if (!answer.ok) return answer
    venn = spec.spec
    rawFields.length = 0
    fields.push({ answers: [{ kind: "expression", latex: answer.latex }] })
  } else if (treeRaw != null) {
    if (plotRaw != null || boxplotRaw != null || templateRaw != null || rawFields.length > 0 || orderRaw != null) {
      return {
        ok: false,
        reason: "A **Tree:** holds its answers in \\blank{…}; drop the **Answer:**/**Input:**/**Template:**/**Order:** lines.",
      }
    }
    const nodes = parseTreeSpec(treeRaw)
    if (!nodes.ok) return nodes
    const parsed = parseTreeLabels(nodes.nodes.flatMap((n) => [n.edge, n.node]))
    if (!parsed.ok) return parsed
    tree = {
      ...(nodes.root ? { root: nodes.root } : {}),
      nodes: nodes.nodes.map((n, i) => ({
        parent: n.parent,
        edge: parsed.labels[2 * i],
        node: parsed.labels[2 * i + 1],
      })),
    }
    fields.push(...parsed.fields)
  } else if (plotRaw != null) {
    if (boxplotRaw != null || templateRaw != null || usesInputs || orderRaw != null) {
      return {
        ok: false,
        reason: "A **Plot:** takes one **Answer:** and nothing else (no **Boxplot:**, **Input:**, **Template:** or **Order:**).",
      }
    }
    if (rawFields.length !== 1 || rawFields[0].answers.length !== 1) {
      return { ok: false, reason: "A **Plot:** needs exactly one **Answer:** line." }
    }
    const spec = parsePlotSpec(plotRaw)
    if (!spec.ok) return spec
    const answer = parsePlotAnswer(spec.spec, rawFields[0].answers[0])
    if (!answer.ok) return answer
    plot = spec.spec
    rawFields.length = 0
    fields.push({ answers: [{ kind: "expression", latex: answer.latex }] })
  } else if (boxplotRaw != null) {
    if (templateRaw != null || usesInputs || orderRaw != null) {
      return {
        ok: false,
        reason: "A **Boxplot:** takes one **Answer:** and nothing else (no **Input:**, **Template:** or **Order:**).",
      }
    }
    if (rawFields.length !== 1 || rawFields[0].answers.length !== 1) {
      return { ok: false, reason: "A **Boxplot:** needs exactly one **Answer:** line." }
    }
    const spec = parseBoxplotSpec(boxplotRaw)
    if (!spec.ok) return spec
    const answer = parseBoxplotAnswer(spec.spec, rawFields[0].answers[0])
    if (!answer.ok) return answer
    boxplot = spec.spec
    rawFields.length = 0
    fields.push({ answers: [{ kind: "expression", latex: answer.latex }] })
  } else if (templateRaw != null) {
    if (rawFields.length > 0) {
      return {
        ok: false,
        reason: "A **Template:** holds its answers in \\blank{…}; drop the **Answer:**/**Input:** lines.",
      }
    }
    if (orderRaw != null) {
      return { ok: false, reason: "**Order:** doesn't apply to a **Template:**." }
    }
    const parsed = parseTemplate(templateRaw)
    if (!parsed.ok) return parsed
    template = parsed.template
    fields.push(...parsed.fields)
  } else if (rawFields.length === 0) {
    return { ok: false, reason: "An **Answer:** is required." }
  }
  if (rawFields.length > MAX_INPUT_FIELDS) {
    return {
      ok: false,
      reason: `At most ${MAX_INPUT_FIELDS} **Input:** lines are allowed.`,
    }
  }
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
      ...(template != null ? { template } : {}),
      ...(boxplot != null ? { boxplot } : {}),
      ...(plot != null ? { plot } : {}),
      ...(venn != null ? { venn } : {}),
      ...(tree != null ? { tree } : {}),
      ...(choose != null ? { choose } : {}),
      ...(logic != null ? { logic } : {}),
      ...(explanation != null ? { explanation } : {}),
    },
  }
}
