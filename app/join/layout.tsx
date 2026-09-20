"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth as useClerkAuth } from "@clerk/nextjs"
import { Loader2 } from "lucide-react"

import { useAuthUser } from "@/features/live/auth-provider"
import { SlideErrorBoundary } from "@/features/slides/slide-error-boundary"

function AuthLoading() {
  return (
    <div
      className="flex min-h-svh items-center justify-center bg-background"
      role="status"
    >
      <Loader2
        className="size-8 animate-spin text-muted-foreground"
        aria-label="Loading"
      />
    </div>
  )
}

function JoinAuthBootstrap({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const { isLoaded: clerkLoaded, isSignedIn } = useClerkAuth()
  const { user, loading } = useAuthUser()

  useEffect(() => {
    if (!clerkLoaded) return
    if (isSignedIn) return
    router.replace("/student/sign-in")
  }, [clerkLoaded, isSignedIn, router])

  if (!clerkLoaded || !isSignedIn) return <AuthLoading />
  // Wait for the Convex identity before mounting data queries so they always
  // run authenticated.
  if (loading || !user) return <AuthLoading />

  return <>{children}</>
}

export default function JoinLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <JoinAuthBootstrap>
      <SlideErrorBoundary title="Join view crashed">
        {children}
      </SlideErrorBoundary>
    </JoinAuthBootstrap>
  )
}
