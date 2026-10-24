"use client"

import { useCallback, useEffect, useMemo, useState } from "react"
import Link from "next/link"
import { ArrowLeft, ArrowRight } from "@react-zero-ui/icon-sprite"
import { useQuery } from "convex-helpers/react/cache/hooks"

import { Button, buttonVariants, GlassLoader } from "@/design-system"
import {
  GlassField,
  PrimaryButton,
} from "@/features/auth/components/glass-auth-ui"

import {
  deckSlidesToRevealModels,
  parseMarkdownDocumentToSlides,
} from "@/features/decks/slide-markdown-document"
import { api } from "@/convex/_generated/api"
import type { Id } from "@/convex/_generated/dataModel"
import { FullNameGate } from "@/features/live/full-name-gate"
import { GlassPanel, JoinShell } from "@/features/live/join-shell"
import { PinInput } from "@/features/live/pin-input"
import { SignOutDoor } from "@/features/live/sign-out-door"
import { unlockAudio } from "@/features/feedback/sound"
import { useAuthUser } from "@/features/live/auth-provider"
import { getConvexDb } from "@/features/live/convex-provider"
import { resolveJoinCode } from "@/features/live/live-session-mutations"
import { clearJoinViewerSessionStorage } from "@/features/live/join-session-storage"
import type { LiveBundle } from "@/features/live/live-bundle"
import {
  useLiveSession,
  useLiveSessionCollections,
  useMyActiveJoinSession,
} from "@/features/live/use-live-session"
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
  // Parse once per deck, not on every vote/join/slide update.
  const markdown = sessionState.data?.markdown
  const slides = useMemo(
    () =>
      typeof markdown === "string"
        ? deckSlidesToRevealModels(parseMarkdownDocumentToSlides(markdown))
        : [],
    [markdown]
  )
  // Students may page back through slides the host has shown, never ahead.
  // `pinnedIndex` is where they stopped; null follows the host's slide.
  const activeSlideIndex = sessionState.data?.activeSlideIndex ?? 0
  const [pinnedIndex, setPinnedIndex] = useState<number | null>(null)
  // Host moved back to (or behind) the pinned slide: follow again, so a
  // later advance doesn't snap the student back to the stale pin.
  if (pinnedIndex != null && pinnedIndex >= activeSlideIndex) {
    setPinnedIndex(null)
  }
  const viewSlideIndex = pinnedIndex ?? activeSlideIndex
  const navigateSlide = useCallback(
    (index: number) => {
      setPinnedIndex(index < activeSlideIndex ? Math.max(0, index) : null)
    },
    [activeSlideIndex]
  )
  // Students only tally the poll on the slide they are viewing, so subscribe
  // to that poll's votes alone instead of every vote in the session.
  const activePollKey = slides[viewSlideIndex]?.poll?.pollKey ?? null
  const collections = useLiveSessionCollections(sessionId, {
    activePollKey,
    skipPollVotes: activePollKey == null,
    mineOnly: true,
  })

  if (sessionState.loading) {
    return (
      <GlassLoader label="Connecting to session…" />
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
        <GlassLoader label="Connecting to session…" />
      )
    }
    // No follower mounts (so no player row is created) until the name is saved.
    if (savedFullName === null) {
      return <FullNameGate onBack={onReturnToCodeEntry} />
    }
  }

  if (typeof session.markdown !== "string") {
    return (
      <GlassLoader label="Loading deck…" />
    )
  }

  if (slides.length < 1) {
    return (
      <div className="flex min-h-svh flex-col items-center justify-center gap-4 p-6 text-center">
        <p className="text-sm text-muted-foreground">
          This session has no slides.
        </p>
        <Link href="/student" className={buttonVariants({ variant: "outline" })}>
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
      <LiveRevealFollower
        sessionId={sessionId}
        uid={uid}
        displayName={displayName}
        deckTitle={session.deckTitle}
        slides={slides}
        liveSlideIndex={session.activeSlideIndex}
        viewSlideIndex={viewSlideIndex}
        onNavigate={navigateSlide}
        bundle={bundle}
      />
    </SlideErrorBoundary>
  )
}

export default function JoinPage() {
  const { user } = useAuthUser()

  // Dojo is rolling out behind DOJO_ENABLED; admins always see it.
  const dojoEnabled = useQuery(api.dojo.access.whoAmI, {})?.dojoEnabled === true
  const [step, setStep] = useState<1 | 2>(1)
  const [code, setCode] = useState("")
  const [resolvedSessionId, setResolvedSessionId] = useState<string | null>(
    null
  )
  const [displayName, setDisplayName] = useState("")
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  // Bumped on each rejected code so the digit boxes shake every time.
  const [codeErrorKey, setCodeErrorKey] = useState(0)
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

  // No join click on a resumed session, so unlock sounds on the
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

  const uid = user?.uid ?? ""
  const accountReady = !!user

  const clerkSuggestedName = (user?.displayName?.trim() || "").slice(0, 20)

  function handleSessionCodeSubmit(e: React.FormEvent) {
    e.preventDefault()
    void submitCode(code)
  }

  async function submitCode(value: string) {
    if (busy) return
    setError(null)
    const trimmedCode = value.trim()
    const fail = (message: string) => {
      setError(message)
      setCodeErrorKey((k) => k + 1)
    }

    if (!trimmedCode) {
      fail("Enter a session code.")
      return
    }

    setBusy(true)
    try {
      const db = getConvexDb()
      if (!db) {
        fail("Not connected. Try again in a moment.")
        return
      }

      let res: Awaited<ReturnType<typeof resolveJoinCode>>
      try {
        res = await resolveJoinCode(db, trimmedCode)
      } catch {
        fail("Network error. Check your connection and try again.")
        return
      }

      if (!res.ok) {
        fail("Could not find a session for that code.")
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

    // Inside the join click: lets the "you were picked" sound play later.
    unlockAudio()
    setBusy(true)
    try {
      // One read at join time instead of following the whole class list.
      const db = getConvexDb()
      if (db) {
        let isTaken: boolean
        try {
          isTaken = await db.query(api.players.nameTaken, {
            sessionId: resolvedSessionId as Id<"liveSessions">,
            name: trimmedName,
          })
        } catch (err) {
          setError(
            `Lost connection to session: ${err instanceof Error ? err.message : "try again."}`
          )
          return
        }
        if (isTaken) {
          setError("That username is already taken in this session.")
          return
        }
      }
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
      <GlassLoader />
    )
  }

  if (step === 2) {
    return (
      <JoinShell className="max-w-md">
        <GlassPanel className="flex flex-col gap-6 p-6 sm:p-8">
          <header className="flex flex-col gap-1.5">
            <h1 className="font-display text-[2rem] leading-tight font-medium tracking-[-0.02em]">
              What should we call you?
            </h1>
            <p className="text-sm leading-snug text-[#1c2740]/65">
              Your classmates see this name on the leaderboard.
            </p>
          </header>
          <form className="flex flex-col gap-4" onSubmit={handleJoin}>
            <GlassField
              label="Username"
              placeholder={clerkSuggestedName || "e.g. Alex"}
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              maxLength={20}
              autoComplete="name"
              autoFocus
              disabled={busy}
              error={error}
              className="h-12 text-base font-semibold"
            />
            <div className="flex flex-col-reverse gap-2.5 sm:flex-row">
              <button
                type="button"
                onClick={handleBackFromUsername}
                disabled={busy}
                className="inline-flex h-11 items-center justify-center gap-1.5 rounded-xl px-4 text-[0.9375rem] font-semibold text-[#1c2740]/75 transition-colors outline-none hover:bg-white/50 hover:text-[#1c2740] focus-visible:ring-4 focus-visible:ring-[#1c2740]/15 disabled:opacity-50"
              >
                <ArrowLeft className="size-4" aria-hidden />
                Back
              </button>
              <PrimaryButton
                pending={busy}
                disabled={!accountReady}
                className="sm:flex-1"
              >
                {accountReady ? "Join" : "Connecting…"}
              </PrimaryButton>
            </div>
          </form>
        </GlassPanel>
      </JoinShell>
    )
  }

  return (
    <JoinShell className="max-w-3xl">
      <SignOutDoor />
      <div className="grid gap-4 md:grid-cols-[1.3fr_1fr]">
        <GlassPanel className="flex flex-col justify-center gap-5 p-6 sm:p-7">
          <header className="flex flex-col gap-1.5">
            <h1 className="font-display text-[2rem] leading-[1.05] font-medium tracking-[-0.02em] sm:text-[2.25rem]">
              Join a live session
            </h1>
            <p className="text-[0.9375rem] leading-snug text-[#1c2740]/65">
              Enter the code on your teacher&apos;s screen.
            </p>
          </header>
          <form
            className="flex flex-col gap-4"
            onSubmit={handleSessionCodeSubmit}
          >
            <PinInput
              id="join-session-code"
              value={code}
              onChange={(next) => {
                setCode(next)
                if (error) setError(null)
              }}
              disabled={busy}
              busy={busy}
              invalid={!!error}
              errorKey={codeErrorKey}
              autoFocus
              aria-describedby={error ? "join-code-error" : undefined}
            />
            {error ? (
              <p
                id="join-code-error"
                role="alert"
                aria-live="polite"
                className="sr-only"
              >
                {error}
              </p>
            ) : null}
            <PrimaryButton pending={busy} className="h-11">
              Continue
            </PrimaryButton>
          </form>
        </GlassPanel>

        <div className="grid grid-rows-2 gap-4">
          <GlassPanel index={1} className="group flex p-0">
            <Link
              href="/takeaway"
              aria-label="Open PlayDeck TakeAway"
              className="group relative flex flex-1 flex-col justify-center gap-1.5 rounded-3xl p-5 outline-none transition-[background-color,transform] duration-200 hover:bg-white/25 focus-visible:ring-4 focus-visible:ring-white/60 active:scale-[0.99]"
            >
              <h2 className="font-display text-[1.5rem] leading-none font-medium tracking-[-0.02em]">
                TakeAway
              </h2>
              <p className="text-sm leading-snug text-[#1c2740]/65">
                Practise with lessons from your classes.
              </p>
              <ArrowRight
                className="absolute top-1/2 right-5 size-5 -translate-y-1/2 text-[#1c2740]/45 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
                aria-hidden
              />
            </Link>
          </GlassPanel>

          {dojoEnabled ? (
            <GlassPanel index={2} className="group flex p-0">
              <Link
                href="/dojo"
                aria-label="Open PlayDeck Dojo"
                className="group relative flex flex-1 flex-col justify-center gap-1.5 rounded-3xl p-5 outline-none transition-[background-color,transform] duration-200 hover:bg-white/25 focus-visible:ring-4 focus-visible:ring-white/60 active:scale-[0.99]"
              >
                <div className="flex items-center gap-2.5">
                  <h2 className="font-display text-[1.5rem] leading-none font-medium tracking-[-0.02em]">
                    Dojo
                  </h2>
                  <span className="rounded-full border border-white/70 bg-white/50 px-2.5 py-0.5 text-[0.75rem] font-semibold text-[#1c2740]/60">
                    Alpha
                  </span>
                </div>
                <p className="text-sm leading-snug text-[#1c2740]/65">
                  Practise on your own, at your own pace.
                </p>
                <ArrowRight
                  className="absolute top-1/2 right-5 size-5 -translate-y-1/2 text-[#1c2740]/45 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
                  aria-hidden
                />
              </Link>
            </GlassPanel>
          ) : (
            <GlassPanel
              index={2}
              className="flex flex-col justify-center gap-1.5 bg-white/40 p-5"
            >
              <div className="flex items-center justify-between gap-2.5">
                <h2 className="font-display text-[1.5rem] leading-none font-medium tracking-[-0.02em] text-[#1c2740]/85">
                  Dojo
                </h2>
                <span className="rounded-full border border-white/70 bg-white/50 px-2.5 py-0.5 text-[0.75rem] font-semibold text-[#1c2740]/60">
                  Coming soon
                </span>
              </div>
              <p className="text-sm leading-snug text-[#1c2740]/60">
                Practise on your own, at your own pace.
              </p>
            </GlassPanel>
          )}
        </div>
      </div>
    </JoinShell>
  )
}
