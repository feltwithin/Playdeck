"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useAuth as useClerkAuth, useUser as useClerkUser } from "@clerk/nextjs"
import { Loader2 } from "lucide-react"

import { getRoleFromClerkUser, type UserRole } from "@/features/auth/roles"
import { Button } from "@/design-system"

export default function OnboardingPage() {
  const router = useRouter()
  const { isLoaded: authLoaded, isSignedIn } = useClerkAuth()
  const { user, isLoaded: userLoaded } = useClerkUser()
  const [saving, setSaving] = useState<UserRole | null>(null)
  const [error, setError] = useState<string | null>(null)

  const loaded = authLoaded && userLoaded
  const role = getRoleFromClerkUser(user)

  useEffect(() => {
    if (!loaded) return
    if (!isSignedIn) return
    if (role === "teacher") router.replace("/presenter/decks")
    else if (role === "student") router.replace("/join")
  }, [loaded, isSignedIn, role, router])

  if (!loaded) {
    return (
      <div className="flex min-h-svh items-center justify-center">
        <Loader2 className="size-8 animate-spin text-muted-foreground" aria-label="Loading" />
      </div>
    )
  }

  if (!isSignedIn || !user) {
    return (
      <div className="flex min-h-svh flex-col items-center justify-center gap-4 p-6 text-center">
        <h1 className="text-lg font-semibold">Sign in to continue</h1>
        <p className="max-w-md text-sm text-muted-foreground">
          Choose how you use PlayDeck after signing in.
        </p>
        <div className="flex gap-2">
          <Link
            href="/presenter/sign-in"
            className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground"
          >
            Teacher sign in
          </Link>
          <Link
            href="/student/sign-in"
            className="inline-flex h-10 items-center justify-center rounded-md border border-input bg-background px-4 text-sm font-medium"
          >
            Student sign in
          </Link>
        </div>
      </div>
    )
  }

  if (role) {
    return (
      <div className="flex min-h-svh items-center justify-center">
        <Loader2 className="size-8 animate-spin text-muted-foreground" aria-label="Loading" />
      </div>
    )
  }

  const chooseRole = async (next: UserRole) => {
    setError(null)
    setSaving(next)
    try {
      await user.update({ unsafeMetadata: { role: next } })
      router.replace(next === "teacher" ? "/presenter/decks" : "/join")
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not save. Try again.")
      setSaving(null)
    }
  }

  return (
    <div className="flex min-h-svh items-center justify-center p-6">
      <div className="w-full max-w-md space-y-6 text-center">
        <div className="space-y-1">
          <h1 className="font-heading text-2xl font-bold tracking-tight">
            How do you use PlayDeck?
          </h1>
          <p className="text-sm text-muted-foreground">
            Teachers create slides and run sessions. Students join sessions to
            learn and compete.
          </p>
        </div>
        {error ? (
          <p role="alert" className="text-sm text-destructive">
            {error}
          </p>
        ) : null}
        <div className="flex flex-col gap-2">
          <Button
            type="button"
            size="lg"
            disabled={saving != null}
            onClick={() => chooseRole("teacher")}
          >
            {saving === "teacher" ? "Saving…" : "I'm a teacher"}
          </Button>
          <Button
            type="button"
            size="lg"
            variant="outline"
            disabled={saving != null}
            onClick={() => chooseRole("student")}
          >
            {saving === "student" ? "Saving…" : "I'm a student"}
          </Button>
        </div>
      </div>
    </div>
  )
}
