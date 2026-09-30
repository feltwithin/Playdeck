export const MAX_FULL_NAME_LENGTH = 60

/** NFC-normalize, trim and collapse whitespace so "Nguyễn" always compares equal. */
export function normalizeFullName(raw: string): string {
  return raw.normalize("NFC").replace(/\s+/g, " ").trim()
}

/** True when the name has no combining/precomposed accents (e.g. "Nguyen Van An"). */
export function isPlainAscii(name: string): boolean {
  return /^[\x00-\x7F]*$/.test(name)
}

/** Returns an error message, or null when the (normalized) name is acceptable. */
export function fullNameError(name: string): string | null {
  if (!name) return "Enter your full name."
  if (name.length > MAX_FULL_NAME_LENGTH) {
    return `Full name cannot exceed ${MAX_FULL_NAME_LENGTH} characters.`
  }
  if (!/^\p{L}[\p{L}\p{M}\s'’.-]*$/u.test(name)) {
    return "Full name can only contain letters and spaces."
  }
  if (name.split(" ").length < 2) {
    return "Enter your full name (family, middle and given names)."
  }
  return null
}
