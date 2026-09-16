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
  useJoinSessionPlayers,
  useLiveSession,
  useLiveSessionCollections,
} from "@/features/firestore/use-live-session"
import { LiveRevealFollower } from "@/features/slides/live-reveal-follower"
import { SlideErrorBoundary } from "@/features/slides/slide-error-boundary"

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
  const collections = useLiveSessionCollections(sessionId, {
    viewerUid: uid,
    viewerIsPresenter: false,
  })

  if (sessionState.loading) {
    return (
      <div
        role="status"
        className="flex min-h-svh items-center justify-center text-sm text-muted-foreground"
      >
        Connecting to session…
      </div>
    )
  }

  if (sessionState.error) {
    return (
      <div className="flex min-h-svh flex-col items-center justify-center gap-4 p-6 text-center">
        <p role="alert" className="max-w-md text-sm text-destructive">
          Could not connect to this session: {sessionState.error.message}
        </p>
        <div className="flex gap-2">
          <Button
            type="button"
            variant="outline"
            onClick={() => sessionState.retry()}
          >
            Try again
          </Button>
          <Button type="button" variant="outline" onClick={onReturnToCodeEntry}>
            Try another code
          </Button>
        </div>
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
        <Button type="button" variant="outline" onClick={onReturnToCodeEntry}>
          Try another code
        </Button>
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

  const collectionError =
    collections.players.error ??
    collections.pollVotes.error ??
    collections.questionStates.error ??
    collections.questionSubmissions.error ??
    collections.questionResults.error ??
    collections.powerupRequests.error ??
    collections.teams.error ??
    collections.teamPrep.error ??
    collections.powerupSelections.error ??
    collections.roundSummaries.error ??
    null

  const retryCollections = () => {
    collections.players.retry()
    collections.pollVotes.retry()
    collections.questionStates.retry()
    collections.questionSubmissions.retry()
    collections.questionResults.retry()
    collections.powerupRequests.retry()
    collections.teams.retry()
    collections.teamPrep.retry()
    collections.powerupSelections.retry()
    collections.roundSummaries.retry()
  }

  if (collectionError) {
    return (
      <div className="flex min-h-svh flex-col items-center justify-center gap-4 p-6 text-center">
        <p role="alert" className="max-w-md text-sm text-destructive">
          Lost connection to live updates: {collectionError.message}
        </p>
        <div className="flex gap-2">
          <Button type="button" variant="outline" onClick={retryCollections}>
            Try again
          </Button>
          <Button type="button" variant="outline" onClick={onReturnToCodeEntry}>
            Try another code
          </Button>
        </div>
      </div>
    )
  }

  const bundle: LiveBundle = {
    session,
    players: collections.players.data,
    pollVotes: collections.pollVotes.data,
    questionStates: collections.questionStates.data,
    questionSubmissions: collections.questionSubmissions.data,
    questionResults: collections.questionResults.data,
    powerupRequests: collections.powerupRequests.data,
    teams: collections.teams.data,
    teamPrep: collections.teamPrep.data,
    powerupSelections: collections.powerupSelections.data,
    roundSummaries: collections.roundSummaries.data,
    loading:
      collections.players.loading ||
      collections.pollVotes.loading ||
      collections.questionStates.loading ||
      collections.questionSubmissions.loading ||
      collections.questionResults.loading ||
      collections.powerupRequests.loading ||
      collections.teams.loading ||
      collections.teamPrep.loading ||
      collections.powerupSelections.loading ||
      collections.roundSummaries.loading,
  }

  return (
    <SlideErrorBoundary
      resetKey={sessionId}
      title="Live view crashed"
      onReset={onReturnToCodeEntry}
    >
      <LiveRevealFollower
        sessionId={sessionId}
        uid={uid}
        displayName={displayName}
        deckTitle={session.deckTitle}
        slides={slides}
        activeSlideIndex={session.activeSlideIndex}
        bundle={bundle}
      />
    </SlideErrorBoundary>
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

  // Pre-join step only needs players for the username-taken check.
  // The full 8-collection bundle mounts in JoinLiveSessionView after join,
  // so we subscribe to players-only here to avoid double listeners.
  const players = useJoinSessionPlayers(step === 2 && !sessionId ? resolvedSessionId : null)

  const uid = user?.uid ?? ""
  const accountReady = !!user

  const applyStorageBootstrap = useCallback(() => {
    try {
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
    } catch {
      // Blocked storage (private mode) — fall through to code entry.
      try {
        clearJoinViewerSessionStorage()
      } catch {
        // Best-effort.
      }
    }
  }, [])

  useEffect(() => {
    // Deferred to a microtask: this is mount-once external store
    // (localStorage) synchronization, not render-derived state.
    queueMicrotask(() => {
      try {
        applyStorageBootstrap()
      } finally {
        setStorageReady(true)
      }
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

      let res: Awaited<ReturnType<typeof resolveJoinCode>>
      try {
        res = await resolveJoinCode(db, trimmedCode)
      } catch {
        setError("Network error. Check your connection and try again.")
        return
      }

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
    try {
      clearJoinViewerSessionStorage()
    } catch {
      // Best-effort cleanup for blocked storage.
    }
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

    if (players.error) {
      setError(`Lost connection to session: ${players.error.message}`)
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
      try {
        saveJoinViewerSessionResume(resolvedSessionId, trimmedName)
      } catch {
        // Blocked storage — session still joins for this tab.
      }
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
      <SlideErrorBoundary
        resetKey={sessionId}
        title="Live session view crashed"
        onReset={handleReturnToCodeEntry}
      >
        <JoinLiveSessionView
          sessionId={sessionId}
          uid={uid}
          displayName={displayName}
          onReturnToCodeEntry={handleReturnToCodeEntry}
        />
      </SlideErrorBoundary>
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
              {step === 2 && players.error && !error ? (
                <p className="text-sm text-destructive" role="alert">
                  Lost connection to session: {players.error.message}
                </p>
              ) : null}
              {step === 2 && players.error ? (
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setError(null)
                    players.retry()
                  }}
                >
                  Retry connection
                </Button>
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
