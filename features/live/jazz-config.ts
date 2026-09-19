"use client"

import { app } from "@/schema"

/**
 * Jazz v2 client configuration.
 *
 * Values are injected as static `process.env.NEXT_PUBLIC_*` member
 * expressions (Next.js inlines them at build time — dynamic
 * `process.env[name]` is NOT inlined in the browser bundle).
 *
 * - `NEXT_PUBLIC_JAZZ_APP_ID`: namespace for storage + sync. Required.
 *   The `withJazz` Next plugin generates one into `.env` on first `dev` run.
 * - `NEXT_PUBLIC_JAZZ_SERVER_URL`: sync server. Optional — when unset the
 *   client runs local-only (durable on-device, syncs once a server is set).
 *   Jazz Cloud: `https://v2.sync.jazz.tools/`.
 */
export function getJazzAppId(): string | undefined {
  return process.env.NEXT_PUBLIC_JAZZ_APP_ID?.trim() || undefined
}

export function getJazzServerUrl(): string | undefined {
  return process.env.NEXT_PUBLIC_JAZZ_SERVER_URL?.trim() || undefined
}

export function isJazzConfigured(): boolean {
  return Boolean(getJazzAppId())
}

export { app as playdeckApp }
