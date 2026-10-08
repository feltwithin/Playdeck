"use client"

import { useCallback, useEffect, useMemo, useState } from "react"
import Link from "next/link"
import { Loader2 } from "lucide-react"
import { useQuery } from "convex/react"

import {
  Button,
  buttonVariants,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Input,
  cn,
} from "@/design-system"

import {
  deckSlidesToRevealModels,
  parseMarkdownDocumentToSlides,
} from "@/features/decks/slide-markdown-document"
import { api } from "@/convex/_generated/api"
import { FullNameGate } from "@/features/live/full-name-gate"
import { unlockAudio } from "@/features/game/game-sound"
import { useAuthUser } from "@/features/live/auth-provider"
import { getConvexDb } from "@/features/live/convex-provider"
import { resolveJoinCode } from "@/features/live/live-session-mutations"
import { clearJoinViewerSessionStorage } from "@/features/live/join-session-storage"
import type { LiveBundle } from "@/features/live/live-bundle"
import {
  useJoinSessionPlayers,
  useLiveSession,
  useLiveSessionCollections,
  useMyActiveJoinSession,
} from "@/features/live/use-live-session"
import { GamePlayer } from "@/features/game/components/game-player"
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
  // undefined while loading, null when the student hasn't saved a full name.
  const savedFullName = useQuery(api.studentNames.getMine)
  // Parse once per deck, not on every vote/join/slide update. Stable slide
  // models also keep GamePlayer's question list memo from recomputing.
  const markdown = sessionState.data?.markdown
  const slides = useMemo(
    () =>
      typeof markdown === "string"
        ? deckSlidesToRevealModels(parseMarkdownDocumentToSlides(markdown))
        : [],
    [markdown]
  )
  // Students only tally the poll on the host's current slide, so subscribe
  // to that poll's votes alone instead of every vote in the session.
  const activeSlideIndex = sessionState.data?.activeSlideIndex ?? 0
  const activePollKey =
    sessionState.data?.mode === "game"
      ? null
      : (slides[activeSlideIndex]?.poll?.pollKey ?? null)
  const collections = useLiveSessionCollections(sessionId, {
    activePollKey,
    skipPollVotes: activePollKey == null,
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
          This session could not be found. It may have ended or the code may be
          wrong.
        </p>
        <Button type="button" variant="outline" onClick={onReturnToCodeEntry}>
          Try another code
        </Button>
      </div>
    )
  }

  // Students already in the room when the toggle flips on aren't interrupted.
  const alreadyJoined = collections.players.data.some((p) => p.uid === uid)
  if (session.requireFullNames && session.status === "live" && !alreadyJoined) {
    if (savedFullName === undefined || collections.players.loading) {
      return (
        <div
          role="status"
          className="flex min-h-svh items-center justify-center text-sm text-muted-foreground"
        >
          Connecting to session…
        </div>
      )
    }
    // No follower mounts (so no player row is created) until the name is saved.
    if (savedFullName === null) {
      return <FullNameGate onBack={onReturnToCodeEntry} />
    }
  }

  if (typeof session.markdown !== "string") {
    return (
      <div className="flex min-h-svh items-center justify-center text-sm text-muted-foreground">
        Loading deck…
      </div>
    )
  }

  if (slides.length < 1) {
    return (
      <div className="flex min-h-svh flex-col items-center justify-center gap-4 p-6 text-center">
        <p className="text-sm text-muted-foreground">
          This session has no slides.
        </p>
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
    null

  const retryCollections = () => {
    collections.players.retry()
    collections.pollVotes.retry()
    collections.questionStates.retry()
    collections.questionSubmissions.retry()
    collections.questionResults.retry()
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
    loading:
      collections.players.loading ||
      collections.pollVotes.loading ||
      collections.questionStates.loading ||
      collections.questionSubmissions.loading ||
      collections.questionResults.loading,
  }

  return (
    <SlideErrorBoundary
      resetKey={sessionId}
      title="Live view crashed"
      onReset={onReturnToCodeEntry}
    >
      {session.mode === "game" ? (
        <GamePlayer
          sessionId={sessionId}
          uid={uid}
          displayName={displayName}
          slides={slides}
          bundle={bundle}
        />
      ) : (
        <LiveRevealFollower
          sessionId={sessionId}
          uid={uid}
          displayName={displayName}
          deckTitle={session.deckTitle}
          slides={slides}
          activeSlideIndex={session.activeSlideIndex}
          bundle={bundle}
        />
      )}
    </SlideErrorBoundary>
  )
}

export default function JoinPage() {
  const { user } = useAuthUser()

  const [step, setStep] = useState<1 | 2>(1)
  const [code, setCode] = useState("")
  const [resolvedSessionId, setResolvedSessionId] = useState<string | null>(
    null
  )
  const [displayName, setDisplayName] = useState("")
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [sessionId, setSessionId] = useState<string | null>(null)
  // A session the student backed out of; don't pull them straight back in.
  const [declinedResumeId, setDeclinedResumeId] = useState<string | null>(null)

  // After a reload, put the student back into the live session they are
  // still a player in. Their votes, answers and points live on the server
  // under their identity, so rejoining picks all of it back up.
  const activeSession = useMyActiveJoinSession(!sessionId)
  const [resumed, setResumed] = useState(false)
  if (
    !sessionId &&
    step === 1 &&
    activeSession &&
    activeSession.sessionId !== declinedResumeId
  ) {
    // Pinned in state so a kick or the session ending shows its own screen
    // instead of dropping back to code entry.
    setSessionId(activeSession.sessionId)
    setDisplayName(activeSession.name)
    setResumed(true)
  }

  // No join click on a resumed session, so unlock game sounds on the
  // student's first tap instead.
  useEffect(() => {
    if (!resumed) return
    const unlock = () => unlockAudio()
    window.addEventListener("pointerdown", unlock, { once: true })
    window.addEventListener("keydown", unlock, { once: true })
    return () => {
      window.removeEventListener("pointerdown", unlock)
      window.removeEventListener("keydown", unlock)
    }
  }, [resumed])

  // Pre-join step only needs players for the username-taken check.
  // The full bundle mounts in JoinLiveSessionView after join,
  // so we subscribe to players-only here to avoid double listeners.
  const players = useJoinSessionPlayers(
    step === 2 && !sessionId ? resolvedSessionId : null
  )

  const uid = user?.uid ?? ""
  const accountReady = !!user

  const clerkSuggestedName = (user?.displayName?.trim() || "").slice(0, 20)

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
      const db = getConvexDb()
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
    setDeclinedResumeId(sessionId)
    setResumed(false)
    setSessionId(null)
    setResolvedSessionId(null)
    setStep(1)
    setCode("")
    setDisplayName("")
    setError(null)
  }, [sessionId])

  async function handleJoin(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    // Default to the verified Clerk profile name so signed-in students
    // don't have to retype it (still editable via the input).
    const trimmedName = displayName.trim() || clerkSuggestedName

    if (!trimmedName) {
      setError("Enter your name.")
      return
    }

    if (trimmedName.length > 20) {
      setError("Username cannot exceed 20 characters.")
      return
    }

    if (!/^[a-zA-Z0-9_\-\s]+$/.test(trimmedName)) {
      setError(
        "Username can only contain letters, numbers, spaces, underscores, and dashes."
      )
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
        p.name.trim().toLowerCase() === trimmedName.toLowerCase()
    )

    if (isTaken) {
      setError("That username is already taken in this session.")
      return
    }

    // Inside the join click: lets the "you were picked" sound play later.
    unlockAudio()
    setBusy(true)
    try {
      setDisplayName(trimmedName)
      setSessionId(resolvedSessionId)
    } finally {
      setBusy(false)
    }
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

  // Still checking for a session to rejoin: hold the code entry back so it
  // doesn't flash before the live view.
  if (step === 1 && activeSession === undefined) {
    return (
      <div
        className="flex min-h-svh items-center justify-center bg-background"
        role="status"
      >
        <Loader2
          className="size-8 animate-spin text-muted-foreground"
          aria-label="Loading"
        />
      </div>
    )
  }

  if (step === 2) {
    return (
      <div className="flex min-h-svh flex-col items-center justify-center p-6">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>Join a session</CardTitle>
            <CardDescription>
              Enter how you want to appear to others.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form className="flex flex-col gap-3" onSubmit={handleJoin}>
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="join-display-name"
                  className="text-sm font-medium"
                >
                  Username
                </label>
                <Input
                  id="join-display-name"
                  placeholder="e.g. Alex"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  maxLength={20}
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
              {players.error && !error ? (
                <p className="text-sm text-destructive" role="alert">
                  Lost connection to session: {players.error.message}
                </p>
              ) : null}
              {players.error ? (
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
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-10 px-6 py-16">
      <div className="flex w-full max-w-xl flex-col gap-px overflow-hidden rounded-sm border border-border bg-border sm:flex-row sm:gap-0">
        <Card className="w-full rounded-none border-0 sm:w-1/2">
          <CardHeader className="gap-1.5">
            <CardTitle className="font-sans text-[0.9375rem] font-semibold">
              Enter a code
            </CardTitle>
            <CardDescription className="text-[0.8125rem] leading-snug">
              Join a live session with the code from your teacher.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form
              className="flex flex-col gap-3"
              onSubmit={handleSessionCodeSubmit}
            >
              <div className="flex flex-col gap-1.5">
                <label htmlFor="join-session-code" className="sr-only">
                  Session code
                </label>
                <Input
                  id="join-session-code"
                  placeholder="000000"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  inputMode="numeric"
                  maxLength={6}
                  autoComplete="one-time-code"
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
                <Button
                  type="submit"
                  size="lg"
                  className="flex-1"
                  disabled={busy}
                >
                  {busy ? "Checking…" : "Continue"}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        <div className="hidden w-px shrink-0 bg-border sm:block" aria-hidden />

        <Card className="w-full rounded-none border-0 sm:w-1/2">
          <CardHeader className="gap-1.5">
            <CardTitle className="font-sans text-[0.9375rem] font-semibold">
              PlayDeck TakeAway
            </CardTitle>
            <CardDescription className="text-[0.8125rem] leading-snug">
              Access your classes and TakeAway lessons.
            </CardDescription>
          </CardHeader>
          <CardContent className="mt-auto">
            <Link
              href="/join/takeaway"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "w-full border-border bg-background"
              )}
            >
              Open TakeAway
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
