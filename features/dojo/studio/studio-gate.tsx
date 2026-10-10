"use client"

import { useConvexAuth, useQuery } from "convex/react"
import { notFound } from "next/navigation"

import { api } from "@/convex/_generated/api"
import { GlassLoader } from "@/design-system"

/**
 * UI gate for /studio/dojo. A convenience only: every Studio function calls
 * `requireDojoAdmin` on the server (docs/dojo/studio.md).
 */
export function DojoStudioGate({ children }: { children: React.ReactNode }) {
  const { isLoading, isAuthenticated } = useConvexAuth()
  const me = useQuery(api.dojo.access.whoAmI, isLoading ? "skip" : {})
  if (isLoading || (isAuthenticated && me === undefined)) return <GlassLoader />
  if (!me?.isAdmin) notFound()
  return <div className="flex min-h-svh flex-col bg-background">{children}</div>
}
