"use client"

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react"
import { useAuth as useClerkAuth, useClerk, useUser as useClerkUser } from "@clerk/nextjs"
import { useJazzSession, useSession } from "jazz-tools/react"

import { isJazzConfigured } from "@/features/live/jazz-config"
import {
  shouldAutoLoginOrRegisterJazz,
  shouldPersistClerkLinkSkip,
} from "@/features/live/should-switch-jazz-account"

/**
 * Identity for the data layer.
 * `uid` is the stable Jazz account ID (local-first, preserved across
 * Clerk link via `linkJWT`). `clerkId` is the verified Clerk user ID.
 */
export type LiveUser = {
  uid: string
  displayName: string | null
  email: string | null
  clerkId: string | null
}

type PresenterProfile = {
  uid: string
  displayName: string
  email: string | null
  method: "email" | "device"
}

const PROFILE_KEY = "playdeck-presenter-profile"
const LINK_KEY_PREFIX = "playdeck-jazz-linked-"
const LINK_SKIP_KEY_PREFIX = "playdeck-jazz-link-skip-"

function readProfile(uid: string | null): PresenterProfile | null {
  if (typeof window === "undefined" || !uid) return null
  try {
    const raw = window.localStorage.getItem(PROFILE_KEY)
    if (!raw) return null
    const p = JSON.parse(raw) as PresenterProfile
    if (p.uid !== uid) return null
    return p
  } catch {
    return null
  }
}

function writeProfile(p: PresenterProfile) {
  try {
    window.localStorage.setItem(PROFILE_KEY, JSON.stringify(p))
  } catch {
    // Private mode: profile simply won't persist.
  }
}

function clearProfile() {
  try {
    window.localStorage.removeItem(PROFILE_KEY)
  } catch {
    // ignore
  }
}

function wasLinked(clerkId: string): boolean {
  try {
    return window.localStorage.getItem(LINK_KEY_PREFIX + clerkId) === "1"
  } catch {
    return false
  }
}

function markLinked(clerkId: string) {
  try {
    window.localStorage.setItem(LINK_KEY_PREFIX + clerkId, "1")
    window.localStorage.removeItem(LINK_SKIP_KEY_PREFIX + clerkId)
  } catch {
    // ignore
  }
}

function wasLinkSkipped(clerkId: string): boolean {
  try {
    return window.localStorage.getItem(LINK_SKIP_KEY_PREFIX + clerkId) === "1"
  } catch {
    return false
  }
}

function markLinkSkipped(clerkId: string) {
  try {
    window.localStorage.setItem(LINK_SKIP_KEY_PREFIX + clerkId, "1")
  } catch {
    // ignore
  }
}

type AuthContextValue = {
  user: LiveUser | null
  loading: boolean
  configured: boolean
  authError: Error | null
  clearAuthError: () => void
  signInAnonymous: () => Promise<LiveUser | null>
  /** @deprecated Use Clerk <SignIn/> — kept for tests/migration. */
  signInWithEmail: (email: string, password: string) => Promise<void>
  /** @deprecated Use Clerk <SignUp/> — kept for tests/migration. */
  signUpWithEmail: (
    email: string,
    password: string,
    displayName: string,
  ) => Promise<void>
  /** @deprecated Device profiles are superseded by Clerk. */
  signInOnThisDevice: (displayName: string) => Promise<void>
  signOut: () => Promise<void>
}

const AuthContext = createContext<AuthContextValue>({
  user: null,
  loading: true,
  configured: false,
  authError: null,
  clearAuthError: () => {},
  signInAnonymous: async () => null,
  signInWithEmail: async () => {},
  signUpWithEmail: async () => {},
  signInOnThisDevice: async () => {},
  signOut: async () => {},
})

/**
 * Clerk-verified auth bridged to Jazz local-first identities.
 *
 * - `uid` stays the Jazz account ID so `decks.ownerId` / `presenterId`
 *   permissions keep working without a migration.
 * - On first Clerk sign-in we `linkJWT` the Clerk session token to the
 *   existing Jazz account (link-and-preserve). Failures are non-blocking
 *   (e.g. Jazz server has no Clerk JWKS configured yet in local dev) —
 *   the app keeps working on the local-first identity.
 * - Display name / email prefer Clerk profile, falling back to the legacy
 *   device profile for pre-Clerk accounts.
 */
export function JazzAuthProvider({ children }: { children: ReactNode }) {
  const configured = isJazzConfigured()
  const session = useJazzSession()
  const publicSession = useSession()
  const { isLoaded: clerkLoaded, isSignedIn, userId: clerkId, getToken } =
    useClerkAuth()
  const { user: clerkUser } = useClerkUser()
  const clerk = useClerk()
  const accountId: string | null =
    configured && session.status === "ready"
      ? (publicSession?.user.account ?? null)
      : null
  const loading =
    (configured && session.status !== "ready") || !clerkLoaded
  const [authError, setAuthError] = useState<Error | null>(null)
  const [profileNonce, setProfileNonce] = useState(0)
  const linkAttempted = useRef<string | null>(null)
  // Stable handle so the link effect does not re-fire when Jazz rebuilds
  // the session object after linkJWT / waitForSync.
  const sessionRef = useRef(session)
  sessionRef.current = session

  const clearAuthError = useCallback(() => setAuthError(null), [])

  const profile = profileNonce >= 0 ? readProfile(accountId) : null

  // Link-and-preserve: attach the Clerk identity to the existing Jazz
  // account exactly once per Clerk user. Best-effort — a missing JWKS on
  // the Jazz server (local dev) must not block the app or retry on remount.
  const sessionReady = session.status === "ready"
  useEffect(() => {
    if (!configured) return
    if (!clerkLoaded || !isSignedIn || !clerkId) return
    if (!sessionReady) return
    if (linkAttempted.current === clerkId) return
    if (wasLinked(clerkId) || wasLinkSkipped(clerkId)) return
    linkAttempted.current = clerkId
    let cancelled = false
    const jazzSession = sessionRef.current
    const LINK_TIMEOUT_MS = 8_000
    ;(async () => {
      try {
        const token = await getToken()
        if (!token || cancelled) {
          // Never started linkJWT — allow a remount (Strict Mode) to retry.
          linkAttempted.current = null
          return
        }
        try {
          await Promise.race([
            jazzSession.linkJWT(token),
            new Promise<never>((_, reject) => {
              setTimeout(() => {
                reject(
                  Object.assign(new Error("Clerk link timed out"), {
                    code: "link_timeout",
                  }),
                )
              }, LINK_TIMEOUT_MS)
            }),
          ])
        } catch (linkErr) {
          // Never loginOrRegisterJWT with a Clerk JWT sub — that swaps to a
          // different Jazz account and orphans decks owned by this device.
          if (shouldAutoLoginOrRegisterJazz(linkErr)) {
            await jazzSession.loginOrRegisterJWT(token)
          } else {
            throw linkErr
          }
        }
        // Mark even if cleanup ran (Strict Mode) so remount does not re-link.
        markLinked(clerkId)
      } catch (e) {
        // Non-blocking: keep local-first identity. Persist skip so refresh
        // does not call linkJWT again (teardown + waitForSync can hang).
        if (shouldPersistClerkLinkSkip(e)) markLinkSkipped(clerkId)
        if (!cancelled) {
          setAuthError(
            e instanceof Error
              ? new Error(`Clerk link pending: ${e.message}`)
              : new Error("Clerk link pending."),
          )
        }
      }
    })()
    return () => {
      cancelled = true
    }
  }, [configured, clerkLoaded, isSignedIn, clerkId, getToken, sessionReady])

  const clerkDisplayName = useMemo(() => {
    if (!clerkUser) return null
    return (
      clerkUser.fullName?.trim() ||
      clerkUser.username?.trim() ||
      clerkUser.primaryEmailAddress?.emailAddress?.split("@")[0] ||
      null
    )
  }, [clerkUser])

  const clerkEmail = useMemo(
    () => clerkUser?.primaryEmailAddress?.emailAddress ?? null,
    [clerkUser],
  )

  const user: LiveUser | null = useMemo(() => {
    if (!configured || !accountId) return null
    return {
      uid: accountId,
      displayName: clerkDisplayName ?? profile?.displayName ?? null,
      email: clerkEmail ?? profile?.email ?? null,
      clerkId: clerkId ?? null,
    }
  }, [configured, accountId, clerkDisplayName, clerkEmail, profile?.displayName, profile?.email, clerkId])

  const bumpProfile = useCallback(() => setProfileNonce((n) => n + 1), [])

  const signInAnonymous = useCallback(async () => {
    if (!configured) {
      const err = new Error("Jazz is not configured.")
      setAuthError(err)
      throw err
    }
    setAuthError(null)
    if (!accountId) {
      const err = new Error("Identity is still loading. Try again.")
      setAuthError(err)
      throw err
    }
    return {
      uid: accountId,
      displayName: clerkDisplayName ?? profile?.displayName ?? null,
      email: clerkEmail ?? profile?.email ?? null,
      clerkId: clerkId ?? null,
    }
  }, [configured, accountId, clerkDisplayName, clerkEmail, profile?.displayName, profile?.email, clerkId])

  const signInWithEmail = useCallback(
    async (email: string, _password: string) => {
      if (!configured) throw new Error("Jazz is not configured.")
      if (!accountId) throw new Error("Identity is still loading. Try again.")
      // Deprecated: Clerk owns verification now. Kept so existing tests and
      // pre-Clerk device profiles keep working during migration.
      void _password
      const existing = readProfile(accountId)
      const clean = email.trim()
      if (
        existing &&
        existing.email &&
        existing.email.toLowerCase() !== clean.toLowerCase()
      ) {
        throw new Error("No presenter profile with that email on this device.")
      }
      writeProfile({
        uid: accountId,
        displayName: existing?.displayName ?? clean.split("@")[0] ?? "Presenter",
        email: clean,
        method: "email",
      })
      bumpProfile()
    },
    [configured, accountId, bumpProfile],
  )

  const signUpWithEmail = useCallback(
    async (email: string, _password: string, displayName: string) => {
      if (!configured) throw new Error("Jazz is not configured.")
      if (!accountId) throw new Error("Identity is still loading. Try again.")
      void _password
      const name = displayName.trim() || "Presenter"
      writeProfile({ uid: accountId, displayName: name, email: email.trim(), method: "email" })
      bumpProfile()
    },
    [configured, accountId, bumpProfile],
  )

  const signInOnThisDevice = useCallback(
    async (displayName: string) => {
      if (!configured) throw new Error("Jazz is not configured.")
      if (!accountId) throw new Error("Identity is still loading. Try again.")
      const name = displayName.trim()
      if (!name) throw new Error("Display name is required.")
      const existing = readProfile(accountId)
      writeProfile({
        uid: accountId,
        displayName: name,
        email: existing?.email ?? null,
        method: "device",
      })
      bumpProfile()
    },
    [configured, accountId, bumpProfile],
  )

  const doSignOut = useCallback(async () => {
    clearProfile()
    bumpProfile()
    try {
      // Sign out of Clerk first; keep the Jazz account (decks survive).
      await clerk.signOut()
    } catch {
      // Best-effort.
    }
  }, [bumpProfile, clerk])

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      loading,
      configured,
      authError,
      clearAuthError,
      signInAnonymous,
      signInWithEmail,
      signUpWithEmail,
      signInOnThisDevice,
      signOut: doSignOut,
    }),
    [
      user,
      loading,
      configured,
      authError,
      clearAuthError,
      signInAnonymous,
      signInWithEmail,
      signUpWithEmail,
      signInOnThisDevice,
      doSignOut,
    ],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuthUser() {
  return useContext(AuthContext)
}

export function useDisplayName(fallback = "Presenter"): string {
  const { user } = useContext(AuthContext)
  return user?.displayName?.trim() || fallback
}
