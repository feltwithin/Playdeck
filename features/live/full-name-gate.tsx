"use client"

import { useState } from "react"
import { useMutation } from "convex/react"

import { ArrowLeft } from "@react-zero-ui/icon-sprite"

import { Button, Input } from "@/design-system"
import { StagePanel, StudentStage } from "@/features/live/student-stage"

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
    <StudentStage>
      <StagePanel>
        <header className="flex flex-col gap-1.5">
          <h1 className="text-2xl font-extrabold tracking-[-0.02em]">
            Enter your full name
          </h1>
          <p className="text-sm text-muted-foreground">
            Your teacher needs your full name with accents to join this session.
            Nhập họ tên đầy đủ có dấu. You only do this once.
          </p>
        </header>
        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="full-name" className="text-sm font-bold">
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
              className="h-14 text-lg font-bold md:text-lg"
            />
          </div>
          {needsAccentConfirm ? (
            <label className="flex items-center gap-2 text-sm font-medium">
              <input
                type="checkbox"
                className="size-4 accent-(--brand)"
                checked={noAccents}
                onChange={(e) => setNoAccents(e.target.checked)}
              />
              My name has no accents
            </label>
          ) : null}
          {error ? (
            <p className="text-sm font-medium text-destructive" role="alert">
              {error}
            </p>
          ) : null}
          <div className="flex flex-col-reverse gap-3 sm:flex-row">
            <Button
              type="button"
              variant="ghost"
              size="lg"
              onClick={onBack}
              disabled={busy}
            >
              <ArrowLeft data-icon="inline-start" />
              Back
            </Button>
            <Button type="submit" size="lg" className="flex-1" disabled={busy}>
              {busy ? "Saving…" : "Save and join"}
            </Button>
          </div>
        </form>
      </StagePanel>
    </StudentStage>
  )
}
