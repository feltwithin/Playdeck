export type UserRole = "teacher" | "student"

export const TEACHER_ROLE: UserRole = "teacher"
export const STUDENT_ROLE: UserRole = "student"

const VALID_ROLES: ReadonlySet<string> = new Set(["teacher", "student"])

function normalizeRole(value: unknown): UserRole | null {
  if (typeof value !== "string") return null
  const normalized = value.trim().toLowerCase()
  if (VALID_ROLES.has(normalized)) return normalized as UserRole
  return null
}

type MetadataCarrier = {
  publicMetadata?: Record<string, unknown> | null
  unsafeMetadata?: Record<string, unknown> | null
}

/**
 * Read the PlayDeck role from a Clerk user (or sessionClaims metadata).
 * Prefers `publicMetadata.role` (server-set, tamper-proof) and falls back
 * to `unsafeMetadata.role` (self-selected at sign-up via separate flows).
 * Returns null for legacy / role-less accounts.
 */
export function getRoleFromMetadata(
  metadata: MetadataCarrier | null | undefined,
): UserRole | null {
  if (!metadata) return null
  return (
    normalizeRole(metadata.publicMetadata?.["role"]) ??
    normalizeRole(metadata.unsafeMetadata?.["role"])
  )
}

/** Convenience wrapper for `useUser().user`. */
export function getRoleFromClerkUser(
  user: MetadataCarrier | null | undefined,
): UserRole | null {
  return getRoleFromMetadata(user)
}

export function isTeacherRole(role: UserRole | null | undefined): boolean {
  return role === TEACHER_ROLE
}

/** Students are blocked from presenter/editor routes; teachers can do both. */
export function canAccessPresenter(role: UserRole | null | undefined): boolean {
  return role === TEACHER_ROLE
}

export function canJoinSessions(): boolean {
  return true
}
