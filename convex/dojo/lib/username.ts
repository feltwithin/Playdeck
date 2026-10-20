export const MIN_USERNAME_LENGTH = 3
export const MAX_USERNAME_LENGTH = 20

/** Returns an error message, or null when the (trimmed) username is acceptable. */
export function usernameError(username: string): string | null {
  if (username.length < MIN_USERNAME_LENGTH) {
    return `Use at least ${MIN_USERNAME_LENGTH} characters.`
  }
  if (username.length > MAX_USERNAME_LENGTH) {
    return `Use at most ${MAX_USERNAME_LENGTH} characters.`
  }
  if (!/^[A-Za-z0-9_.-]+$/.test(username)) {
    return "Use only letters, digits, dots, dashes and underscores."
  }
  return null
}
