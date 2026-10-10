"use client"

import { useState } from "react"
import { useMutation, useQuery } from "convex/react"
import { Dices, X } from "@react-zero-ui/icon-sprite"

import { Button } from "@/design-system"

import { api } from "@/convex/_generated/api"
import type { Id } from "@/convex/_generated/dataModel"
import { toErrorMessage } from "@/features/live/live-session-mutations"

/**
 * Presenter-only fair picker. Drawing pings the student's device right away;
 * "Picked" counts the call toward fairness, "Didn't pick" doesn't and keeps
 * that student out of further draws this round.
 */
export function StudentPickerPanel({
  sessionId,
  currentPickUid,
  onClose,
}: {
  sessionId: string
  currentPickUid: string | null
  onClose: () => void
}) {
  const id = sessionId as Id<"liveSessions">
  const roster = useQuery(api.picker.roster, { sessionId: id })
  const draw = useMutation(api.picker.draw)
  const resolve = useMutation(api.picker.resolve)
  const clear = useMutation(api.picker.clear)
  const resetCounts = useMutation(api.picker.resetCounts)
  const [error, setError] = useState<string | null>(null)
  const [confirmReset, setConfirmReset] = useState(false)

  const drawn = roster?.find((r) => r.uid === currentPickUid) ?? null

  async function run(fn: () => Promise<unknown>) {
    setError(null)
    try {
      await fn()
    } catch (e) {
      setError(toErrorMessage(e) ?? "Something went wrong.")
    }
  }

  return (
    <div
      role="dialog"
      aria-label="Pick a student"
      className="absolute top-14 right-4 z-[60] w-80 rounded-2xl border border-border bg-card p-4 text-card-foreground shadow-lift"
    >
      <div className="mb-3 flex items-center justify-between">
        <h2 className="flex items-center gap-2 text-sm font-semibold">
          <Dices className="h-4 w-4" /> Pick a student
        </h2>
        <button type="button" onClick={onClose} aria-label="Close picker">
          <X className="h-4 w-4" />
        </button>
      </div>

      {drawn ? (
        <div className="mb-4 rounded-lg bg-primary/10 p-4 text-center">
          <p className="text-2xl font-bold">
            {drawn.fullName ?? drawn.username}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            {drawn.fullName ? `@${drawn.username} · ` : ""}called {drawn.count}×
          </p>
        </div>
      ) : (
        <p className="mb-4 text-sm text-muted-foreground">
          {roster && roster.length === 0
            ? "No students have joined yet."
            : "Draws from students called the fewest times. Their device is pinged immediately."}
        </p>
      )}

      {drawn ? (
        <div className="flex flex-col gap-2">
          <div className="flex gap-2">
            <Button
              className="flex-1"
              onClick={() =>
                run(() => resolve({ sessionId: id, picked: true }))
              }
            >
              Picked
            </Button>
            <Button
              className="flex-1"
              variant="outline"
              onClick={() =>
                run(() => resolve({ sessionId: id, picked: false }))
              }
            >
              Didn&apos;t pick
            </Button>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => run(() => clear({ sessionId: id }))}
          >
            Dismiss
          </Button>
        </div>
      ) : (
        <Button
          className="w-full"
          disabled={!roster || roster.length === 0}
          onClick={() => run(() => draw({ sessionId: id }))}
        >
          Pick a student
        </Button>
      )}

      {error ? (
        <p role="alert" className="mt-2 text-xs text-destructive">
          {error}
        </p>
      ) : null}

      <div className="mt-4 border-t border-border pt-3 text-xs text-muted-foreground">
        {confirmReset ? (
          <span className="flex items-center gap-2">
            Forget all call counts?
            <button
              type="button"
              className="font-medium text-destructive"
              onClick={() =>
                run(async () => {
                  await resetCounts({ sessionId: id })
                  setConfirmReset(false)
                })
              }
            >
              Reset
            </button>
            <button type="button" onClick={() => setConfirmReset(false)}>
              Cancel
            </button>
          </span>
        ) : (
          <button type="button" onClick={() => setConfirmReset(true)}>
            Reset counts
          </button>
        )}
      </div>
    </div>
  )
}
