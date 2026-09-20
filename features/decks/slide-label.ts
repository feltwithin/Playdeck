const LABEL_MAX_LENGTH = 48

const INLINE_MARKDOWN_PATTERNS: ReadonlyArray<readonly [RegExp, string]> = [
  [/!\[([^\]]*)\]\([^)]*\)/g, "$1"],
  [/\[([^\]]*)\]\([^)]*\)/g, "$1"],
  [/\*\*([^*]+)\*\*/g, "$1"],
  [/__([^_]+)__/g, "$1"],
  [/\*([^*]+)\*/g, "$1"],
  [/`([^`]+)`/g, "$1"],
]

export function stripInlineMarkdown(text: string): string {
  let out = text
  for (const [pattern, replacement] of INLINE_MARKDOWN_PATTERNS) {
    out = out.replace(pattern, replacement)
  }
  return out
    .replace(/^#{1,6}\s*/, "")
    .replace(/^[-*+>]\s+/, "")
    .trim()
}

export function truncateSlideLabel(label: string): string {
  if (label.length <= LABEL_MAX_LENGTH) return label
  return `${label.slice(0, LABEL_MAX_LENGTH - 1).trimEnd()}…`
}

function firstMeaningfulLine(body: string): string {
  for (const raw of body.split("\n")) {
    const line = raw.trim()
    if (line === "" || line === "---") continue
    if (line.startsWith(":::")) continue
    if (line.startsWith("? ")) continue
    return line
  }
  return ""
}

export type SlideLabelSource = {
  title?: string
  /** Body markdown with speaker notes already stripped. */
  body?: string
  /** Poll/question prompt, when the slide parsed as interactive. */
  prompt?: string | null
  /** Fenced code block language. */
  codeLanguage?: string | null
  /** Slide is a code block (`codeLanguage` empty means the fence had none). */
  code?: boolean
  /** `#import` / `#image` slide. */
  image?: boolean
}

/**
 * Short plain-text label for outline aria labels and presenter grids.
 * Heading-less slides (math, prose, imports) still get something readable
 * instead of "Untitled".
 */
export function deriveSlideLabel(source: SlideLabelSource): string {
  const title = stripInlineMarkdown(source.title ?? "")
  if (title) return truncateSlideLabel(title)

  const prompt = stripInlineMarkdown(source.prompt ?? "")
  if (prompt) return truncateSlideLabel(prompt)

  if (source.code) {
    const language = (source.codeLanguage ?? "").trim()
    return language ? truncateSlideLabel(`${language} code`) : "Code"
  }

  if (source.image) return "Image"

  const line = firstMeaningfulLine(source.body ?? "")
  if (line === "") return ""
  if (line.startsWith("$$")) return "Equation"

  const plain = stripInlineMarkdown(line)
  return plain === "" ? "" : truncateSlideLabel(plain)
}
