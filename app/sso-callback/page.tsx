"use client"

import { Suspense } from "react"
import { useSearchParams } from "next/navigation"
import { AuthenticateWithRedirectCallback } from "@clerk/nextjs"

import { GlassLoaderInline } from "@/design-system"
import { SkyBackground } from "@/design-system/components/sky-background"
import { safeRedirectPath } from "@/features/auth/redirect"

/**
 * Lands here after Google / Facebook sign-in from the landing panel; Clerk
 * finishes the OAuth handshake and forwards to the redirect URL it was given.
 */
export default function SsoCallbackPage() {
  return (
    <div className="flex min-h-svh items-center justify-center px-6">
      <SkyBackground />
      <GlassLoaderInline label="Signing you in…" className="py-0" />
      <Suspense>
        <Callback />
      </Suspense>
      {/* Bot protection may be needed if the OAuth account is brand new. */}
      <div id="clerk-captcha" />
    </div>
  )
}

/**
 * `?to=` covers Clerk swapping sign-in ↔ sign-up mid-OAuth (new Google account
 * on "Sign in"), which otherwise falls back to the env default of `/`.
 */
function Callback() {
  const to = safeRedirectPath(useSearchParams().get("to"), "/")
  return (
    <AuthenticateWithRedirectCallback
      signInFallbackRedirectUrl={to}
      signUpFallbackRedirectUrl={to}
    />
  )
}
