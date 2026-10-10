"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"

export type Audience = "teacher" | "student"
export type Mode = "sign-in" | "sign-up"

/** Where each audience lands once signed in. */
export const DESTINATION: Record<Audience, string> = {
  teacher: "/presenter/decks",
  student: "/student",
}

/** Intermediate route that completes an OAuth redirect. */
export const SSO_CALLBACK_URL = "/sso-callback"

type NavigateArgs = { decorateUrl: (url: string) => string }

/**
 * Sends the visitor to `destination` when Clerk reports an active session, so
 * "You're already signed in" never reaches the screen.
 */
export function useRedirectIfSignedIn(global: GlobalErrors, destination: string) {
  const router = useRouter()
  const signedIn = hasSessionExistsError(global)
  useEffect(() => {
    if (signedIn) router.replace(destination)
  }, [signedIn, destination, router])
  return signedIn
}

/**
 * `navigate` callback for `signIn.finalize` / `signUp.finalize`: go to the
 * audience's home. `decorateUrl` can return an absolute URL (Safari ITP
 * handshake), which needs a full page load.
 */
export function useFinishNavigate(destination: string) {
  const router = useRouter()
  return ({ decorateUrl }: NavigateArgs) => {
    const url = decorateUrl(destination)
    if (url.startsWith("http")) window.location.href = url
    else router.push(url)
  }
}

type GlobalErrors =
  | { code?: string; message: string; longMessage?: string }[]
  | null

/** Clerk rejects sign-in/up with this when a session is already active. */
export function hasSessionExistsError(global: GlobalErrors) {
  return !!global?.some((e) => e.code === "session_exists")
}

/** First error not tied to a field, as a readable sentence. */
export function globalErrorMessage(global: GlobalErrors) {
  if (hasSessionExistsError(global)) return null
  const first = global?.[0]
  return first ? (first.longMessage ?? first.message) : null
}
