"use client"

import { Loader2 } from "lucide-react"

import { FirebaseAuthProvider, useAuthUser } from "@/features/firestore/auth-provider"
import { useEffect } from "react"

function JoinAuthBootstrap({ children }: { children: React.ReactNode }) {
  const { user, loading, signInAnonymous } = useAuthUser()

  useEffect(() => {
    if (!loading && !user) {
      signInAnonymous().catch(() => {})
    }
  }, [loading, user, signInAnonymous])

  if (loading || !user) {
    return (
      <div className="flex min-h-svh items-center justify-center bg-background">
        <Loader2 className="size-8 animate-spin text-muted-foreground" aria-label="Loading" />
      </div>
    )
  }

  return <>{children}</>
}

export default function JoinLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <FirebaseAuthProvider>
      <JoinAuthBootstrap>{children}</JoinAuthBootstrap>
    </FirebaseAuthProvider>
  )
}
