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

import { buttonVariants } from "@/design-system"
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
 * outside the dashboard tree so Clerk's SSO callback can mount immediately.
 */
export function PresenterAuthGuard({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()
  const clerk = useClerk()
  const { isLoaded: clerkLoaded, isSignedIn } = useClerkAuth()
  const { user: clerkUser, isLoaded: clerkUserLoaded } = useClerkUser()
  const { user, loading: authLoading } = useAuthUser()
  // Render the loading fallback until after mount so SSR HTML matches the
  // first client render (auth state is client-only).
  const [mounted, setMounted] = useState(false)
  const [switching, setSwitching] = useState(false)

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- mount flag syncs SSR HTML with first client render (auth state is client-only)
    setMounted(true)
  }, [])

  const role = getRoleFromClerkUser(clerkUser)
  const isTeacher = role === "teacher"
  const needsRoleChoice = isSignedIn && !!user && role == null
  const loading = !mounted || !clerkLoaded || !clerkUserLoaded || authLoading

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
    router.replace("/presenter/sign-in")
  }, [isSignedIn, mounted, clerkLoaded, router])

  if (loading) return <AuthLoading />

  if (!isSignedIn) return <AuthLoading />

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
          <h1 className="font-display text-2xl font-medium tracking-[-0.02em] text-balance">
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
              className={buttonVariants({ size: "lg", className: "w-full" })}
            >
              Go to Join a session
            </Link>
            <button
              type="button"
              onClick={handleSwitchAccount}
              disabled={switching}
              className={buttonVariants({
                variant: "outline",
                size: "lg",
                className: "w-full",
              })}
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
