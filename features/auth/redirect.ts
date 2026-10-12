/** `value` when it's a same-origin path (not `//host`), else `fallback`. */
export function safeRedirectPath(value: unknown, fallback: string) {
  return typeof value === "string" &&
    value.startsWith("/") &&
    !value.startsWith("//")
    ? value
    : fallback
}

/**
 * `signInPath` with the current page as `redirect_url`, so Clerk returns the
 * visitor here once they sign in or up. Client-only (reads `window.location`).
 */
export function signInUrlReturningHere(signInPath: string) {
  const here = window.location.pathname + window.location.search
  if (here === "/") return signInPath
  return `${signInPath}?redirect_url=${encodeURIComponent(here)}`
}
