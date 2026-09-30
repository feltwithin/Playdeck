"use client"

import { useAuth, useClerk, useUser } from "@clerk/nextjs"

/** Visible only inside an impersonated (actor-token) session. */
export function ImpersonationBanner() {
  const { actor } = useAuth()
  const { user } = useUser()
  const { signOut } = useClerk()
  if (!actor) return null
  const who = user?.primaryEmailAddress?.emailAddress ?? "a test user"
  return (
    <div className="fixed inset-x-0 bottom-0 z-[100] flex items-center justify-center gap-3 bg-amber-500 px-4 py-1.5 text-xs font-medium text-black">
      <span>Impersonating {who}</span>
      <button
        type="button"
        className="underline underline-offset-2"
        onClick={() => signOut({ redirectUrl: "/" })}
      >
        End
      </button>
    </div>
  )
}
