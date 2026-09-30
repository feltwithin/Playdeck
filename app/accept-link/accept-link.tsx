"use client"

import { useEffect, useRef, useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth, useSignIn } from "@clerk/nextjs"
import { Loader2 } from "lucide-react"

import { Alert, AlertDescription } from "@/design-system"

export function AcceptLink({ ticket }: { ticket: string | null }) {
  const router = useRouter()
  const { isLoaded, isSignedIn } = useAuth()
  const { signIn } = useSignIn()
  const started = useRef(false)
  const [error, setError] = useState<string | null>(
    ticket ? null : "This link is missing its sign-in ticket."
  )

  useEffect(() => {
    if (!ticket || !isLoaded || started.current) return
    started.current = true
    void (async () => {
      if (isSignedIn) return setError("This browser is already signed in.")
      const redeemed = await signIn.ticket({ ticket })
      if (redeemed.error) return setError(redeemed.error.message)
      const finalized = await signIn.finalize({
        navigate: ({ decorateUrl }) => {
          const url = decorateUrl("/join")
          if (url.startsWith("http")) window.location.href = url
          else router.replace(url)
        },
      })
      if (finalized.error) setError(finalized.error.message)
    })()
  }, [ticket, isLoaded, isSignedIn, signIn, router])

  return (
    <div className="flex min-h-svh items-center justify-center bg-background p-4">
      {error ? (
        <Alert variant="error" className="max-w-md">
          <AlertDescription>
            {error} Links work once and expire after 10 minutes; if you are
            already signed in here, use an incognito window.
          </AlertDescription>
        </Alert>
      ) : (
        <p
          className="flex items-center gap-2 text-sm text-muted-foreground"
          role="status"
        >
          <Loader2 className="size-4 animate-spin" aria-hidden />
          Signing you in…
        </p>
      )}
    </div>
  )
}
