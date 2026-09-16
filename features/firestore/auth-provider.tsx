"use client"

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react"
import {
  GoogleAuthProvider,
  onAuthStateChanged,
  signInAnonymously,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
  type User,
} from "firebase/auth"

import { getFirebaseAuth, isFirebaseConfigured } from "./firebase-app"

type AuthContextValue = {
  user: User | null
  loading: boolean
  configured: boolean
  authError: Error | null
  clearAuthError: () => void
  signInAnonymous: () => Promise<User | null>
  signInWithGoogle: () => Promise<void>
  signInWithEmail: (email: string, password: string) => Promise<void>
  signUpWithEmail: (email: string, password: string, displayName: string) => Promise<void>
  signOut: () => Promise<void>
}

const AuthContext = createContext<AuthContextValue>({
  user: null,
  loading: true,
  configured: false,
  authError: null,
  clearAuthError: () => {},
  signInAnonymous: async () => null,
  signInWithGoogle: async () => {},
  signInWithEmail: async () => {},
  signUpWithEmail: async () => {},
  signOut: async () => {},
})

export function FirebaseAuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const configured = isFirebaseConfigured()
  // Start pending only when Firebase is configured; otherwise there is no
  // auth state to wait for. `isFirebaseConfigured()` is statically inlined
  // from NEXT_PUBLIC_* env, so server and client initial HTML still match.
  const [loading, setLoading] = useState(() => isFirebaseConfigured())
  const [authError, setAuthError] = useState<Error | null>(null)

  const clearAuthError = useCallback(() => setAuthError(null), [])

  useEffect(() => {
    const auth = getFirebaseAuth()
    if (!auth) {
      return
    }
    const unsub = onAuthStateChanged(
      auth,
      (u) => {
        setUser(u)
        setAuthError(null)
        setLoading(false)
      },
      (e) => {
        setAuthError(e instanceof Error ? e : new Error("Auth failed."))
        setLoading(false)
      },
    )
    return () => unsub()
  }, [])

  const signInAnonymous = useCallback(async () => {
    const auth = getFirebaseAuth()
    if (!auth) {
      const err = new Error("Firebase is not configured.")
      setAuthError(err)
      throw err
    }
    setAuthError(null)
    try {
      const cred = await signInAnonymously(auth)
      return cred.user
    } catch (e) {
      const err = e instanceof Error ? e : new Error("Anonymous sign-in failed.")
      setAuthError(err)
      throw err
    }
  }, [])

  const signInWithGoogle = useCallback(async () => {
    const auth = getFirebaseAuth()
    if (!auth) throw new Error("Firebase is not configured.")
    await signInWithPopup(auth, new GoogleAuthProvider())
  }, [])

  const signInWithEmail = useCallback(async (email: string, password: string) => {
    const auth = getFirebaseAuth()
    if (!auth) throw new Error("Firebase is not configured.")
    await signInWithEmailAndPassword(auth, email.trim(), password)
  }, [])

  const signUpWithEmail = useCallback(
    async (email: string, password: string, displayName: string) => {
      const auth = getFirebaseAuth()
      if (!auth) throw new Error("Firebase is not configured.")
      const cred = await createUserWithEmailAndPassword(auth, email.trim(), password)
      const name = displayName.trim() || "Presenter"
      await updateProfile(cred.user, { displayName: name })
      setUser({ ...cred.user, displayName: name } as User)
    },
    [],
  )

  const doSignOut = useCallback(async () => {
    const auth = getFirebaseAuth()
    if (!auth) return
    await signOut(auth)
  }, [])

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      loading,
      configured,
      authError,
      clearAuthError,
      signInAnonymous,
      signInWithGoogle,
      signInWithEmail,
      signUpWithEmail,
      signOut: doSignOut,
    }),
    [user, loading, configured, authError, clearAuthError, signInAnonymous, signInWithGoogle, signInWithEmail, signUpWithEmail, doSignOut],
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
