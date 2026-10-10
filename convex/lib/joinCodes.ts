/** 6-character join codes (generated as digits; letters are accepted). */
export const JOIN_CODE_TTL_SECONDS = 24 * 60 * 60

export function generateJoinCode(): string {
  const bytes = new Uint8Array(6)
  crypto.getRandomValues(bytes)
  return [...bytes].map((b) => String(b % 10)).join("")
}

export function normalizeJoinCode(raw: string): string | null {
  const t = raw.replace(/[^a-z0-9]/gi, "").toUpperCase()
  return /^[A-Z0-9]{6}$/.test(t) ? t : null
}
