import { getSlideRanges, findSlideIndexForOffset } from "@/features/decks/slide-marker-utils"

export type McqFormInput = {
  prompt: string
  options: string[]
  correctIndex: number
  /** Optional answer explanation shown when the question ends. */
  explanation?: string
}

export const MCQ_SLIDE_TITLE = "Question"
export const MCQ_MIN_OPTIONS = 2
export const MCQ_MAX_OPTIONS = 6
const CORRECT_MARKER_RE = /\{correct\}/gi

function stripCorrectMarker(text: string): string {
  CORRECT_MARKER_RE.lastIndex = 0
  const out = text.replace(CORRECT_MARKER_RE, "").trim()
  CORRECT_MARKER_RE.lastIndex = 0
  return out
}

/** Serialize the minimal MCQ form to a `# Question` slide chunk. */
export function buildMcqSlideChunk(input: McqFormInput): string {
  const prompt = input.prompt.trim()
  const explanation = (input.explanation ?? "").trim()
  const lines = input.options
    .slice(0, MCQ_MAX_OPTIONS)
    .map((opt, i) => {
      const text = stripCorrectMarker(opt)
      const marker = i === input.correctIndex ? " {correct}" : ""
      return `${i + 1}. ${text}${marker}`
    })
    .join("\n")
  const explainChunk =
    explanation !== "" ? `\n**Explain:** ${explanation}\n` : ""
  return `# ${MCQ_SLIDE_TITLE}\n\n? ${prompt}\n\n${lines}\n${explainChunk}`
}

export type McqFormValidation = {
  isValid: boolean
  promptError?: string
  optionErrors: (string | undefined)[]
  explanationError?: string
}

export function validateMcqForm(input: McqFormInput): McqFormValidation {
  const promptError =
    input.prompt.trim() === "" ? "Enter a question prompt." : undefined
  const optionErrors = input.options.map((opt) => {
    if (stripCorrectMarker(opt) === "") return "Option cannot be empty."
    if (/\n---\n/.test(opt)) return "Options cannot contain a slide break."
    return undefined
  })
  const explanationError = /\n---\n/.test(input.explanation ?? "")
    ? "Explanation cannot contain a slide break (---)."
    : undefined
  const countOk =
    input.options.length >= MCQ_MIN_OPTIONS &&
    input.options.length <= MCQ_MAX_OPTIONS
  const correctOk =
    input.correctIndex >= 0 && input.correctIndex < input.options.length
  const promptBreak = /\n---\n/.test(input.prompt)
  const isValid =
    promptError === undefined &&
    !promptBreak &&
    countOk &&
    correctOk &&
    explanationError === undefined &&
    optionErrors.every((e) => e === undefined)
  if (promptBreak) {
    return {
      isValid: false,
      promptError: "Prompt cannot contain a slide break (---).",
      optionErrors,
      ...(explanationError ? { explanationError } : {}),
    }
  }
  if (!countOk) {
    return {
      isValid: false,
      ...(promptError ? { promptError } : {}),
      optionErrors,
      ...(explanationError ? { explanationError } : {}),
    }
  }
  return {
    isValid,
    ...(promptError ? { promptError } : {}),
    optionErrors,
    ...(explanationError ? { explanationError } : {}),
  }
}

/**
 * Result of inserting a slide chunk, including the exact offsets of the
 * newly inserted chunk within the returned text. Offsets let callers place
 * the cursor deterministically without re-searching with `indexOf` (which
 * finds the first duplicate instead of the new copy, and returns -1 when
 * the chunk is absent).
 */
export type SlideChunkInsertResult = {
  text: string
  insertStart: number
  insertEnd: number
}

const SLIDE_SEPARATOR = "\n---\n\n"

/**
 * Insert a slide chunk after the slide containing `offset`, returning the
 * new document plus the exact insertion offsets.
 * Pure string helper so it is unit-testable; the Monaco wrapper in
 * `deck-markdown-editor.tsx` resolves the live cursor offset and applies
 * the edit.
 */
export function insertSlideChunkAtOffsetWithMeta(
  doc: string,
  offset: number,
  chunk: string,
): SlideChunkInsertResult {
  const cleanChunk = chunk.trim()
  if (doc.trim() === "") {
    return {
      text: `${cleanChunk}\n`,
      insertStart: 0,
      insertEnd: cleanChunk.length,
    }
  }
  const ranges = getSlideRanges(doc)
  if (ranges.length === 0) {
    return {
      text: `${cleanChunk}\n`,
      insertStart: 0,
      insertEnd: cleanChunk.length,
    }
  }
  const safeOffset = Math.min(Math.max(0, offset), doc.length)
  const idx = findSlideIndexForOffset(ranges, safeOffset)
  const current = ranges[idx]!
  const prefix = doc.slice(0, current.to).trimEnd()
  const suffix = doc.slice(current.to)
  const insertStart = prefix.length + SLIDE_SEPARATOR.length
  const insertEnd = insertStart + cleanChunk.length
  if (suffix.trim() === "") {
    return {
      text: `${prefix}${SLIDE_SEPARATOR}${cleanChunk}\n`,
      insertStart,
      insertEnd,
    }
  }
  return {
    text: `${prefix}${SLIDE_SEPARATOR}${cleanChunk}${suffix}`,
    insertStart,
    insertEnd,
  }
}

/**
 * Insert a slide chunk after the slide containing `offset`.
 * Pure string helper so it is unit-testable; the Monaco wrapper in
 * `deck-markdown-editor.tsx` resolves the live cursor offset and applies
 * the edit.
 */
export function insertSlideChunkAtOffset(
  doc: string,
  offset: number,
  chunk: string,
): string {
  return insertSlideChunkAtOffsetWithMeta(doc, offset, chunk).text
}
