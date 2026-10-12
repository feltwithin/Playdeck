"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth as useClerkAuth } from "@clerk/nextjs"

import { GlassLoader } from "@/design-system"
import { signInUrlReturningHere } from "@/features/auth/redirect"
import { useAuthUser } from "@/features/live/auth-provider"
import { SlideErrorBoundary } from "@/features/slides/slide-error-boundary"

function JoinAuthBootstrap({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const { isLoaded: clerkLoaded, isSignedIn } = useClerkAuth()
  const { user, loading } = useAuthUser()

  useEffect(() => {
    if (!clerkLoaded) return
    if (isSignedIn) return
    router.replace(signInUrlReturningHere("/student/sign-in"))
  }, [clerkLoaded, isSignedIn, router])

  if (!clerkLoaded || !isSignedIn) return <GlassLoader />
  // Wait for the Convex identity before mounting data queries so they always
  // run authenticated.
  if (loading || !user) return <GlassLoader />

  return <>{children}</>
}

/** Auth gate + error boundary shared by the student portal and TakeAway. */
export function StudentPortalGate({ children }: { children: React.ReactNode }) {
  return (
    <JoinAuthBootstrap>
      <SlideErrorBoundary title="Join view crashed">
        {children}
      </SlideErrorBoundary>
    </JoinAuthBootstrap>
  )
}
