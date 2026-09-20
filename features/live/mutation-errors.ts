import { ConvexError } from "convex/values"

/**
 * Coerce a Convex rejection into displayable text, or null when there is
 * nothing useful to show. Server functions throw `ConvexError` with a string
 * payload; anything else falls back to the raw message.
 */
export function toErrorMessage(e: unknown): string | null {
  if (e instanceof ConvexError) {
    const data: unknown = e.data
    if (typeof data === "string") {
      const t = data.trim()
      return t.length > 0 ? t : null
    }
    return null
  }
  if (typeof e === "string") {
    const t = e.trim()
    return t.length > 0 ? t : null
  }
  if (e !== null && (typeof e === "object" || typeof e === "function")) {
    let raw: unknown
    try {
      raw = (e as { message?: unknown }).message
    } catch {
      return null
    }
    if (typeof raw === "string") {
      const t = raw.trim()
      if (t.length > 0 && !/^\[object [^\]]+\]$/.test(t)) return t
    }
  }
  return null
}
