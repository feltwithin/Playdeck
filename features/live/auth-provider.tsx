"use client"

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react"
import { useJazzSession, useSession } from "jazz-tools/react"

import { isJazzConfigured } from "@/features/live/jazz-config"

/**
 * Identity for the data layer.
 * `uid` is the stable Jazz account ID (local-first: auto-created on device).
 */
export type LiveUser = {
  uid: string
  displayName: string | null
  email: string | null
}

type PresenterProfile = {
  uid: string
  displayName: string
  email: string | null
  method: "email" | "device"
}

const PROFILE_KEY = "playdeck-presenter-profile"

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

type AuthContextValue = {
  user: LiveUser | null
  loading: boolean
  configured: boolean
  authError: Error | null
  clearAuthError: () => void
  signInAnonymous: () => Promise<LiveUser | null>
  signInWithEmail: (email: string, password: string) => Promise<void>
  signUpWithEmail: (
    email: string,
    password: string,
    displayName: string,
  ) => Promise<void>
  /** Device-bound presenter profile stored on this device only (no WebAuthn). */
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
 * Jazz-backed local-first auth.
 *
 * Local-first and device-bound — intentionally not verified auth:
 * - Everyone — audience included — gets an automatic local-first identity;
 *   joining a session needs no signup, just a display name.
 * - Presenters attach a local profile (name + email) stored in localStorage
 *   (`playdeck-presenter-profile`) on top of that identity.
 * - Email passwords are accepted by the form but NOT verified — they are
 *   voided and never checked. The same email on another device creates a
 *   separate profile; there is no cross-device login.
 * - A verified production JWT issuer is explicitly future work (non-goal for
 *   this build); no JWT/WebAuthn code exists here.
 */
export function JazzAuthProvider({ children }: { children: ReactNode }) {
  const configured = isJazzConfigured()
  const session = useJazzSession()
  const publicSession = useSession()
  const accountId: string | null =
    configured && session.status === "ready"
      ? (publicSession?.user.account ?? null)
      : null
  const loading = configured && session.status !== "ready"
  const [authError, setAuthError] = useState<Error | null>(null)
  const [profileNonce, setProfileNonce] = useState(0)

  const clearAuthError = useCallback(() => setAuthError(null), [])

  const profile =
    profileNonce >= 0 ? readProfile(accountId) : null

  const user: LiveUser | null = useMemo(() => {
    if (!configured || !accountId) return null
    return {
      uid: accountId,
      displayName: profile?.displayName ?? null,
      email: profile?.email ?? null,
    }
  }, [configured, accountId, profile?.displayName, profile?.email])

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
      displayName: profile?.displayName ?? null,
      email: profile?.email ?? null,
    }
  }, [configured, accountId, profile?.displayName, profile?.email])

  const signInWithEmail = useCallback(
    async (email: string, _password: string) => {
      if (!configured) throw new Error("Jazz is not configured.")
      if (!accountId) throw new Error("Identity is still loading. Try again.")
      // NOTE: device-bound profile only — passwords are NOT verified and are
      // voided. Same email on another device = separate profile. Verified
      // production JWT issuance is a future non-goal.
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
      // NOTE: same as sign-in — password NOT verified, voided; profile is
      // device-bound, no cross-device login. Verified JWT is a future non-goal.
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
      // Rotate to a fresh local-first identity so the previous presenter
      // account is no longer active in this browser.
      await session.createLocalFirst()
    } catch {
      // Identity rotation is best-effort; profile is already cleared.
    }
  }, [bumpProfile, session])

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
