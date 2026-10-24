/**
 * Deck Markdown → slide title/body pairs. Kept free of imports so Convex can
 * read a frozen deck with the same split the clients use.
 */

export type ParsedSlide = { title: string; body: string }

const HEADING_LINE_RE = /^#{1,2}\s+(.+)$/

/**
 * Split deck Markdown on `\n---\n`. First `#` / `##` line in each chunk is the slide title.
 * Do not put a standalone `---` on its own line inside fenced code blocks (MVP limitation).
 * Treats missing `md` like empty string (e.g. field not synced yet).
 */
export function parseMarkdownDocumentToSlides(
  md?: string | null
): ParsedSlide[] {
  const normalized = (md ?? "").replace(/\r\n/g, "\n")
  if (normalized.trim() === "") return []

  const clean = normalized.replace(/^---\n?/, "")
  const chunks = clean.split("\n---\n")
  return chunks.map((chunk) => parseChunk(chunk))
}

function parseChunk(chunk: string): ParsedSlide {
  const trimmed = chunk.trim()
  if (trimmed === "") return { title: "", body: "" }

  const lines = trimmed.split("\n")
  let firstNonEmpty = -1
  let firstLine = ""
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]!.trim()
    if (line !== "") {
      firstNonEmpty = i
      firstLine = line
      break
    }
  }
  if (firstNonEmpty === -1) return { title: "", body: "" }

  const m = firstLine.match(HEADING_LINE_RE)
  if (!m) {
    return { title: "", body: trimmed }
  }

  const title = m[1]!.trim()
  const rest = lines.slice(firstNonEmpty + 1).join("\n")
  return { title, body: rest.replace(/^\n+/, "") }
}
