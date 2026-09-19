"use client"

import { useRef, useState } from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { Loader2 } from "lucide-react"
import { useEffect } from "react"

import { Button, Input } from "@/design-system"
import { useAuthUser } from "@/features/live/auth-provider"

function isPresenterAuthRoute(pathname: string): boolean {
  return pathname === "/presenter/sign-in" || pathname === "/presenter/sign-up"
}

function AuthLoading() {
  return (
    <div className="flex min-h-svh items-center justify-center bg-background">
      <Loader2 className="size-8 animate-spin text-muted-foreground" aria-label="Loading" />
    </div>
  )
}

function mapAuthError(err: unknown): string {
  if (err instanceof Error) return err.message
  return "Something went wrong. Try again."
}

export function PresenterAuthGuard({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()
  const { user, loading, configured, signInWithEmail, signInOnThisDevice, signUpWithEmail } =
    useAuthUser()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [displayName, setDisplayName] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [pending, setPending] = useState(false)
  // Render the loading fallback until after mount so SSR HTML matches the
  // first client render (auth state is client-only).
  const [mounted, setMounted] = useState(false)
  const formRef = useRef<HTMLFormElement>(null)

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- mount flag syncs SSR HTML with first client render (auth state is client-only)
    setMounted(true)
  }, [])

  useEffect(() => {
    if (loading) return
    if (!user) return
    if (!isPresenterAuthRoute(pathname)) return
    router.replace("/presenter/decks")
  }, [user, loading, pathname, router])

  useEffect(() => {
    if (!mounted || loading) return
    if (user) return
    if (isPresenterAuthRoute(pathname)) return
    router.replace("/presenter/sign-in")
  }, [user, loading, mounted, pathname, router])

  if (!mounted || loading) return <AuthLoading />

  if (user) {
    if (isPresenterAuthRoute(pathname)) return <AuthLoading />
    return <>{children}</>
  }

  // Not signed in: only auth routes render forms; other presenter routes
  // redirect to sign-in (no intermediate page).
  if (!isPresenterAuthRoute(pathname)) {
    return <AuthLoading />
  }

  const isSignUpRoute = pathname === "/presenter/sign-up"

  async function submitEmailAuth() {
    if (pending || !configured) return
    setError(null)
    setPending(true)
    try {
      if (isSignUpRoute) {
        await signUpWithEmail(email, password, displayName)
      } else {
        await signInWithEmail(email, password)
      }
    } catch (err) {
      setError(mapAuthError(err))
    } finally {
      setPending(false)
    }
  }

  function handleEmailAuth(e: React.FormEvent) {
    e.preventDefault()
    void submitEmailAuth()
  }

  // Explicit Enter-to-submit: some input implementations (autofill, password
  // managers, headless UI wrappers) can swallow implicit form submission, so
  // route Enter through requestSubmit (runs native validation, then onSubmit).
  function handleFormKeyDown(e: React.KeyboardEvent<HTMLFormElement>) {
    if (e.key !== "Enter") return
    const target = e.target as HTMLElement | null
    if (target && (target.tagName === "TEXTAREA" || target.tagName === "BUTTON")) return
    if (pending || !configured) return
    e.preventDefault()
    const form = formRef.current
    if (!form) return
    if (typeof form.requestSubmit === "function") {
      form.requestSubmit()
    } else {
      void submitEmailAuth()
    }
  }

  async function handleDevice() {
    setError(null)
    setPending(true)
    try {
      await signInOnThisDevice(displayName || (email.split("@")[0] ?? "Presenter"))
    } catch (err) {
      setError(mapAuthError(err))
    } finally {
      setPending(false)
    }
  }

  return (
    <div className="flex min-h-svh items-center justify-center p-6">
      <div className="w-full max-w-sm space-y-6">
        <div className="space-y-1 text-center">
          <h1 className="font-heading text-2xl font-bold tracking-tight">
            {isSignUpRoute ? "Create your account" : "Welcome back"}
          </h1>
          <p className="text-sm text-muted-foreground">
            {isSignUpRoute
              ? "Start building interactive decks for your classroom."
              : "Sign in to manage your decks."}
          </p>
        </div>

        {!configured ? (
          <p className="rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive">
            Jazz is not configured. Add NEXT_PUBLIC_JAZZ_APP_ID env vars.
          </p>
        ) : null}

        {error ? (
          <p className="rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive">{error}</p>
        ) : null}

        <form
          ref={formRef}
          className="flex flex-col gap-4"
          onSubmit={handleEmailAuth}
          onKeyDown={handleFormKeyDown}
        >
          {isSignUpRoute ? (
            <div className="flex flex-col gap-1.5">
              <label htmlFor="presenter-display-name" className="text-sm font-medium">
                Display name
              </label>
              <Input
                id="presenter-display-name"
                name="name"
                type="text"
                required
                autoComplete="name"
                placeholder="Ms. Nguyen"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
              />
            </div>
          ) : null}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="presenter-email" className="text-sm font-medium">
              Email
            </label>
            <Input
              id="presenter-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="presenter-password" className="text-sm font-medium">
              Password
            </label>
            <Input
              id="presenter-password"
              name="password"
              type="password"
              enterKeyHint="go"
              required
              autoComplete={isSignUpRoute ? "new-password" : "current-password"}
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <Button type="submit" size="lg" disabled={pending || !configured} className="mt-2">
            {pending
              ? isSignUpRoute
                ? "Creating account…"
                : "Signing in…"
              : isSignUpRoute
                ? "Create account"
                : "Sign in"}
          </Button>
        </form>

        <div className="flex flex-col gap-4">
          <Button
            type="button"
            variant="outline"
            size="lg"
            disabled={pending || !configured}
            onClick={handleDevice}
          >
            Continue on this device
          </Button>
          <p className="text-center text-sm text-muted-foreground">
            {isSignUpRoute ? (
              <>
                Already have an account?{" "}
                <Link
                  href="/presenter/sign-in"
                  className="font-medium text-primary underline underline-offset-4 hover:text-primary/80"
                >
                  Sign in
                </Link>
              </>
            ) : (
              <>
                Don&apos;t have an account?{" "}
                <Link
                  href="/presenter/sign-up"
                  className="font-medium text-primary underline underline-offset-4 hover:text-primary/80"
                >
                  Create one
                </Link>
              </>
            )}
          </p>
        </div>
      </div>
    </div>
  )
}
