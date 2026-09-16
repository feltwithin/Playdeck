import { MCQ_MAX_OPTIONS } from "@/features/decks/build-mcq-markdown"

export type PastedMcq = {
  prompt: string
  options: string[]
}

const HEADER_RE = /^##\s+question\b.*$/i
const OPTION_RE = /^\s*-\s*[a-zA-Z0-9]+\)\s*([\s\S]*)$/

function convertDisplayMath(text: string): string {
  // Note: "$$" must be inserted via a replacer function — in a
  // replacement string "$$" would collapse to a single "$".
  return text.replace(/\\\[/g, () => "$$").replace(/\\\]/g, () => "$$")
}

/**
 * Parse a prebuilt question pasted from the question bank into
 * the MCQ builder form shape.
 *
 * - Drops the `## Question ...` header line.
 * - Keeps the `*Example: ...*` line as part of the prompt.
 * - Extracts `- a) ...` bullets (which may span multiple lines,
 *   e.g. multi-line matrices) into options.
 * - Converts `\[` / `\]` display math to `$$`.
 */
export function parsePastedMcq(raw: string): PastedMcq {
  const normalized = raw.replace(/\r\n/g, "\n")
  const promptLines: string[] = []
  const options: string[] = []
  let current: string[] | null = null

  const flushOption = () => {
    if (current === null) return
    const text = current.join("\n").trim()
    if (text !== "") options.push(text)
    current = null
  }

  for (const line of normalized.split("\n")) {
    if (HEADER_RE.test(line.trim())) continue
    const match = OPTION_RE.exec(line)
    if (match) {
      flushOption()
      current = [convertDisplayMath((match[1] ?? "").trim())]
    } else if (current !== null) {
      current.push(convertDisplayMath(line))
    } else {
      promptLines.push(convertDisplayMath(line))
    }
  }
  flushOption()

  // Trim leading/trailing blank lines from the prompt, preserve the rest.
  while (promptLines.length > 0 && promptLines[0]!.trim() === "") {
    promptLines.shift()
  }
  while (
    promptLines.length > 0 &&
    promptLines[promptLines.length - 1]!.trim() === ""
  ) {
    promptLines.pop()
  }

  return {
    prompt: promptLines.join("\n"),
    options: options.slice(0, MCQ_MAX_OPTIONS),
  }
}
