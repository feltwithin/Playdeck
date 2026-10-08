const HEADING_LINE_RE = /^#{1,2}\s+(.+)$/

/**
 * Title of a deck's first slide, matching `parseMarkdownDocumentToSlides`:
 * the first non-empty line of the first `---` chunk, when it is a `#` or
 * `##` heading. Null when there is none.
 */
export function firstSlideTitle(markdown: string | undefined): string | null {
  const normalized = (markdown ?? "").replace(/\r\n/g, "\n")
  if (normalized.trim() === "") return null
  const clean = normalized.replace(/^---\n?/, "")
  const end = clean.indexOf("\n---\n")
  const chunk = end === -1 ? clean : clean.slice(0, end)
  for (const raw of chunk.split("\n")) {
    const line = raw.trim()
    if (line === "") continue
    const title = line.match(HEADING_LINE_RE)?.[1]?.trim()
    return title ? title : null
  }
  return null
}
