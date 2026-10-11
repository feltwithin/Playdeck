"use client"

import type { ReactNode } from "react"
import { ConvexReactClient } from "convex/react"
import { ConvexProviderWithClerk } from "convex/react-clerk"
import { ConvexQueryCacheProvider } from "convex-helpers/react/cache/provider"
import { useAuth } from "@clerk/nextjs"

const convexUrl = process.env.NEXT_PUBLIC_CONVEX_URL

/**
 * Singleton Convex client. Also exported imperatively so event handlers can
 * call mutations the same way the old `getJazzDb()` helper was used.
 * `ConvexProviderWithClerk` is mounted with this exact instance.
 */
export const convex: ConvexReactClient | null = convexUrl
  ? new ConvexReactClient(convexUrl)
  : null

export function isConvexConfigured(): boolean {
  return convex !== null
}

/** Imperative client accessor for event handlers (hooks cannot run there). */
export function getConvexDb(): ConvexReactClient | null {
  return convex
}

export function ConvexAppProvider({ children }: { children: ReactNode }) {
  if (!convex) {
    return (
      <div
        role="alert"
        className="flex min-h-svh items-center justify-center p-6 text-center text-sm text-destructive"
      >
        Convex is not configured. Add NEXT_PUBLIC_CONVEX_URL.
      </div>
    )
  }
  return (
    <ConvexProviderWithClerk client={convex} useAuth={useAuth}>
      {/* Keeps subscriptions alive for 5 min after unmount, so cached
          `useQuery` (convex-helpers/react/cache/hooks) renders instantly on
          back-and-forth navigation instead of starting cold. */}
      <ConvexQueryCacheProvider>{children}</ConvexQueryCacheProvider>
    </ConvexProviderWithClerk>
  )
}
