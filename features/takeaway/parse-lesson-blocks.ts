/**
 * Blocked lesson Markdown contract (Math Academy–style):
 *
 * - Split screens with a horizontal rule on its own line: `---` (surrounded by newlines).
 * - Content block: any Markdown segment that is not an MCQ (optional leading `## Title` for the card).
 * - MCQ block (exactly five options, one correct):
 *   - Optional `## Title`
 *   - Prompt: lines starting with `?` on the first line (the `?` is stripped); continuation lines until `1.` … `5.` options begin.
 *   - Options: lines `1.` … `5.` (ordered, one line each).
 *   - `**Correct:**` followed by `1`–`5` or `A`–`E` (case-insensitive).
 *   - `**Explain:**` followed by explanation (rest of block; may span lines).
 * - Reveal block (open question, stepped solution):
 *   - Optional `## Title`
 *   - Prompt: first line starts with `?`; continuation lines until the first `**Step:**`.
 *   - One or more `**Step:**` markers; each step runs until the next marker (may span lines).
 *   - Optional final `**Answer:**` (rest of block), shown as the last step.
 * - Input block (typed answer, graded by equivalence; no options, no steps):
 *   - Optional `## Title`
 *   - Prompt: first line starts with `?`; continuation lines until the first marker.
 *   - One or more `**Answer:**` (LaTeX, `$…$` optional). A `pmatrix`/`bmatrix`/
 *     `matrix` answer makes it a matrix input; anything else is an expression.
 *   - Optional `**Tolerance:**` (absolute, e.g. `0.01`).
 *   - `**Explain:**` (rest of block), required.
 */

import {
  hasAnswerMarker,
  isAnswerSectionMarker,
  parseAnswerSection,
  type MathAnswerSpec,
} from "@/features/math-input/answer"

export type ContentBlock = {
  type: "content"
  title?: string
  markdown: string
}

export type McqBlock = {
  type: "mcq"
  title?: string
  prompt: string
  /** Five from lesson Markdown; questions saved from a live deck keep their 2–6. */
  options: string[]
  /** The correct option; for a multi-select, the first of `correctIndices`. */
  correctIndex: number
  /** Set only on a "select all that apply" MCQ: every correct option, ascending (2+). */
  correctIndices?: number[]
  explanation: string
}

/** The options a right answer picks, ascending: one, or several for a multi-select. */
export function mcqAnswerKey(block: {
  correctIndex?: number
  correctIndices?: readonly number[]
}): number[] {
  if (block.correctIndices && block.correctIndices.length > 0) {
    return [...block.correctIndices]
  }
  return block.correctIndex == null ? [] : [block.correctIndex]
}

/** A multi-select is right only when the picks are exactly the key (order ignored). */
export function isMcqPickCorrect(
  key: readonly number[],
  picks: readonly number[]
): boolean {
  const picked = new Set(picks)
  return (
    key.length > 0 &&
    picked.size === picks.length &&
    picked.size === key.length &&
    key.every((i) => picked.has(i))
  )
}

export type RevealBlock = {
  type: "reveal"
  title?: string
  prompt: string
  steps: string[]
  answer?: string
}

export type InputBlock = MathAnswerSpec & {
  type: "input"
  title?: string
  prompt: string
  explanation: string
}

export type LessonBlock = ContentBlock | McqBlock | RevealBlock | InputBlock

export type ParseLessonMarkdownResult =
  { ok: true; blocks: LessonBlock[] } | { ok: false; error: string }

const SPLIT_RE = /\n---\s*\n/

function stripOptionalH2Title(body: string): { title?: string; rest: string } {
  const trimmed = body.trim()
  const m = /^##\s+(.+?)(?:\r?\n|$)/.exec(trimmed)
  if (!m) return { rest: trimmed }
  const title = m[1].trim()
  const rest = trimmed.slice(m[0].length).trim()
  return { title, rest }
}

function segmentLooksIncompleteMcq(text: string): boolean {
  const t = text.trim()
  if (/\*\*Correct:\*\*/i.test(t) || /^Correct:\s*\S/m.test(t)) return true
  if (/\*\*Explain:\*\*/i.test(t) && /^\s*\d+\.\s/m.test(t)) return true
  return false
}

const STEP_RE = /^\*\*Step:\*\*\s*(.*)$/
const ANSWER_RE = /^\*\*Answer:\*\*\s*(.*)$/

function segmentLooksLikeReveal(text: string): boolean {
  return /^\s*\*\*Step:\*\*/m.test(text)
}

function parseRevealSegment(
  text: string
): { ok: true; block: RevealBlock } | { ok: false; reason: string } {
  const lines = text.replace(/\r\n/g, "\n").split("\n")
  let i = 0
  while (i < lines.length && lines[i].trim() === "") i++

  let title: string | undefined
  const h2 = /^##\s+(.+)$/.exec(lines[i]?.trim() ?? "")
  if (h2) {
    title = h2[1].trim()
    i++
    while (i < lines.length && lines[i].trim() === "") i++
  }

  if (i >= lines.length || !lines[i].trim().startsWith("?")) {
    return {
      ok: false,
      reason: "Reveal block requires a prompt line starting with ?.",
    }
  }
  const firstPrompt = lines[i]
    .trim()
    .replace(/^\?+\s*/, "")
    .trim()
  if (!firstPrompt) {
    return { ok: false, reason: "Prompt text is empty after ?." }
  }
  const promptParts: string[] = [firstPrompt]
  i++
  while (i < lines.length && !STEP_RE.test(lines[i].trim())) {
    if (ANSWER_RE.test(lines[i].trim())) {
      return { ok: false, reason: "**Answer:** must come after a **Step:**." }
    }
    promptParts.push(lines[i])
    i++
  }
  const prompt = promptParts.join("\n").trim()

  const steps: string[] = []
  let answer: string | undefined
  let current: string[] | null = null
  const flushStep = (): string | null => {
    if (current == null) return null
    const body = current.join("\n").trim()
    if (!body) return `Step ${steps.length + 1} is empty.`
    steps.push(body)
    current = null
    return null
  }

  while (i < lines.length) {
    const tr = lines[i].trim()
    const stepMatch = STEP_RE.exec(tr)
    const answerMatch = ANSWER_RE.exec(tr)
    if (stepMatch) {
      const err = flushStep()
      if (err) return { ok: false, reason: err }
      current = [stepMatch[1]]
    } else if (answerMatch) {
      const err = flushStep()
      if (err) return { ok: false, reason: err }
      const body = [answerMatch[1], ...lines.slice(i + 1)].join("\n").trim()
      if (!body) return { ok: false, reason: "Answer must not be empty." }
      answer = body
      break
    } else {
      current?.push(lines[i])
    }
    i++
  }
  const err = flushStep()
  if (err) return { ok: false, reason: err }

  const block: RevealBlock = {
    type: "reveal",
    ...(title != null ? { title } : {}),
    prompt,
    steps,
    ...(answer != null ? { answer } : {}),
  }
  return { ok: true, block }
}

function parseInputSegment(
  text: string
): { ok: true; block: InputBlock } | { ok: false; reason: string } {
  const lines = text.replace(/\r\n/g, "\n").split("\n")
  let i = 0
  while (i < lines.length && lines[i].trim() === "") i++

  let title: string | undefined
  const h2 = /^##\s+(.+)$/.exec(lines[i]?.trim() ?? "")
  if (h2) {
    title = h2[1].trim()
    i++
    while (i < lines.length && lines[i].trim() === "") i++
  }

  if (i >= lines.length || !lines[i].trim().startsWith("?")) {
    return {
      ok: false,
      reason: "Input block requires a prompt line starting with ?.",
    }
  }
  const firstPrompt = lines[i]
    .trim()
    .replace(/^\?+\s*/, "")
    .trim()
  if (!firstPrompt) {
    return { ok: false, reason: "Prompt text is empty after ?." }
  }
  const promptParts: string[] = [firstPrompt]
  i++
  while (i < lines.length && !isAnswerSectionMarker(lines[i])) {
    promptParts.push(lines[i])
    i++
  }
  const prompt = promptParts.join("\n").trim()

  const parsed = parseAnswerSection(lines.slice(i))
  if (!parsed.ok) return parsed
  const { fields, tolerance, anyOrder, template, boxplot, plot, venn, tree, choose, logic, explanation } =
    parsed.section
  if (explanation == null) {
    return { ok: false, reason: "Expected **Explain:** … after **Answer:**." }
  }

  const block: InputBlock = {
    type: "input",
    ...(title != null ? { title } : {}),
    prompt,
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
    explanation,
  }
  return { ok: true, block }
}

function parseMcqSegment(
  text: string
): { ok: true; block: McqBlock } | { ok: false; reason: string } {
  const rawLines = text.replace(/\r\n/g, "\n").split("\n")
  const lines = rawLines
  let i = 0
  while (i < lines.length && lines[i].trim() === "") i++

  let title: string | undefined
  const firstLine = lines[i]?.trim() ?? ""
  const h2 = /^##\s+(.+)$/.exec(firstLine)
  if (h2) {
    title = h2[1].trim()
    i++
    while (i < lines.length && lines[i].trim() === "") i++
  }

  while (i < lines.length) {
    const line = lines[i]
    const tr = line.trim()
    if (tr.startsWith("?")) {
      break
    }
    if (/^\d+\.\s/.test(tr)) {
      return {
        ok: false,
        reason: "Found numbered options before a prompt line starting with ?.",
      }
    }
    if (tr.startsWith("**") && /Correct/i.test(tr)) {
      return {
        ok: false,
        reason: "Missing prompt line starting with ? before **Correct:**.",
      }
    }
    i++
  }

  if (i >= lines.length || !lines[i].trim().startsWith("?")) {
    return { ok: false, reason: "MCQ requires a prompt line starting with ?." }
  }

  const firstPrompt = lines[i]
    .trim()
    .replace(/^\?+\s*/, "")
    .trim()
  if (!firstPrompt) {
    return { ok: false, reason: "Prompt text is empty after ?." }
  }
  const promptParts: string[] = [firstPrompt]
  i++

  while (i < lines.length) {
    const line = lines[i]
    const tr = line.trim()
    if (/^\s*1\.\s+/.test(line)) {
      break
    }
    if (/^\d+\.\s/.test(tr)) {
      return { ok: false, reason: "Found numbered options before option 1." }
    }
    if (tr.startsWith("**") && /Correct/i.test(tr)) {
      return { ok: false, reason: "Missing options before **Correct:**." }
    }
    promptParts.push(line)
    i++
  }

  const prompt = promptParts.join("\n").trim()

  while (i < lines.length && lines[i].trim() === "") i++

  const options: string[] = []
  for (let n = 1; n <= 5; n++) {
    const line = lines[i]
    if (line == null) {
      return { ok: false, reason: `Expected option ${n}. … (line missing).` }
    }
    const om = new RegExp(`^\\s*${n}\\.\\s+(.+)$`).exec(line)
    if (!om) {
      return { ok: false, reason: `Expected line "${n}. …" for option ${n}.` }
    }
    options.push(om[1].trim())
    i++
  }

  while (i < lines.length && lines[i].trim() === "") i++

  const correctLine = lines[i]?.trim() ?? ""
  // One option, or a comma list ("1, 3") for a "select all that apply" MCQ.
  const correctMatch =
    /^\*\*Correct:\*\*\s*((?:[1-5]|[A-Ea-e])(?:\s*,\s*(?:[1-5]|[A-Ea-e]))*)(?![\w,])/.exec(
      correctLine
    ) ??
    /^Correct:\s*((?:[1-5]|[A-Ea-e])(?:\s*,\s*(?:[1-5]|[A-Ea-e]))*)(?![\w,])/i.exec(
      correctLine
    )
  if (!correctMatch) {
    return {
      ok: false,
      reason: "Expected **Correct:** 1–5 or A–E (or a list like 1, 3) after options.",
    }
  }
  const correctIndices = correctMatch[1]
    .split(",")
    .map((t) => t.trim().toUpperCase())
    .map((token) =>
      token >= "A" && token <= "E"
        ? token.charCodeAt(0) - "A".charCodeAt(0)
        : parseInt(token, 10) - 1
    )
  if (new Set(correctIndices).size !== correctIndices.length) {
    return { ok: false, reason: "**Correct:** lists an option twice." }
  }
  if (correctIndices.length === options.length) {
    return {
      ok: false,
      reason: "A multi-select needs at least one wrong option.",
    }
  }
  correctIndices.sort((a, b) => a - b)
  const correctIndex = correctIndices[0]
  i++

  while (i < lines.length && lines[i].trim() === "") i++

  const explainLine = lines[i]?.trim() ?? ""
  const explainMatch =
    /^\*\*Explain:\*\*\s*(.*)$/.exec(explainLine) ??
    /^Explain:\s*(.*)$/i.exec(explainLine)
  if (!explainMatch) {
    return { ok: false, reason: "Expected **Explain:** … after **Correct:**." }
  }
  let explanation = (explainMatch[1] ?? "").trim()
  i++
  const restLines: string[] = []
  while (i < lines.length) {
    restLines.push(lines[i])
    i++
  }
  const tail = restLines.join("\n").trim()
  if (tail) {
    explanation = explanation ? `${explanation}\n\n${tail}` : tail
  }

  if (!explanation) {
    return { ok: false, reason: "Explanation must not be empty." }
  }

  const block: McqBlock = {
    type: "mcq",
    ...(title != null ? { title } : {}),
    prompt,
    options,
    correctIndex,
    ...(correctIndices.length > 1 ? { correctIndices } : {}),
    explanation,
  }
  return { ok: true, block }
}

function parseContentSegment(text: string): ContentBlock {
  const { title, rest } = stripOptionalH2Title(text)
  return {
    type: "content",
    ...(title != null ? { title } : {}),
    markdown: rest,
  }
}

/**
 * Parse TakeAway markdown into stacked cards. Empty → no blocks.
 * Incomplete MCQ, reveal or input segments fail; plain content always succeeds.
 */
export function parseLessonMarkdownToBlocks(
  markdown: string
): ParseLessonMarkdownResult {
  const trimmed = markdown.trim()
  if (!trimmed) {
    return { ok: true, blocks: [] }
  }

  const segments = trimmed
    .split(SPLIT_RE)
    .map((s) => s.trim())
    .filter((s) => s.length > 0)

  if (segments.length === 0) {
    return { ok: true, blocks: [] }
  }

  const blocks: LessonBlock[] = []

  for (let s = 0; s < segments.length; s++) {
    const segment = segments[s]
    if (segmentLooksLikeReveal(segment)) {
      const revealTry = parseRevealSegment(segment)
      if (!revealTry.ok) {
        return {
          ok: false,
          error: `Invalid reveal block (segment ${s + 1}): ${revealTry.reason}`,
        }
      }
      blocks.push(revealTry.block)
      continue
    }

    if (hasAnswerMarker(segment)) {
      const inputTry = parseInputSegment(segment)
      if (!inputTry.ok) {
        return {
          ok: false,
          error: `Invalid input block (segment ${s + 1}): ${inputTry.reason}`,
        }
      }
      blocks.push(inputTry.block)
      continue
    }

    const mcqTry = parseMcqSegment(segment)
    if (mcqTry.ok) {
      blocks.push(mcqTry.block)
      continue
    }

    if (segmentLooksIncompleteMcq(segment)) {
      return {
        ok: false,
        error: `Invalid MCQ block (segment ${s + 1}): ${mcqTry.reason}`,
      }
    }

    blocks.push(parseContentSegment(segment))
  }

  return { ok: true, blocks }
}

/** Display blocks from an existing parse: on failure, one content fallback. */
export function displayBlocksFromParse(
  parsed: ParseLessonMarkdownResult,
  markdown: string
): LessonBlock[] {
  if (parsed.ok) return parsed.blocks
  const trimmed = markdown.trim()
  if (!trimmed) return []
  return [{ type: "content", markdown: trimmed }]
}

/** Blocks for the player: on parse failure, fall back to one content card. */
export function lessonBlocksForDisplay(markdown: string): LessonBlock[] {
  return displayBlocksFromParse(parseLessonMarkdownToBlocks(markdown), markdown)
}
