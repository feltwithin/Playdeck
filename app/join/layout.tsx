"use client"

import { useEffect, useRef, useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth as useClerkAuth } from "@clerk/nextjs"
import { Loader2 } from "lucide-react"

import { JazzAuthProvider, useAuthUser } from "@/features/live/auth-provider"
import { JazzAppProvider } from "@/features/live/jazz-provider"
import { SlideErrorBoundary } from "@/features/slides/slide-error-boundary"
import { Button } from "@/design-system"

function AuthLoading() {
  return (
    <div
      className="flex min-h-svh items-center justify-center bg-background"
      role="status"
    >
      <Loader2 className="size-8 animate-spin text-muted-foreground" aria-label="Loading" />
    </div>
  )
}

function JoinAuthBootstrap({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const { isLoaded: clerkLoaded, isSignedIn } = useClerkAuth()
  const { user, loading, configured, authError, clearAuthError, signInAnonymous } =
    useAuthUser()
  const [localError, setLocalError] = useState<string | null>(null)
  const [retryNonce, setRetryNonce] = useState(0)
  // Guard against concurrent / repeated auto-sign-in attempts. Without this,
  // a failing sign-in would either spin forever (error swallowed) or
  // retry in a tight loop whenever the layout re-renders.
  const attemptInFlight = useRef(false)
  const autoAttempted = useRef(false)

  useEffect(() => {
    if (!clerkLoaded || !isSignedIn) return
    if (loading || user) return
    if (!configured) return
    if (attemptInFlight.current || autoAttempted.current) return
    attemptInFlight.current = true
    autoAttempted.current = true
    let cancelled = false
    setLocalError(null)
    signInAnonymous()
      .catch((e: unknown) => {
        if (cancelled) return
        setLocalError(
          e instanceof Error ? e.message : "Could not connect. Try again.",
        )
      })
      .finally(() => {
        attemptInFlight.current = false
      })
    return () => {
      cancelled = true
    }
    // retryNonce intentionally re-triggers a single manual retry.
  }, [clerkLoaded, isSignedIn, loading, user, configured, signInAnonymous, retryNonce])

  useEffect(() => {
    if (!clerkLoaded) return
    if (isSignedIn) return
    router.replace("/student/sign-in")
  }, [clerkLoaded, isSignedIn, router])

  const handleRetry = () => {
    clearAuthError()
    setLocalError(null)
    autoAttempted.current = false
    attemptInFlight.current = false
    setRetryNonce((n) => n + 1)
  }

  if (!clerkLoaded || loading) return <AuthLoading />

  if (!isSignedIn) return <AuthLoading />

  if (!configured) {
    return (
      <div className="flex min-h-svh flex-col items-center justify-center gap-4 p-6 text-center">
        <p role="alert" className="text-sm text-destructive">
          Jazz is not configured. Add NEXT_PUBLIC_JAZZ_APP_ID env vars.
        </p>
      </div>
    )
  }

  const errorMessage = localError ?? authError?.message ?? null
  if (!user) {
    if (errorMessage) {
      return (
        <div className="flex min-h-svh flex-col items-center justify-center gap-4 p-6 text-center">
          <p role="alert" className="max-w-md text-sm text-destructive">
            Could not connect: {errorMessage}
          </p>
          <Button type="button" variant="outline" onClick={handleRetry}>
            Try again
          </Button>
        </div>
      )
    }
    return <AuthLoading />
  }

  return <>{children}</>
}

export default function JoinLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <JazzAppProvider>
      <JazzAuthProvider>
        <JoinAuthBootstrap>
          <SlideErrorBoundary title="Join view crashed">
            {children}
          </SlideErrorBoundary>
        </JoinAuthBootstrap>
      </JazzAuthProvider>
    </JazzAppProvider>
  )
}
