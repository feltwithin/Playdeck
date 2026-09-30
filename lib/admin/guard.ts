import { auth } from "@clerk/nextjs/server"
import { notFound } from "next/navigation"

type AdminCheck = {
  enabled: string | undefined
  secretKey: string | undefined
  adminUserIds: string | undefined
  userId: string | null
  actor: unknown
}

/**
 * Every condition must hold: tools switched on, Clerk *dev* instance, caller
 * listed in ADMIN_USER_IDS, and not itself an impersonated session.
 */
export function isAdminAllowed(check: AdminCheck): boolean {
  if (check.enabled !== "true") return false
  if (!check.secretKey?.startsWith("sk_test_")) return false
  if (!check.userId || check.actor) return false
  const allowed = (check.adminUserIds ?? "")
    .split(",")
    .map((id) => id.trim())
    .filter(Boolean)
  return allowed.includes(check.userId)
}

/** Server-only gate for /admin pages and actions. 404s on any failure. */
export async function requireAdmin(): Promise<{ userId: string }> {
  const { userId, actor } = await auth()
  const allowed = isAdminAllowed({
    enabled: process.env.ADMIN_TOOLS_ENABLED,
    secretKey: process.env.CLERK_SECRET_KEY,
    adminUserIds: process.env.ADMIN_USER_IDS,
    userId,
    actor,
  })
  if (!allowed || !userId) notFound()
  return { userId }
}
