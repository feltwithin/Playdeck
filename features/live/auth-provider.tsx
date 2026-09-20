"use client"

import { useCallback, useContext, useMemo, createContext } from "react"
import {
  useAuth as useClerkAuth,
  useClerk,
  useUser as useClerkUser,
} from "@clerk/nextjs"
import { useQuery } from "convex/react"

import { api } from "@/convex/_generated/api"
import { isConvexConfigured } from "@/features/live/convex-provider"

/**
 * Identity for the data layer.
 * `uid` is the Convex `tokenIdentifier` for the signed-in Clerk user — the
 * same value stored in `ownerId` / `presenterId` / `uid` server-side.
 */
export type LiveUser = {
  uid: string
  displayName: string | null
  email: string | null
  clerkId: string | null
}

type AuthContextValue = {
  user: LiveUser | null
  loading: boolean
  configured: boolean
  authError: Error | null
  clearAuthError: () => void
  signOut: () => Promise<void>
}

const noop = () => {}

const AuthContext = createContext<AuthContextValue>({
  user: null,
  loading: true,
  configured: false,
  authError: null,
  clearAuthError: noop,
  signOut: async () => {},
})

/**
 * Clerk identity exposed in the shape the UI expects. Convex derives the
 * canonical `uid` server-side (`api.users.me`), so client comparisons against
 * player/owner rows always match stored values.
 */
export function ConvexAuthProvider({ children }: { children: React.ReactNode }) {
  const configured = isConvexConfigured()
  const { isLoaded, isSignedIn, userId } = useClerkAuth()
  const { user: clerkUser } = useClerkUser()
  const clerk = useClerk()
  const me = useQuery(api.users.me)
  const loading = !isLoaded || (isSignedIn === true && me === undefined)

  const user: LiveUser | null = useMemo(() => {
    if (!me) return null
    const displayName =
      clerkUser?.fullName?.trim() ||
      clerkUser?.username?.trim() ||
      clerkUser?.primaryEmailAddress?.emailAddress?.split("@")[0] ||
      me.name ||
      null
    const email = clerkUser?.primaryEmailAddress?.emailAddress ?? me.email ?? null
    return { uid: me.uid, displayName, email, clerkId: userId ?? null }
  }, [me, clerkUser, userId])

  const signOut = useCallback(async () => {
    try {
      await clerk.signOut()
    } catch {
      // Best-effort.
    }
  }, [clerk])

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      loading,
      configured,
      authError: null,
      clearAuthError: noop,
      signOut,
    }),
    [user, loading, configured, signOut]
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
