const DAY_MS = 24 * 60 * 60 * 1000

/** The student's local day as "YYYY-MM-DD": the daily goal's key. */
export function localDay(nowMs: number): string {
  const d = new Date(nowMs)
  const mm = String(d.getMonth() + 1).padStart(2, "0")
  const dd = String(d.getDate()).padStart(2, "0")
  return `${d.getFullYear()}-${mm}-${dd}`
}

/** The next local midnight. */
export function localDayEndMs(nowMs: number): number {
  const d = new Date(nowMs)
  return new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1).getTime()
}

function partOfDay(ms: number): string {
  const h = new Date(ms).getHours()
  if (h < 12) return "morning"
  if (h < 17) return "afternoon"
  return "evening"
}

/** "later today, around 6 PM", "tomorrow evening", "on Thursday". */
export function comeBackPhrase(atMs: number, nowMs: number): string {
  const endMs = localDayEndMs(nowMs)
  if (atMs < endMs) {
    const time = new Date(atMs).toLocaleTimeString(undefined, { hour: "numeric" })
    return `later today, around ${time}`
  }
  if (atMs < endMs + DAY_MS) return `tomorrow ${partOfDay(atMs)}`
  if (atMs < endMs + 6 * DAY_MS) {
    return `on ${new Date(atMs).toLocaleDateString(undefined, { weekday: "long" })}`
  }
  return `on ${new Date(atMs).toLocaleDateString(undefined, { month: "short", day: "numeric" })}`
}
