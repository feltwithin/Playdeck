/**
 * Question slide body (under the slide `#` title): optional `##` kicker, `?` prompt,
 * `1.`…`n.` answers (2–6), exactly one `{correct}` marker, and an optional
 * `**Explain:** …` answer explanation after the answers.
 *
 * Each answer starts on its `N.` line and may continue on following lines
 * (for multi-line TeX like `\matrix{...}` split across lines). Continuation
 * lines are non-blank lines that do not start a new `M.` answer; they are
 * joined with `\n`. A blank line ends the current answer (consistent with
 * inline `$…$` math, which cannot span a blank line). Blank lines between
 * answers are allowed. `{correct}` may appear on any line of the answer.
 *
 * The explanation marker is `**Explain:**` (or `Explain:`, case-insensitive)
 * on its own line after the answers; the rest of the slide body is the
 * explanation Markdown, shown when the question ends.
 *
 * Typed-answer (math input) questions replace the numbered answers with one
 * or more `**Answer:**` lines (plus optional `**Tolerance:**` and
 * `**Explain:**`), or several `**Input:**` fields each with its answers
 * (plus optional `**Order:** any`); see `features/math-input/answer.ts`. They carry `input`
 * and two synthetic options — "Correct" (index 0) and "Incorrect" — so the
 * live pipeline (submissions, tallies, scoring) treats them like an MCQ:
 * the student's device grades the typed answer and submits 0 or 1.
 */

import {
  answerToLatex,
  hasAnswerMarker,
  isAnswerSectionMarker,
  isSingleInput,
  parseAnswerSection,
  type MathAnswerSpec,
} from "@/features/math-input/answer"

export type QuestionOption = {
  text: string
  isCorrect: boolean
}

export type QuestionBlock = {
  type: "question"
  questionKey: string
  kicker?: string
  prompt: string
  options: readonly QuestionOption[]
  correctOptionIndex: number
  /** Markdown shown with the results when the question ends. */
  explanation?: string
  /** Typed-answer question: what the student must enter. */
  input?: MathAnswerSpec
}

/** Option indices for typed-answer questions (see the module comment). */
export const INPUT_CORRECT_INDEX = 0
export const INPUT_INCORRECT_INDEX = 1
export const INPUT_OPTIONS: readonly QuestionOption[] = [
  { text: "Correct", isCorrect: true },
  { text: "Incorrect", isCorrect: false },
]

export type InvalidQuestionBlock = {
  type: "question"
  message: string
}

export type ParseQuestionResult =
  | { kind: "question"; block: QuestionBlock }
  | { kind: "invalid-question"; block: InvalidQuestionBlock }
  | { kind: "not-question" }

const CORRECT_MARKER_RE = /\{correct\}/gi
const CHOICE_SLOT_RE = /\[\[[\s\S]*?\]\]/g
const EXPLAIN_MARKER_RE = /^(?:\*\*Explain:\*\*|Explain:)\s*(.*)$/i

/** Minimal valid question body for editor snippets. */
export const DEFAULT_QUESTION_SLIDE_BODY = `## Warm-up

? Your question here?

1. Correct answer {correct}
2. Second choice
3. Third choice
4. Fourth choice

**Explain:** Explain why the correct answer is right.
`

/** Full slide chunk (title + body) for “Add question” in the deck editor. */
export const DEFAULT_QUESTION_SLIDE_CHUNK = `# Question\n\n${DEFAULT_QUESTION_SLIDE_BODY}`

/** Append a new slide after `---` (deck document convention). */
export function appendQuestionSlideMarkdown(existing: string): string {
  const t = existing.trimEnd()
  if (!t) return DEFAULT_QUESTION_SLIDE_CHUNK
  return `${t}\n---\n\n${DEFAULT_QUESTION_SLIDE_CHUNK}`
}

/** Deterministic short id from question identity fields (browser-safe). */
export function computeQuestionKey(parts: {
  title?: string
  kicker?: string
  prompt: string
  options: readonly string[]
  correctOptionIndex: number
  explanation?: string
}): string {
  const t = (parts.title ?? "").trim()
  const k = (parts.kicker ?? "").trim()
  const p = parts.prompt.trim()
  const opts = parts.options.map((o) => o.trim()).join("\u001e")
  const e = (parts.explanation ?? "").trim()
  const s = `${t}\u001f${k}\u001f${p}\u001f${opts}\u001f${parts.correctOptionIndex}\u001f${e}`
  let h = 5381
  for (let i = 0; i < s.length; i++) {
    h = (h * 33) ^ s.charCodeAt(i)
  }
  return `question_${(h >>> 0).toString(36)}`
}

export function parseQuestionSlideBody(args: {
  slideTitle?: string
  body: string
}): ParseQuestionResult {
  return parseQuestionSegment(args)
}

function invalidQuestion(message: string): ParseQuestionResult {
  return {
    kind: "invalid-question",
    block: {
      type: "question",
      message,
    },
  }
}

function parseQuestionSegment(args: {
  slideTitle?: string
  body: string
}): ParseQuestionResult {
  const { slideTitle, body } = args
  const lines = body.replace(/\r\n/g, "\n").split("\n")
  let i = 0
  while (i < lines.length && lines[i].trim() === "") i++

  let kicker: string | undefined
  const maybeKicker = lines[i]?.trim() ?? ""
  const h2 = /^##\s+(.+)$/.exec(maybeKicker)
  if (h2) {
    kicker = h2[1].trim()
    i++
    while (i < lines.length && lines[i].trim() === "") i++
  }

  // `{correct}` inside a `**Choose:**` blank marks that blank's option, not an MCQ answer.
  const hasCorrectMarker = CORRECT_MARKER_RE.test(body.replace(CHOICE_SLOT_RE, ""))
  CORRECT_MARKER_RE.lastIndex = 0
  const titleActivatesQuestion = /^\s*question\b/i.test(slideTitle ?? "")
  const firstLine = lines[i]?.trim() ?? ""

  if (firstLine === "" && !hasCorrectMarker && !titleActivatesQuestion) {
    return { kind: "not-question" }
  }

  if (!firstLine.startsWith("?")) {
    return hasCorrectMarker || titleActivatesQuestion
      ? invalidQuestion(
        "Question slides must start with a prompt line beginning with `?`.",
      )
      : { kind: "not-question" }
  }

  const firstPrompt = firstLine.replace(/^\?+\s*/, "").trim()
  if (!firstPrompt) {
    return invalidQuestion(
      "Question slides must start with a prompt line beginning with `?`.",
    )
  }

  const promptParts: string[] = [firstPrompt]
  i++

  const hasInputMarker = hasAnswerMarker(body)
  while (i < lines.length) {
    const line = lines[i] ?? ""
    const trimmed = line.trim()
    if (/^\s*1\.(?:\s|$)/.test(line)) {
      break
    }
    if (hasInputMarker && isAnswerSectionMarker(line)) {
      break
    }
    if (/^\d+\.(?:\s|$)/.test(trimmed)) {
      return invalidQuestion(
        "Question slides must have answers numbered sequentially from `1.`.",
      )
    }
    promptParts.push(line)
    i++
  }

  const prompt = promptParts.join("\n").trim()

  while (i < lines.length && lines[i].trim() === "") i++

  if (hasInputMarker && i < lines.length && isAnswerSectionMarker(lines[i])) {
    if (hasCorrectMarker) {
      return invalidQuestion(
        "Use either numbered answers with `{correct}` or `**Answer:**`, not both.",
      )
    }
    return parseInputQuestion({ slideTitle, kicker, prompt, lines: lines.slice(i) })
  }

  const options: QuestionOption[] = []
  let correctCount = 0
  let correctOptionIndex = -1
  let expected = 1

  while (expected <= 6) {
    while (i < lines.length && lines[i].trim() === "") i++
    const line = lines[i]
    if (line == null) break
    const match = new RegExp(`^\\s*${expected}\\.(?:\\s+(.*))?$`).exec(line)
    if (!match) break

    const rawParts: string[] = [match[1] ?? ""]
    let j = i + 1
    while (j < lines.length) {
      const cont = lines[j] ?? ""
      if (cont.trim() === "") break
      if (/^\s*\d+\.(?:\s|$)/.test(cont)) break
      if (EXPLAIN_MARKER_RE.test(cont.trim())) break
      rawParts.push(cont)
      j++
    }

    const rawText = rawParts.join("\n")
    const markers = rawText.match(CORRECT_MARKER_RE)?.length ?? 0
    CORRECT_MARKER_RE.lastIndex = 0
    const text = rawText.replace(CORRECT_MARKER_RE, "").trim()
    CORRECT_MARKER_RE.lastIndex = 0

    if (!text) {
      return invalidQuestion("Question answers cannot be empty.")
    }

    const isCorrect = markers > 0
    correctCount += markers
    if (isCorrect && correctOptionIndex === -1) {
      correctOptionIndex = options.length
    }

    options.push({ text, isCorrect })
    expected++
    i = j
  }

  while (i < lines.length && lines[i].trim() === "") i++
  if (options.length < 2 || /^\s*7\.(?:\s|$)/.test(lines[i] ?? "")) {
    return hasCorrectMarker || titleActivatesQuestion
      ? invalidQuestion("Question slides must have between 2 and 6 answers.")
      : { kind: "not-question" }
  }

  if (correctCount !== 1) {
    return hasCorrectMarker || titleActivatesQuestion
      ? invalidQuestion(
        "Question slides must have exactly one `{correct}` answer.",
      )
      : { kind: "not-question" }
  }

  while (i < lines.length && lines[i].trim() === "") i++
  let explanation: string | undefined
  if (i < lines.length) {
    const explainMatch = EXPLAIN_MARKER_RE.exec(lines[i]?.trim() ?? "")
    if (!explainMatch) {
      return invalidQuestion(
        "Question slides may only contain an optional `##` kicker, the prompt, the answers, and an optional `**Explain:**` line.",
      )
    }
    const explainParts: string[] = [explainMatch[1] ?? ""]
    i++
    while (i < lines.length) {
      explainParts.push(lines[i] ?? "")
      i++
    }
    const text = explainParts.join("\n").trim()
    if (!text) {
      return invalidQuestion("Question explanations must not be empty.")
    }
    explanation = text
  }

  const title = slideTitle?.trim() || undefined
  const questionKey = computeQuestionKey({
    title,
    kicker,
    prompt,
    options: options.map((option) => option.text),
    correctOptionIndex,
    ...(explanation != null ? { explanation } : {}),
  })

  return {
    kind: "question",
    block: {
      type: "question",
      questionKey,
      ...(kicker ? { kicker } : {}),
      prompt,
      options,
      correctOptionIndex,
      ...(explanation != null ? { explanation } : {}),
    },
  }
}

function parseInputQuestion(args: {
  slideTitle?: string
  kicker?: string
  prompt: string
  lines: string[]
}): ParseQuestionResult {
  const parsed = parseAnswerSection(args.lines)
  if (!parsed.ok) return invalidQuestion(parsed.reason)
  const { fields, tolerance, anyOrder, template, boxplot, plot, venn, tree, choose, logic, explanation } =
    parsed.section
  const input: MathAnswerSpec = {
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
  }
  const title = args.slideTitle?.trim() || undefined
  // Single-input keys are unchanged from before inputs existed.
  const answerKeys = isSingleInput(input)
    ? fields[0].answers.map(answerToLatex)
    : [
        anyOrder ? "\u0000any" : "\u0000ordered",
        ...(template != null ? [`\u0000template${template}`] : []),
        ...(boxplot != null ? [`\u0000boxplot${JSON.stringify(boxplot)}`] : []),
        ...(plot != null ? [`\u0000plot${JSON.stringify(plot)}`] : []),
        ...(venn != null ? [`\u0000venn${JSON.stringify(venn)}`] : []),
        ...(tree != null ? [`\u0000tree${JSON.stringify(tree)}`] : []),
        ...(choose != null ? [`\u0000choose${JSON.stringify(choose)}`] : []),
        ...(logic != null ? [`\u0000logic${JSON.stringify(logic)}`] : []),
        ...fields.map(
          (field) =>
            `${field.label ?? ""}\u001d${field.answers.map(answerToLatex).join("\u001d")}`
        ),
      ]
  const questionKey = computeQuestionKey({
    title,
    kicker: args.kicker,
    prompt: args.prompt,
    // Distinct from any MCQ: the answers stand in for the options.
    options: ["\u0000input", ...answerKeys, String(tolerance ?? "")],
    correctOptionIndex: INPUT_CORRECT_INDEX,
    ...(explanation != null ? { explanation } : {}),
  })
  return {
    kind: "question",
    block: {
      type: "question",
      questionKey,
      ...(args.kicker ? { kicker: args.kicker } : {}),
      prompt: args.prompt,
      options: INPUT_OPTIONS,
      correctOptionIndex: INPUT_CORRECT_INDEX,
      ...(explanation != null ? { explanation } : {}),
      input,
    },
  }
}
