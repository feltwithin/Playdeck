"use client"

import { useCallback, useEffect, useState } from "react"
import Link from "next/link"

import {
  Button,
  buttonVariants,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Input,
} from "@/design-system"

import {
  deckSlidesToRevealModels,
  parseMarkdownDocumentToSlides,
} from "@/features/decks/slide-markdown-document"
import { useAuthUser } from "@/features/firestore/auth-provider"
import { getFirebaseDb } from "@/features/firestore/firebase-app"
import { resolveJoinCode } from "@/features/firestore/join-codes"
import {
  clearJoinViewerSessionStorage,
  isJoinSessionExpired,
  readJoinSessionStartedAt,
  readStoredJoinDisplayName,
  readStoredJoinSessionId,
  saveJoinViewerSessionResume,
} from "@/features/firestore/join-session-storage"
import type { LiveBundle } from "@/features/firestore/live-bundle"
import {
  useLiveSession,
  useLiveSessionCollections,
} from "@/features/firestore/use-live-session"
import { LiveRevealFollower } from "@/features/slides/live-reveal-follower"

function JoinLiveSessionView({
  sessionId,
  uid,
  displayName,
  onReturnToCodeEntry,
}: {
  sessionId: string
  uid: string
  displayName: string
  onReturnToCodeEntry: () => void
}) {
  const sessionState = useLiveSession(sessionId)
  const collections = useLiveSessionCollections(sessionId)

  if (sessionState.loading) {
    return (
      <div className="flex min-h-svh items-center justify-center text-sm text-muted-foreground">
        Connecting to session…
      </div>
    )
  }

  const session = sessionState.data

  if (!session) {
    return (
      <div className="flex min-h-svh flex-col items-center justify-center gap-4 p-6 text-center">
        <p className="text-sm text-muted-foreground">
          This session could not be found. It may have ended or the code may
          be wrong.
        </p>
        <Link href="/join" className={buttonVariants({ variant: "outline" })}>
          Back
        </Link>
      </div>
    )
  }

  if (typeof session.markdown !== "string") {
    return (
      <div className="flex min-h-svh items-center justify-center text-sm text-muted-foreground">
        Loading deck…
      </div>
    )
  }

  const parsedSlides = parseMarkdownDocumentToSlides(session.markdown)
  const slides = deckSlidesToRevealModels(parsedSlides)

  if (slides.length < 1) {
    return (
      <div className="flex min-h-svh flex-col items-center justify-center gap-4 p-6 text-center">
        <p className="text-sm text-muted-foreground">This session has no slides.</p>
        <Link href="/join" className={buttonVariants({ variant: "outline" })}>
          Back
        </Link>
      </div>
    )
  }

  if (session.status === "ended") {
    return (
      <div className="flex min-h-svh flex-col items-center justify-center gap-4 p-6 text-center">
        <p className="text-sm text-muted-foreground">
          This live session has ended.
        </p>
        <Button type="button" variant="outline" onClick={onReturnToCodeEntry}>
          Try another code
        </Button>
      </div>
    )
  }

  const bundle: LiveBundle = {
    session,
    players: collections.players.data,
    pollVotes: collections.pollVotes.data,
    questionStates: collections.questionStates.data,
    questionSubmissions: collections.questionSubmissions.data,
    teams: collections.teams.data,
    teamPrep: collections.teamPrep.data,
    powerupSelections: collections.powerupSelections.data,
    roundSummaries: collections.roundSummaries.data,
    loading:
      collections.players.loading ||
      collections.pollVotes.loading ||
      collections.questionStates.loading ||
      collections.questionSubmissions.loading ||
      collections.teams.loading ||
      collections.teamPrep.loading ||
      collections.powerupSelections.loading ||
      collections.roundSummaries.loading,
  }

  return (
    <LiveRevealFollower
      sessionId={sessionId}
      uid={uid}
      displayName={displayName}
      deckTitle={session.deckTitle}
      slides={slides}
      activeSlideIndex={session.activeSlideIndex}
      bundle={bundle}
    />
  )
}

export default function JoinPage() {
  const { user } = useAuthUser()

  const [step, setStep] = useState<1 | 2>(1)
  const [code, setCode] = useState("")
  const [resolvedSessionId, setResolvedSessionId] = useState<string | null>(null)
  const [displayName, setDisplayName] = useState("")
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [sessionId, setSessionId] = useState<string | null>(null)
  const [storageReady, setStorageReady] = useState(false)

  const { players } = useLiveSessionCollections(resolvedSessionId)

  const uid = user?.uid ?? ""
  const accountReady = !!user

  const applyStorageBootstrap = useCallback(() => {
    const sid = readStoredJoinSessionId()
    const started = readJoinSessionStartedAt()

    if (sid && started != null && !isJoinSessionExpired(started)) {
      const storedName = readStoredJoinDisplayName()
      if (storedName) setDisplayName(storedName)
      setSessionId(sid)
      return
    }

    if (sid != null || started != null) {
      clearJoinViewerSessionStorage()
    }
  }, [])

  useEffect(() => {
    // Deferred to a microtask: this is mount-once external store
    // (localStorage) synchronization, not render-derived state.
    queueMicrotask(() => {
      applyStorageBootstrap()
      setStorageReady(true)
    })
  }, [applyStorageBootstrap])

  async function handleSessionCodeSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    const trimmedCode = code.trim()

    if (!trimmedCode) {
      setError("Enter a session code.")
      return
    }

    setBusy(true)
    try {
      const db = getFirebaseDb()
      if (!db) {
        setError("Not connected. Try again in a moment.")
        return
      }

      const res = await resolveJoinCode(db, trimmedCode)

      if (!res.ok) {
        setError("Could not find a session for that code.")
        return
      }

      setResolvedSessionId(res.sessionId)
      setStep(2)
    } finally {
      setBusy(false)
    }
  }

  function handleBackFromUsername() {
    setStep(1)
    setResolvedSessionId(null)
    setError(null)
  }

  const handleReturnToCodeEntry = useCallback(() => {
    clearJoinViewerSessionStorage()
    setSessionId(null)
    setResolvedSessionId(null)
    setStep(1)
    setCode("")
    setDisplayName("")
    setError(null)
  }, [])

  async function handleJoin(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    const trimmedName = displayName.trim()

    if (!trimmedName) {
      setError("Enter your name.")
      return
    }

    if (trimmedName.length > 20) {
      setError("Username cannot exceed 20 characters.")
      return
    }

    if (!/^[a-zA-Z0-9_\-\s]+$/.test(trimmedName)) {
      setError("Username can only contain letters, numbers, spaces, underscores, and dashes.")
      return
    }

    if (!resolvedSessionId) {
      setError("Session is missing. Enter the code again.")
      setStep(1)
      return
    }
    if (!user) {
      setError("Still setting up. Try again in a moment.")
      return
    }

    if (players.loading) {
      setError("Connecting to session... try again.")
      return
    }

    const isTaken = players.data.some(
      (p) =>
        p.uid !== user.uid &&
        p.name.trim().toLowerCase() === trimmedName.toLowerCase(),
    )

    if (isTaken) {
      setError("That username is already taken in this session.")
      return
    }

    setBusy(true)
    try {
      saveJoinViewerSessionResume(resolvedSessionId, trimmedName)
      setSessionId(resolvedSessionId)
    } finally {
      setBusy(false)
    }
  }

  if (!storageReady) {
    return (
      <div className="flex min-h-svh items-center justify-center text-sm text-muted-foreground">
        Loading…
      </div>
    )
  }

  if (sessionId) {
    return (
      <JoinLiveSessionView
        sessionId={sessionId}
        uid={uid}
        displayName={displayName}
        onReturnToCodeEntry={handleReturnToCodeEntry}
      />
    )
  }

  return (
    <div className="flex min-h-svh flex-col items-center justify-center p-6">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Join a session</CardTitle>
          {step === 1 ? (
            <CardDescription>Enter the code and jump in!</CardDescription>
          ) : (
            <CardDescription>Enter how you want to appear to others.</CardDescription>
          )}
        </CardHeader>
        <CardContent>
          {step === 1 ? (
            <form
              className="flex flex-col gap-3"
              onSubmit={handleSessionCodeSubmit}
            >
              <div className="flex flex-col gap-1.5">
                <label htmlFor="join-session-code" className="text-sm font-medium">
                  Session code
                </label>
                <Input
                  id="join-session-code"
                  placeholder="Session code"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  autoCapitalize="characters"
                  autoCorrect="off"
                  spellCheck={false}
                  disabled={busy}
                  aria-invalid={error ? true : undefined}
                />
              </div>
              {error ? (
                <p className="text-sm text-destructive" role="alert">
                  {error}
                </p>
              ) : null}
              <div className="flex gap-2">
                <Button type="submit" size="lg" className="flex-1" disabled={busy}>
                  {busy ? "Checking…" : "Continue"}
                </Button>
                <Link
                  href="/"
                  className={buttonVariants({ variant: "outline", size: "lg" })}
                >
                  ← Back
                </Link>
              </div>
            </form>
          ) : (
            <form className="flex flex-col gap-3" onSubmit={handleJoin}>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="join-display-name" className="text-sm font-medium">
                  Username
                </label>
                <Input
                  id="join-display-name"
                  placeholder="Username"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  autoComplete="name"
                  disabled={busy}
                  aria-invalid={error ? true : undefined}
                />
              </div>
              {error ? (
                <p className="text-sm text-destructive" role="alert">
                  {error}
                </p>
              ) : null}
              <div className="flex gap-2">
                <Button
                  type="submit"
                  size="lg"
                  className="flex-1"
                  disabled={busy || !accountReady}
                >
                  {busy ? "Joining…" : accountReady ? "Join" : "Connecting…"}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="lg"
                  onClick={handleBackFromUsername}
                  disabled={busy}
                >
                  ← Back
                </Button>
              </div>
            </form>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
