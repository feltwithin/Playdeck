"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import {
  useAuth as useClerkAuth,
  useClerk,
  useUser as useClerkUser,
} from "@clerk/nextjs"
import { Loader2 } from "lucide-react"

import { getRoleFromClerkUser } from "@/features/auth/roles"
import { useAuthUser } from "@/features/live/auth-provider"

function AuthLoading() {
  return (
    <div className="flex min-h-svh items-center justify-center bg-background">
      <Loader2 className="size-8 animate-spin text-muted-foreground" aria-label="Loading" />
    </div>
  )
}

/**
 * Dashboard-only gate. Auth catch-alls (/presenter/sign-in|sign-up) live
 * outside Jazz so Clerk's SSO callback can mount immediately.
 */
export function PresenterAuthGuard({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()
  const clerk = useClerk()
  const { isLoaded: clerkLoaded, isSignedIn } = useClerkAuth()
  const { user: clerkUser, isLoaded: clerkUserLoaded } = useClerkUser()
  const { user, loading: jazzLoading } = useAuthUser()
  // Render the loading fallback until after mount so SSR HTML matches the
  // first client render (auth state is client-only).
  const [mounted, setMounted] = useState(false)
  const [switching, setSwitching] = useState(false)
  // After the first ready teacher session, keep the dashboard mounted through
  // a brief Jazz re-link instead of swapping back to AuthLoading.
  const [hadReadySession, setHadReadySession] = useState(false)

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- mount flag syncs SSR HTML with first client render (auth state is client-only)
    setMounted(true)
  }, [])

  const role = getRoleFromClerkUser(clerkUser)
  const isTeacher = role === "teacher"
  const needsRoleChoice = isSignedIn && !!user && role == null
  // First paint still waits on Jazz; later re-links do not blank the page.
  const bootstrapping =
    !mounted ||
    !clerkLoaded ||
    !clerkUserLoaded ||
    (jazzLoading && !hadReadySession)
  const loading = bootstrapping

  useEffect(() => {
    if (bootstrapping) return
    if (!isSignedIn || !user || !isTeacher || needsRoleChoice) return
    setHadReadySession(true)
  }, [bootstrapping, isSignedIn, user, isTeacher, needsRoleChoice])

  useEffect(() => {
    if (loading) return
    if (!isSignedIn || !user) return
    // Legacy / role-less accounts pick a role first.
    if (role == null) {
      if (pathname !== "/onboarding") router.replace("/onboarding")
    }
  }, [isSignedIn, user, loading, pathname, router, role])

  useEffect(() => {
    if (!mounted || !clerkLoaded) return
    if (isSignedIn) return
    setHadReadySession(false)
    router.replace("/presenter/sign-in")
  }, [isSignedIn, mounted, clerkLoaded, router])

  if (loading) return <AuthLoading />

  if (!isSignedIn) return <AuthLoading />

  // Brief Jazz re-link: keep the last good dashboard tree mounted.
  if (hadReadySession && (!user || jazzLoading)) {
    return <>{children}</>
  }

  if (!user) return <AuthLoading />

  if (needsRoleChoice) return <AuthLoading />

  // Signed in as a student: block the editor/decks area explicitly.
  if (!isTeacher) {
    const email = clerkUser?.primaryEmailAddress?.emailAddress ?? null
    const handleSwitchAccount = async () => {
      setSwitching(true)
      try {
        await clerk.signOut()
        router.replace("/presenter/sign-in")
      } finally {
        setSwitching(false)
      }
    }
    return (
      <div className="flex min-h-svh items-center justify-center p-6">
        <div className="w-full max-w-sm space-y-4 text-center">
          <h1 className="font-heading text-2xl font-bold tracking-tight">
            Teacher account required
          </h1>
          <p className="text-sm text-muted-foreground">
            {email ? (
              <>
                You&apos;re signed in as{" "}
                <span className="font-medium text-foreground">{email}</span>{" "}
                with a student account.{" "}
              </>
            ) : (
              <>You&apos;re signed in with a student account. </>
            )}
            Only teacher accounts can create slides and access the editor.
          </p>
          <div className="flex flex-col gap-2">
            <Link
              href="/join"
              className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground"
            >
              Go to Join a session
            </Link>
            <button
              type="button"
              onClick={handleSwitchAccount}
              disabled={switching}
              className="inline-flex h-10 items-center justify-center rounded-md border border-input bg-background px-4 text-sm font-medium disabled:opacity-50"
            >
              {switching ? "Signing out…" : "Switch to a teacher account"}
            </button>
          </div>
        </div>
      </div>
    )
  }

  return <>{children}</>
}
