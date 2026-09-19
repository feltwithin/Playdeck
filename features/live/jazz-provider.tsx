"use client"

import {
  createContext,
  useContext,
  useEffect,
  type ReactNode,
} from "react"
import { Loader2 } from "lucide-react"
import {
  JazzSessionProvider,
  useDb,
  useSession,
  type JazzSessionConfig,
} from "jazz-tools/react"
import type { Db } from "jazz-tools"

import {
  getJazzAppId,
  getJazzServerUrl,
  isJazzConfigured,
} from "@/features/live/jazz-config"

/**
 * Jazz v2 session + database provider.
 *
 * - Presenters and audience both get automatic local-first identities —
 *   no signup needed to start. The identity persists on-device.
 * - Presenters attach a display name/email profile on top (see
 *   auth-provider); production can upgrade the same account to external JWT
 *   via `linkJWT` without losing decks.
 * - Without `NEXT_PUBLIC_JAZZ_APP_ID` the tree renders with a null Db so
 *   routes can show "not configured" UI instead of crashing.
 */
const DbContext = createContext<Db | null>(null)

/** Database handle, or null when Jazz is not configured. */
export function useJazzDb(): Db | null {
  return useContext(DbContext)
}

let currentDb: Db | null = null

/**
 * Imperative Db accessor for event handlers (hooks cannot run there).
 * Prefer `useJazzDb()` in components.
 */
export function getJazzDb(): Db | null {
  return currentDb
}

/** Current Jazz account ID, or null while loading / unconfigured. */
export function useJazzAccountId(): string | null {
  const session = useSession()
  return session?.user.account ?? null
}

function DbBridge({ children }: { children: ReactNode }) {
  const db = useDb()
  useEffect(() => {
    currentDb = db
    return () => {
      if (currentDb === db) currentDb = null
    }
  }, [db])
  return <DbContext.Provider value={db}>{children}</DbContext.Provider>
}

function JazzLoading() {
  return (
    <div className="flex min-h-svh items-center justify-center bg-background">
      <Loader2
        className="size-8 animate-spin text-muted-foreground"
        aria-label="Loading"
      />
    </div>
  )
}

export function JazzAppProvider({ children }: { children: ReactNode }) {
  if (!isJazzConfigured()) {
    return <DbContext.Provider value={null}>{children}</DbContext.Provider>
  }
  const serverUrl = getJazzServerUrl()
  // AccountManagerConfig types serverUrl as required, but the runtime treats
  // a missing key as local-only mode (durable on-device, syncs once a server
  // URL is configured). The cast keeps that runtime behavior typed.
  const config = {
    appId: getJazzAppId()!,
    ...(serverUrl ? { serverUrl } : {}),
    initial: "local-first",
  } as unknown as JazzSessionConfig
  return (
    <JazzSessionProvider config={config} fallback={<JazzLoading />}>
      <DbBridge>{children}</DbBridge>
    </JazzSessionProvider>
  )
}

export type { Db }
