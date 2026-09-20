/** ISO timestamps are kept for wire compatibility with the existing UI. */
export function nowIso(): string {
  return new Date().toISOString()
}
