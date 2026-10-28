/**
 * Fill in the blanks from choices: a Markdown body (text, tables, inline
 * math) whose `[[…]]` slots each offer a few options, and the student picks
 * one per slot. The same shape as QTI's inline choice interaction.
 *
 * Authoring (inside an input item, in place of the usual inputs):
 *
 *   **Choose:**
 *   | $A$ | $B$ | $A \lor B$ |
 *   | --- | --- | --- |
 *   | T | F | [[T {correct} / F]] |
 *
 *   So it [[is {correct} / isn't]] true.
 *
 * Options are separated by ` / ` (safe inside table cells), are inline
 * Markdown (`$\equiv$` works), 2–6 per slot, exactly one marked `{correct}`.
 * A slot can't sit inside `$…$`. The stored body numbers the slots `[[0]]`,
 * `[[1]]`…; slot i is field i, and its answer is the encoded option index.
 */

export type ChooseSpec = {
  /** Markdown with the slots numbered `[[0]]`, `[[1]]`… */
  body: string
  /** The options of each slot, in author order. */
  options: string[][]
}

export const CHOICE_PREFIX = "choice:"
export const MIN_CHOICE_OPTIONS = 2
export const MAX_CHOICE_OPTIONS = 6

const SLOT_RE = /\[\[([\s\S]*?)\]\]/g
const NUMBERED_SLOT_RE = /\[\[(\d+)\]\]/g
const CORRECT_RE = /\{correct\}/gi

export function encodeChoice(index: number): string {
  return `${CHOICE_PREFIX}${index}`
}

export function isChoiceLatex(latex: string): boolean {
  return latex.startsWith(CHOICE_PREFIX)
}

/** The option index of an encoded choice, or null. */
export function decodeChoice(latex: string): number | null {
  if (!isChoiceLatex(latex)) return null
  const n = Number(latex.slice(CHOICE_PREFIX.length))
  return Number.isInteger(n) && n >= 0 ? n : null
}

/**
 * Parse an authored `**Choose:**` body: the stored body (slots numbered),
 * each slot's options and its correct index.
 */
export function parseChooseBody(
  raw: string,
  maxSlots: number
):
  | { ok: true; spec: ChooseSpec; correct: number[] }
  | { ok: false; reason: string } {
  const options: string[][] = []
  const correct: number[] = []
  let error: string | null = null
  const body = raw.trim().replace(SLOT_RE, (_, inner: string) => {
    if (error) return ""
    const n = options.length + 1
    const parts = inner.split(/\s+\/\s+/).map((part) => part.trim())
    if (parts.length < MIN_CHOICE_OPTIONS || parts.length > MAX_CHOICE_OPTIONS) {
      error = `Blank ${n} needs ${MIN_CHOICE_OPTIONS}–${MAX_CHOICE_OPTIONS} options separated by " / ".`
      return ""
    }
    const marked = parts.flatMap((part, i) => ((part.match(CORRECT_RE)?.length ?? 0) > 0 ? [i] : []))
    if (marked.length !== 1 || parts.join(" ").match(CORRECT_RE)!.length !== 1) {
      error = `Blank ${n} needs exactly one {correct} option.`
      return ""
    }
    const texts = parts.map((part) => part.replace(CORRECT_RE, "").trim())
    if (texts.some((text) => text === "")) {
      error = `Blank ${n} has an empty option.`
      return ""
    }
    if (new Set(texts).size !== texts.length) {
      error = `Blank ${n} repeats an option.`
      return ""
    }
    options.push(texts)
    correct.push(marked[0])
    return `[[${options.length - 1}]]`
  })
  if (error) return { ok: false, reason: error }
  if (options.length === 0) {
    return { ok: false, reason: "A **Choose:** needs at least one [[a / b {correct}]] blank." }
  }
  if (options.length > maxSlots) {
    return { ok: false, reason: `A **Choose:** allows at most ${maxSlots} blanks.` }
  }
  return { ok: true, spec: { body, options }, correct }
}

/** The stored body with slot i replaced by `fill(i)`. */
export function fillChooseBody(body: string, fill: (index: number) => string): string {
  return body.replace(NUMBERED_SLOT_RE, (_, i: string) => fill(Number(i)))
}
