export type ImageUploadFn = (
  blob: Blob,
  options?: { mode?: "inline" | "imported-slide" },
) => Promise<{ markdown: string } | { error: string }>

const UPLOADING_TOKEN_RE = /!\[uploading-[^[\]\n()]+\]\(\)/u

export function hasPendingImageUpload(doc: string): boolean {
  return UPLOADING_TOKEN_RE.test(doc)
}

function escapeRegExpChars(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
}

/**
 * Replace `![uploading-<token>]()` with final image markdown in a plain string.
 * Only replaces the first occurrence.
 */
export function replaceToken(
  doc: string,
  token: string,
  finalMarkdown: string,
): string {
  return doc.replace(`![${token}]()`, finalMarkdown)
}

/**
 * Remove `![uploading-<token>]()` (and its surrounding newline if it's on its own line).
 */
export function deleteToken(doc: string, token: string): string {
  const escaped = escapeRegExpChars(token)
  const linePattern = new RegExp(`\\n?!\\[${escaped}\\]\\(\\)\\n?`)
  const withLine = doc.replace(linePattern, (match) => {
    if (match.startsWith("\n") && match.endsWith("\n")) return "\n"
    return ""
  })
  if (withLine !== doc) return withLine
  return doc.replace(new RegExp(`!\\[${escaped}\\]\\(\\)`), "")
}
