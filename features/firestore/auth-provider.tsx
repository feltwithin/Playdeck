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
  signInAnonymous: async () => null,
  signInWithGoogle: async () => {},
  signInWithEmail: async () => {},
  signUpWithEmail: async () => {},
  signOut: async () => {},
})

export function FirebaseAuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const configured = isFirebaseConfigured()
  // Always start loading on both server and client so the first render
  // matches during hydration. The effect below resolves it on the client.
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const auth = getFirebaseAuth()
    if (!auth) {
      setLoading(false)
      return
    }
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u)
      setLoading(false)
    })
    return () => unsub()
  }, [])

  const signInAnonymous = useCallback(async () => {
    const auth = getFirebaseAuth()
    if (!auth) throw new Error("Firebase is not configured.")
    const cred = await signInAnonymously(auth)
    return cred.user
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
      signInAnonymous,
      signInWithGoogle,
      signInWithEmail,
      signUpWithEmail,
      signOut: doSignOut,
    }),
    [user, loading, configured, signInAnonymous, signInWithGoogle, signInWithEmail, signUpWithEmail, doSignOut],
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
