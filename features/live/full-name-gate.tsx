"use client"

import { useState } from "react"
import { useMutation } from "convex/react"

import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Input,
} from "@/design-system"

import { api } from "@/convex/_generated/api"
import {
  fullNameError,
  isPlainAscii,
  normalizeFullName,
} from "@/convex/lib/fullName"
import { toErrorMessage } from "@/features/live/live-session-mutations"

/** Shown before joining a session that requires students' full names. */
export function FullNameGate({ onBack }: { onBack: () => void }) {
  const saveName = useMutation(api.studentNames.setMine)
  const [value, setValue] = useState("")
  const [noAccents, setNoAccents] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const normalized = normalizeFullName(value)
  const needsAccentConfirm = normalized !== "" && isPlainAscii(normalized)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const invalid = fullNameError(normalized)
    if (invalid) return setError(invalid)
    if (needsAccentConfirm && !noAccents) {
      return setError("Add your accents (dấu), or tick the box below.")
    }
    setError(null)
    setBusy(true)
    try {
      await saveName({ fullName: normalized })
    } catch (err) {
      setError(toErrorMessage(err) ?? "Could not save your name.")
      setBusy(false)
    }
  }

  return (
    <div className="flex min-h-svh flex-col items-center justify-center p-6">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Enter your full name</CardTitle>
          <CardDescription>
            Your teacher needs your full name with accents to join this
            session. Nhập họ tên đầy đủ có dấu. You only do this once.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form className="flex flex-col gap-3" onSubmit={handleSubmit}>
            <label htmlFor="full-name" className="text-sm font-medium">
              Full name
            </label>
            <Input
              id="full-name"
              placeholder="e.g. Nguyễn Văn An"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              maxLength={60}
              autoComplete="name"
              disabled={busy}
              aria-invalid={error ? true : undefined}
            />
            {needsAccentConfirm ? (
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={noAccents}
                  onChange={(e) => setNoAccents(e.target.checked)}
                />
                My name has no accents
              </label>
            ) : null}
            {error ? (
              <p className="text-sm text-destructive" role="alert">
                {error}
              </p>
            ) : null}
            <div className="flex gap-2">
              <Button type="submit" size="lg" className="flex-1" disabled={busy}>
                {busy ? "Saving…" : "Save and join"}
              </Button>
              <Button
                type="button"
                variant="outline"
                size="lg"
                onClick={onBack}
                disabled={busy}
              >
                ← Back
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
