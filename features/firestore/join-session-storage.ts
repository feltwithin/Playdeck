/** How long a resumed viewer session stays valid before forced re-join. */
export const JOIN_VIEWER_SESSION_TTL_MS = 3 * 24 * 60 * 60 * 1000

const ACTIVE_SESSION_KEY = "playdeck-active-session"
const SESSION_STARTED_AT_KEY = "playdeck-join-session-started-at"
const DISPLAY_NAME_KEY = "playdeck-join-display-name"

function safeParseStartedAt(raw: string | null): number | null {
  if (raw == null || raw === "") return null
  const n = Number(raw)
  return Number.isFinite(n) ? n : null
}

export function readStoredJoinSessionId(): string | null {
  if (typeof localStorage === "undefined") return null
  const v = localStorage.getItem(ACTIVE_SESSION_KEY)?.trim()
  return v && v.length > 0 ? v : null
}

export function readJoinSessionStartedAt(): number | null {
  if (typeof localStorage === "undefined") return null
  return safeParseStartedAt(localStorage.getItem(SESSION_STARTED_AT_KEY))
}

export function isJoinSessionExpired(startedAt: number): boolean {
  return Date.now() - startedAt > JOIN_VIEWER_SESSION_TTL_MS
}

export function saveJoinViewerSessionResume(sessionId: string, displayName?: string): void {
  if (typeof localStorage === "undefined") return
  localStorage.setItem(ACTIVE_SESSION_KEY, sessionId)
  localStorage.setItem(SESSION_STARTED_AT_KEY, String(Date.now()))
  if (displayName != null && displayName.trim()) {
    localStorage.setItem(DISPLAY_NAME_KEY, displayName.trim())
  }
}

export function readStoredJoinDisplayName(): string | null {
  if (typeof localStorage === "undefined") return null
  const v = localStorage.getItem(DISPLAY_NAME_KEY)?.trim()
  return v && v.length > 0 ? v : null
}

export function clearJoinViewerSessionStorage(): void {
  if (typeof localStorage === "undefined") return
  localStorage.removeItem(ACTIVE_SESSION_KEY)
  localStorage.removeItem(SESSION_STARTED_AT_KEY)
  localStorage.removeItem(DISPLAY_NAME_KEY)
}
