"use client"

import { useTransition } from "react"

import { toast } from "@/design-system"
import { toErrorMessage } from "@/features/live/mutation-errors"

/** Runs a mutation with a pending flag and success/error toasts. */
export function useRun() {
  const [pending, startTransition] = useTransition()
  const run = (fn: () => Promise<unknown>, done: string, after?: () => void) =>
    startTransition(async () => {
      try {
        await fn()
        toast.success(done)
        after?.()
      } catch (err) {
        toast.error(toErrorMessage(err) ?? "Something went wrong.")
      }
    })
  return { run, pending }
}

export function agoFromMs(ms: number | null | undefined): string {
  if (ms == null) return "never"
  return new Date(ms).toLocaleDateString(undefined, { month: "short", day: "numeric" })
}
