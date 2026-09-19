/** 6-digit join codes (stored as strings — Jazz TEXT column). */
export const JOIN_CODE_TTL_SECONDS = 24 * 60 * 60

export function generateJoinCode(): string {
  const bytes = new Uint8Array(6)
  crypto.getRandomValues(bytes)
  return [...bytes].map((b) => String(b % 10)).join("")
}

export function normalizeJoinCode(raw: string): string | null {
  const t = raw.replace(/\D/g, "")
  return /^\d{6}$/.test(t) ? t : null
}
