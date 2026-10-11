"use client"

import { useConvexAuth } from "convex/react"
import { useQuery } from "convex-helpers/react/cache/hooks"
import { notFound } from "next/navigation"

import { api } from "@/convex/_generated/api"
import { DojoPageLoader } from "@/features/dojo/sketch-loader"

/**
 * UI gate for /dojo while Dojo is rolling out (`DOJO_ENABLED`; admins always
 * see it). A convenience only: every student function checks on the server.
 */
export function DojoGate({ children }: { children: React.ReactNode }) {
  const { isLoading, isAuthenticated } = useConvexAuth()
  const me = useQuery(api.dojo.access.whoAmI, isLoading ? "skip" : {})
  if (isLoading || (isAuthenticated && me === undefined)) return <DojoPageLoader />
  if (!me?.dojoEnabled) notFound()
  return <>{children}</>
}
