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

function safeGetItem(key: string): string | null {
  try {
    if (typeof localStorage === "undefined") return null
    return localStorage.getItem(key)
  } catch {
    // Safari private mode / blocked storage throws on access.
    return null
  }
}

function safeSetItem(key: string, value: string): void {
  try {
    if (typeof localStorage === "undefined") return
    localStorage.setItem(key, value)
  } catch {
    // Storage full or blocked — resume just won't persist.
  }
}

function safeRemoveItem(key: string): void {
  try {
    if (typeof localStorage === "undefined") return
    localStorage.removeItem(key)
  } catch {
    // Best-effort cleanup.
  }
}

export function readStoredJoinSessionId(): string | null {
  const v = safeGetItem(ACTIVE_SESSION_KEY)?.trim()
  return v && v.length > 0 ? v : null
}

export function readJoinSessionStartedAt(): number | null {
  return safeParseStartedAt(safeGetItem(SESSION_STARTED_AT_KEY))
}

export function isJoinSessionExpired(startedAt: number): boolean {
  return Date.now() - startedAt > JOIN_VIEWER_SESSION_TTL_MS
}

export function saveJoinViewerSessionResume(sessionId: string, displayName?: string): void {
  safeSetItem(ACTIVE_SESSION_KEY, sessionId)
  safeSetItem(SESSION_STARTED_AT_KEY, String(Date.now()))
  if (displayName != null && displayName.trim()) {
    safeSetItem(DISPLAY_NAME_KEY, displayName.trim())
  }
}

export function readStoredJoinDisplayName(): string | null {
  const v = safeGetItem(DISPLAY_NAME_KEY)?.trim()
  return v && v.length > 0 ? v : null
}

export function clearJoinViewerSessionStorage(): void {
  safeRemoveItem(ACTIVE_SESSION_KEY)
  safeRemoveItem(SESSION_STARTED_AT_KEY)
  safeRemoveItem(DISPLAY_NAME_KEY)
}
