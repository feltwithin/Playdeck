/**
 * True only when linkJWT failed because this Clerk identity is already
 * bound to a different Jazz account (second device). Generic JWKS /
 * network failures must keep the local-first account so decks aren't orphaned.
 */
export function shouldSwitchJazzAccount(error: unknown): boolean {
  if (!error || typeof error !== "object") return false
  const code =
    "code" in error && typeof (error as { code: unknown }).code === "string"
      ? (error as { code: string }).code
      : error instanceof Error
        ? error.message
        : null
  return code === "linked_account_mismatch"
}

/**
 * Persist a per-Clerk-id skip so remount / refresh does not call linkJWT
 * again. JWKS/network failures and account mismatch all skip — mismatch must
 * not auto `loginOrRegisterJWT` with a Clerk JWT `sub` (that orphans decks).
 */
export function shouldPersistClerkLinkSkip(error: unknown): boolean {
  return error != null
}

/**
 * Auto-link must never call `loginOrRegisterJWT` with a raw Clerk token.
 * Clerk `sub` is not the local-first Jazz account id that owns decks.
 * (Manual second-device recovery can still use `shouldSwitchJazzAccount`.)
 */
export function shouldAutoLoginOrRegisterJazz(_error: unknown): boolean {
  return false
}
