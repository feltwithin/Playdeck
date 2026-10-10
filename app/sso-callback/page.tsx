"use client"

import { AuthenticateWithRedirectCallback } from "@clerk/nextjs"

import { GlassLoaderInline } from "@/design-system"
import { SkyBackground } from "@/design-system/components/sky-background"

/**
 * Lands here after Google / Facebook sign-in from the landing panel; Clerk
 * finishes the OAuth handshake and forwards to the redirect URL it was given.
 */
export default function SsoCallbackPage() {
  return (
    <div className="flex min-h-svh items-center justify-center px-6">
      <SkyBackground />
      <GlassLoaderInline label="Signing you in…" className="py-0" />
      <AuthenticateWithRedirectCallback />
      {/* Bot protection may be needed if the OAuth account is brand new. */}
      <div id="clerk-captcha" />
    </div>
  )
}
