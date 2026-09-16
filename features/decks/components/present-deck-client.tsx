"use client"

import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { useRouter } from "next/navigation"

import { getFirebaseDb } from "@/features/firestore/firebase-app"
import { useAuthUser } from "@/features/firestore/auth-provider"
import { useDeck } from "@/features/firestore/use-decks"
import {
  useLiveSession,
  useLiveSessionCollections,
} from "@/features/firestore/use-live-session"
import type { LiveBundle } from "@/features/firestore/live-bundle"
import {
  assignTeamLeader,
  autoAssignRemainingTeams,
  closePoll,
  endLiveSession,
  expireQuestion,
  kickPlayer,
  leaveBattleRoyaleAfterPodium,
  openTeamJoining,
  replaceImportedLiveSlideSource,
  resetBattleTargetSelection,
  setLobbyVisible,
  setSessionJoinCode,
  showBattleLog,
  showPodium,
  startGameStore,
  startGameplay,
  startLiveSession,
  startQuestion,
  startTeamFormation,
  stopQuestion,
  updateLiveSlideIndex,
} from "@/features/firestore/live-session-mutations"
import {
  changeJoinCode,
  deleteJoinCode,
  registerJoinCode,
} from "@/features/firestore/join-codes"
import { deckSlidesToViews } from "@/features/decks/deck-map"
import {
  parseMarkdownDocumentToSlides,
  presenterRevealSlidesFromSources,
  slidesToMarkdownDocument,
} from "@/features/decks/slide-markdown-document"
import { ensureImportedSlideUploaded } from "@/features/decks/local-imported-slide-store"
import { extractLocalImportedSlideIds } from "@/features/decks/parse-slide-import"
import { PresentRevealLoader } from "@/features/slides/present-reveal-loader"
import { PresenterViewShell } from "@/features/presenter-view/presenter-view-shell"
import type { DeckLiveControls } from "@/features/slides/deck-reveal-presenter"
import {
  createPresenterChannel,
  liveHandoffStorageKey,
  parseLiveHandoff,
  serializeLiveHandoff,
  type PresenterChannel,
} from "@/features/presenter-view/presenter-channel"
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  toast,
} from "@/design-system"

function RedirectToDecks() {
  const router = useRouter()
  useEffect(() => {
    router.replace("/presenter/decks")
  }, [router])
  return (
    <div className="flex min-h-svh items-center justify-center text-sm text-muted-foreground">
      Redirecting…
    </div>
  )
}

type Props = {
  deckId: string
  initialSlideIndex: number
  role?: "full" | "audience" | "presenter"
  channel?: string
}

export function PresentDeckClient({
  deckId,
  initialSlideIndex,
  role = "full",
  channel,
}: Props) {
  const { user, loading: authLoading } = useAuthUser()
  const db = getFirebaseDb()
  const deckState = useDeck(user?.uid, deckId)

  const [joinCode, setJoinCode] = useState<string | null>(null)
  const [liveSessionId, setLiveSessionId] = useState<string | null>(null)
  const [isStartingLive, setIsStartingLive] = useState(false)
  const [pendingImportConfirm, setPendingImportConfirm] = useState<{
    count: number
    ids: string[]
    slideIndex: number
  } | null>(null)
  const sessionState = useLiveSession(liveSessionId)
  const cols = useLiveSessionCollections(liveSessionId)

  const joinCodeRef = useRef<string | null>(null)
  const liveSessionIdRef = useRef<string | null>(null)
  const isStartingLiveRef = useRef(false)
  const channelRef = useRef<PresenterChannel | null>(null)
  const [channelSlideIndex, setChannelSlideIndex] = useState<number | null>(
    null,
  )
  const [presenterIndex, setPresenterIndex] = useState(initialSlideIndex)

  useEffect(() => {
    if (!channel || channel.trim() === "") return
    if (typeof window === "undefined") return
    const ch = createPresenterChannel(deckId, channel)
    channelRef.current = ch
    const unsubscribe = ch.subscribe((msg) => {
      if (
        msg.type === "slide" &&
        typeof msg.index === "number" &&
        role === "audience"
      ) {
        setChannelSlideIndex(msg.index)
      } else if (msg.type === "live-session" && role === "audience") {
        // Audience attach: adopt the presenter's session, never create one.
        // Setting state is enough — the existing `useLiveSession` /
        // `useLiveSessionCollections` hooks attach to Firestore from it.
        if (typeof msg.sessionId !== "string" || msg.sessionId.length === 0) {
          return
        }
        liveSessionIdRef.current = msg.sessionId
        joinCodeRef.current = msg.joinCode
        setLiveSessionId(msg.sessionId)
        setJoinCode(msg.joinCode)
      }
      // `close` is intentionally ignored: the Firestore session stays alive
      // when the presenter popup closes; only explicit End Live ends it, so
      // the audience must keep its attachment on close.
    })
    return () => {
      unsubscribe()
      ch.close()
      if (channelRef.current === ch) channelRef.current = null
    }
  }, [deckId, channel, role])

  const handleChannelSlideChange = useCallback(
    (index: number) => {
      if (!channel || channel.trim() === "") return
      if (role === "audience") return
      channelRef.current?.post({ type: "slide", index })
    },
    [channel, role],
  )

  const broadcastAndPersistLiveSession = useCallback(
    (sessionId: string, code: string | null) => {
      // Broadcast for audience attach (presenter always; full only when a
      // channel exists — otherwise channelRef is null and post no-ops).
      try {
        channelRef.current?.post({
          type: "live-session",
          sessionId,
          joinCode: code,
        })
      } catch {
        // best-effort broadcast
      }
      try {
        if (typeof window !== "undefined" && window.localStorage) {
          window.localStorage.setItem(
            liveHandoffStorageKey(deckId),
            serializeLiveHandoff(sessionId, code, channel),
          )
        }
      } catch {
        // localStorage unavailable (e.g. private mode) — session still live.
      }
    },
    [deckId, channel],
  )

  // Refresh recovery: restore (sessionId, joinCode) from localStorage so a
  // presenter-popup or audience refresh re-attaches without creating a new
  // session. Channel matching (inside parseLiveHandoff): when a channel param
  // is present the stored channel must equal it; with no channel param
  // (legacy full flow) any stored payload is accepted.
  useEffect(() => {
    if (typeof window === "undefined") return
    if (liveSessionIdRef.current || joinCodeRef.current) return
    let raw: string | null = null
    try {
      raw = window.localStorage.getItem(liveHandoffStorageKey(deckId))
    } catch {
      return
    }
    const parsed = parseLiveHandoff(raw, channel)
    if (!parsed) return
    liveSessionIdRef.current = parsed.sessionId
    joinCodeRef.current = parsed.joinCode
    // eslint-disable-next-line react-hooks/set-state-in-effect -- sync external localStorage handoff into state on mount
    setLiveSessionId(parsed.sessionId)
    setJoinCode(parsed.joinCode)
  }, [deckId, channel])

  const leaveAudienceView = useCallback(() => {
    // Audience never owns the session: clear local state only, no Firestore
    // writes (calling endLiveSession here would kill the live class).
    liveSessionIdRef.current = null
    joinCodeRef.current = null
    setLiveSessionId(null)
    setJoinCode(null)
    setChannelSlideIndex(null)
  }, [])

  useEffect(() => {
    joinCodeRef.current = joinCode
  }, [joinCode])

  useEffect(() => {
    liveSessionIdRef.current = liveSessionId
  }, [liveSessionId])

  const deck = deckState.data
  const views = useMemo(() => (deck ? deckSlidesToViews(deck) : []), [deck])
  const viewsLength = views.length

  const bundle: LiveBundle | null = useMemo(
    () =>
      liveSessionId && sessionState.data
        ? {
            session: sessionState.data,
            players: cols.players.data,
            pollVotes: cols.pollVotes.data,
            questionStates: cols.questionStates.data,
            questionSubmissions: cols.questionSubmissions.data,
            teams: cols.teams.data,
            teamPrep: cols.teamPrep.data,
            powerupSelections: cols.powerupSelections.data,
            roundSummaries: cols.roundSummaries.data,
            loading: false,
          }
        : null,
    [
      liveSessionId,
      sessionState.data,
      cols.players.data,
      cols.pollVotes.data,
      cols.questionStates.data,
      cols.questionSubmissions.data,
      cols.teams.data,
      cols.teamPrep.data,
      cols.powerupSelections.data,
      cols.roundSummaries.data,
    ]
  )

  const liveMarkdown = bundle?.session?.markdown

  const tearDownLiveSession = useCallback(async () => {
    const sessionId = liveSessionIdRef.current
    const code = joinCodeRef.current
    liveSessionIdRef.current = null
    joinCodeRef.current = null
    setLiveSessionId(null)
    if (!db || !sessionId) return
    try {
      await endLiveSession(db, sessionId)
    } catch {
      // best-effort teardown
    }
    if (code) {
      try {
        await deleteJoinCode(db, code)
      } catch {
        // best-effort teardown
      }
      try {
        await setSessionJoinCode(db, sessionId, null)
      } catch {
        // best-effort teardown
      }
    }
  }, [db])

  const handleGoLive = useCallback(
    async (currentSlideIndex: number) => {
      if (role === "audience") return
      if (!db || !user || !deck) return
      if (isStartingLiveRef.current || joinCodeRef.current) return

      const markdown = slidesToMarkdownDocument(views)
      const pendingImportedIds = extractLocalImportedSlideIds(markdown)
      if (pendingImportedIds.length > 0) {
        setPendingImportConfirm({
          count: pendingImportedIds.length,
          ids: pendingImportedIds,
          slideIndex: currentSlideIndex,
        })
        return
      }

      isStartingLiveRef.current = true
      setIsStartingLive(true)
      try {
        const created = await startLiveSession(
          db,
          user.uid,
          deck.title,
          markdown,
          views.length,
          currentSlideIndex
        )
        if (!created.ok) {
          toast.error("Could not start live session", {
            description: created.error,
          })
          return
        }

        const reg = await registerJoinCode(db, created.sessionId, user.uid)
        if (!reg.ok) {
          try {
            await endLiveSession(db, created.sessionId)
          } catch {
            // best-effort cleanup
          }
          toast.error("Could not create join code", {
            description: reg.error,
          })
          return
        }

        try {
          await setSessionJoinCode(db, created.sessionId, reg.code)
        } catch {
          // best-effort: the join-code doc is the source of truth for joining
        }
        joinCodeRef.current = reg.code
        liveSessionIdRef.current = created.sessionId
        setJoinCode(reg.code)
        setLiveSessionId(created.sessionId)
        broadcastAndPersistLiveSession(created.sessionId, reg.code)
        toast.success(`Live! Join code ${reg.code}`)
      } finally {
        isStartingLiveRef.current = false
        setIsStartingLive(false)
      }
    },
    [db, user, deck, views, role, broadcastAndPersistLiveSession]
  )

  const handleConfirmPendingImports = useCallback(async () => {
    const pending = pendingImportConfirm
    setPendingImportConfirm(null)
    if (!pending || !db || !user || !deck) return
    if (isStartingLiveRef.current || joinCodeRef.current) return
    for (const importId of pending.ids) {
      void ensureImportedSlideUploaded(importId)
    }
    const markdown = slidesToMarkdownDocument(views)
    isStartingLiveRef.current = true
    setIsStartingLive(true)
    try {
      const created = await startLiveSession(
        db,
        user.uid,
        deck.title,
        markdown,
        views.length,
        pending.slideIndex
      )
      if (!created.ok) {
        toast.error("Could not start live session", {
          description: created.error,
        })
        return
      }
      const reg = await registerJoinCode(db, created.sessionId, user.uid)
      if (!reg.ok) {
        try {
          await endLiveSession(db, created.sessionId)
        } catch {
          // best-effort cleanup
        }
        toast.error("Could not create join code", {
          description: reg.error,
        })
        return
      }
      try {
        await setSessionJoinCode(db, created.sessionId, reg.code)
      } catch {
        // best-effort
      }
      joinCodeRef.current = reg.code
      liveSessionIdRef.current = created.sessionId
      setJoinCode(reg.code)
      setLiveSessionId(created.sessionId)
      broadcastAndPersistLiveSession(created.sessionId, reg.code)
      toast.success(`Live! Join code ${reg.code}`)
    } finally {
      isStartingLiveRef.current = false
      setIsStartingLive(false)
    }
  }, [pendingImportConfirm, db, user, deck, views, broadcastAndPersistLiveSession])

  useEffect(() => {
    if (!db || !liveSessionId || !liveMarkdown) return

    const importIds = extractLocalImportedSlideIds(liveMarkdown)
    if (importIds.length === 0) return

    const syncLocalImports = () => {
      for (const importId of importIds) {
        void ensureImportedSlideUploaded(importId).then((result) => {
          if (!result.remoteUrl) return
          void replaceImportedLiveSlideSource(
            db,
            liveSessionId,
            liveMarkdown,
            `local://${importId}`,
            result.remoteUrl
          ).catch(() => {})
        })
      }
    }
    syncLocalImports()
    const timer = window.setInterval(syncLocalImports, 15000)
    return () => window.clearInterval(timer)
  }, [db, liveSessionId, liveMarkdown])

  const handleSlideIndexSync = useCallback(
    async (index: number) => {
      // Audience display is read-only: never write slide index to Firestore.
      if (role === "audience") return
      if (!db || !liveSessionId) return
      const parsed = liveMarkdown
        ? parseMarkdownDocumentToSlides(liveMarkdown)
        : []
      const slideCount = parsed.length > 0 ? parsed.length : viewsLength
      if (slideCount < 1) return
      try {
        await updateLiveSlideIndex(db, liveSessionId, index, slideCount)
      } catch {
        // best-effort sync
      }
    },
    [db, liveSessionId, liveMarkdown, viewsLength, role]
  )

  const handleChangeCode = useCallback(
    async (newCode: string) => {
      if (role === "audience")
        return { ok: false, error: "Audience view is read-only" }
      if (!db || !user || !liveSessionId)
        return { ok: false, error: "No active session" }
      if (!joinCodeRef.current) return { ok: false, error: "No existing code" }

      try {
        const result = await changeJoinCode(
          db,
          joinCodeRef.current,
          newCode,
          liveSessionId,
          user.uid
        )
        if (!result.ok) return { ok: false, error: result.error }
        await setSessionJoinCode(db, liveSessionId, result.code)
        joinCodeRef.current = result.code
        setJoinCode(result.code)
        broadcastAndPersistLiveSession(liveSessionId, result.code)
        return { ok: true }
      } catch {
        return { ok: false, error: "Network error" }
      }
    },
    [db, user, liveSessionId, broadcastAndPersistLiveSession, role]
  )

  const handleClosePoll = useCallback(
    async (pollKey: string) => {
      if (!db || !user || !liveSessionId) return
      const r = await closePoll(db, liveSessionId, user.uid, pollKey)
      if (!r.ok) toast.error("Could not close poll", { description: r.error })
    },
    [db, user, liveSessionId]
  )

  const handleStartQuestion = useCallback(
    async (
      questionKey: string,
      opts?: { durationSec?: number; correctOptionIndex?: number }
    ) => {
      if (!db || !user || !liveSessionId) return
      const result = await startQuestion(
        db,
        liveSessionId,
        user.uid,
        questionKey,
        opts
      )
      if (!result.ok) {
        toast.error("Could not start question", { description: result.error })
      }
    },
    [db, user, liveSessionId]
  )

  const handleStopQuestion = useCallback(
    async (questionKey: string, correctOptionIndex?: number) => {
      if (!db || !user || !liveSessionId) return
      const result = await stopQuestion(
        db,
        liveSessionId,
        user.uid,
        questionKey,
        correctOptionIndex
      )
      if (!result.ok) {
        toast.error("Could not stop question", { description: result.error })
      }
    },
    [db, user, liveSessionId]
  )

  const handleExpireQuestion = useCallback(
    async (questionKey: string, correctOptionIndex?: number) => {
      if (!db || !user || !liveSessionId) return
      const result = await expireQuestion(
        db,
        liveSessionId,
        questionKey,
        Date.now(),
        correctOptionIndex
      )
      if (!result.ok) {
        // Auto-expiry is best-effort: not-expired races with manual stop.
        // Only surface unexpected failures.
        if (!result.error.includes("not-expired")) {
          toast.error("Could not expire question", {
            description: result.error,
          })
        }
      }
    },
    [db, user, liveSessionId]
  )

  const handleSetLobbyVisible = useCallback(
    async (visible: boolean) => {
      if (!db || !user || !liveSessionId) return
      try {
        await setLobbyVisible(db, liveSessionId, user.uid, visible)
      } catch {
        // best-effort
      }
    },
    [db, user, liveSessionId]
  )

  const handleKickPlayer = useCallback(
    async (accountId: string) => {
      if (!db || !user || !liveSessionId) return
      try {
        await kickPlayer(db, liveSessionId, user.uid, accountId)
      } catch {
        // best-effort
      }
    },
    [db, user, liveSessionId]
  )

  const handleStartTeamFormation = useCallback(
    async (numTeams: number) => {
      if (!db || !user || !liveSessionId) return
      try {
        await startTeamFormation(db, liveSessionId, user.uid, numTeams)
      } catch {
        // best-effort
      }
    },
    [db, user, liveSessionId]
  )

  const handleAssignTeamLeader = useCallback(
    async (teamId: string, accountId: string | undefined) => {
      if (!db || !user || !liveSessionId) return
      try {
        await assignTeamLeader(db, liveSessionId, user.uid, teamId, accountId)
      } catch {
        // best-effort
      }
    },
    [db, user, liveSessionId]
  )

  const handleOpenTeamJoining = useCallback(async () => {
    if (!db || !user || !liveSessionId) return
    try {
      await openTeamJoining(db, liveSessionId, user.uid)
    } catch {
      // best-effort
    }
  }, [db, user, liveSessionId])

  const handleAutoAssignTeams = useCallback(async () => {
    if (!db || !user || !liveSessionId) return
    try {
      await autoAssignRemainingTeams(db, liveSessionId, user.uid)
    } catch {
      // best-effort
    }
  }, [db, user, liveSessionId])

  const handleStartGameStore = useCallback(async () => {
    if (!db || !user || !liveSessionId) return
    try {
      await startGameStore(db, liveSessionId, user.uid)
    } catch {
      // best-effort
    }
  }, [db, user, liveSessionId])

  const handleStartGameplay = useCallback(async () => {
    if (!db || !user || !liveSessionId) return
    try {
      await startGameplay(db, liveSessionId, user.uid)
    } catch {
      // best-effort
    }
  }, [db, user, liveSessionId])

  const handleResetBattleRound = useCallback(async () => {
    if (!db || !user || !liveSessionId) return
    try {
      await resetBattleTargetSelection(db, liveSessionId, user.uid)
    } catch {
      // best-effort
    }
  }, [db, user, liveSessionId])

  const handleShowBattleLog = useCallback(async () => {
    if (!db || !user || !liveSessionId) return
    const result = await showBattleLog(db, liveSessionId, user.uid)
    if (!result.ok) {
      toast.error("Could not show battle log", { description: result.error })
    }
  }, [db, user, liveSessionId])

  const handleShowPodium = useCallback(async () => {
    if (!db || !user || !liveSessionId) return
    const result = await showPodium(db, liveSessionId, user.uid)
    if (!result.ok) {
      toast.error("Could not show podium", { description: result.error })
    }
  }, [db, user, liveSessionId])

  const handleLeaveBattleRoyaleAfterPodium = useCallback(async () => {
    if (!db || !user || !liveSessionId) return
    const result = await leaveBattleRoyaleAfterPodium(
      db,
      liveSessionId,
      user.uid
    )
    if (!result.ok) {
      toast.error("Could not leave battle royale", {
        description: result.error,
      })
    }
  }, [db, user, liveSessionId])

  const handleEndLive = useCallback(async () => {
    // Audience never owns the session: clear local state only.
    if (role === "audience") {
      leaveAudienceView()
      return
    }
    // Explicit End Live is the ONLY path that ends the Firestore session.
    try {
      channelRef.current?.post({ type: "close" })
    } catch {
      // best-effort: audience ignores close and stays attached anyway.
    }
    try {
      if (typeof window !== "undefined" && window.localStorage) {
        window.localStorage.removeItem(liveHandoffStorageKey(deckId))
      }
    } catch {
      // best-effort cleanup
    }
    await tearDownLiveSession()
    setJoinCode(null)
  }, [tearDownLiveSession, deckId, role, leaveAudienceView])

  useEffect(() => {
    const onPageHide = (e: PageTransitionEvent) => {
      if (e.persisted) return
      if (role === "audience") {
        // Audience never owns the session: clear local state only, no
        // Firestore writes. Channel teardown is handled by the channel
        // effect cleanup.
        leaveAudienceView()
        return
      }
      // Presenter/full popup closed: notify audience but do NOT auto-end the
      // Firestore session — an accidental popup close must not kill a live
      // class. Only explicit End Live ends the session.
      try {
        channelRef.current?.post({ type: "close" })
      } catch {
        // best-effort
      }
    }
    window.addEventListener("pagehide", onPageHide)
    return () => window.removeEventListener("pagehide", onPageHide)
  }, [role, leaveAudienceView])

  // Unmount: never auto-end the Firestore session (explicit End Live only).
  // Audience clears local refs (state is gone with the unmount anyway; no db
  // writes). Presenter/full do nothing — refresh recovery re-attaches from
  // localStorage. Channel unsubscribe/close is handled by the channel effect.
  useEffect(() => {
    return () => {
      if (role === "audience") {
        liveSessionIdRef.current = null
        joinCodeRef.current = null
      }
    }
  }, [role])

  if (authLoading || deckState.loading) {
    return (
      <div className="flex min-h-svh items-center justify-center text-sm text-muted-foreground">
        Loading…
      </div>
    )
  }

  if (!deck) {
    return <RedirectToDecks />
  }

  const slidesForPresentation = presenterRevealSlidesFromSources({
    liveMarkdown:
      joinCode !== null && bundle?.session
        ? bundle.session.markdown
        : undefined,
    deckViews: views,
  })

  const liveSessionResolved = joinCode !== null && bundle ? bundle : null

  // Shared by the presenter console and the full/audience reveal below —
  // a single copy so copy changes can't drift between branches.
  const pendingImportDialog = (
    <Dialog
      open={pendingImportConfirm !== null}
      onOpenChange={(open) => {
        if (!open) setPendingImportConfirm(null)
      }}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Start live anyway?</DialogTitle>
          <DialogDescription>
            This deck still has {pendingImportConfirm?.count ?? 0} imported
            slide(s) that only exist locally on this device. Presenter view
            can continue, but audience devices may see a waiting state until
            upload finishes.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            onClick={() => setPendingImportConfirm(null)}
          >
            Cancel
          </Button>
          <Button
            type="button"
            disabled={isStartingLive}
            onClick={handleConfirmPendingImports}
          >
            {isStartingLive ? "Starting…" : "Start live"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )

  // Phase 4: presenter popup is a static console (no second Reveal.js
  // instance). It owns navigation: local state + BroadcastChannel slide
  // messages + Firestore slide-index sync. Audience attaches via channel.
  // Note: handleGoLive takes the caller's current index, so Phase 5 wires
  // the popup's Go Live with clampedPresenterIndex (not channelSlideIndex,
  // which only the audience sets).
  if (role === "presenter") {
    const maxIndex = Math.max(0, slidesForPresentation.length - 1)
    const clampedPresenterIndex = Math.min(
      Math.max(0, presenterIndex),
      maxIndex,
    )
    const goToPresenterSlide = (i: number) => {
      const clamped = Math.min(Math.max(0, i), maxIndex)
      setPresenterIndex(clamped)
      handleChannelSlideChange(clamped)
      // No-ops until a live session exists (guarded inside); the channel
      // broadcast above keeps the audience window in sync pre-live.
      void handleSlideIndexSync(clamped)
    }
    const goToPresenterPrev = () =>
      goToPresenterSlide(clampedPresenterIndex - 1)
    const goToPresenterNext = () =>
      goToPresenterSlide(clampedPresenterIndex + 1)
    return (
      <>
        <PresenterViewShell
          deckTitle={deck.title}
          slides={slidesForPresentation}
          activeIndex={clampedPresenterIndex}
          onGoToSlide={goToPresenterSlide}
          onPrev={goToPresenterPrev}
          onNext={goToPresenterNext}
        />
        {pendingImportDialog}
      </>
    )
  }

  return (
    <>
      <PresentRevealLoader
        deckTitle={deck.title}
        slides={slidesForPresentation}
        backHref={`/presenter/decks/${deckId}`}
        initialSlideIndex={initialSlideIndex}
        role={role}
        externalSlideIndex={channelSlideIndex}
        onSlideChange={handleChannelSlideChange}
        live={{
          isActive: joinCode !== null,
          joinCode,
          isStartingLive,
          onGoLive: handleGoLive,
          onEndLive: handleEndLive,
          onSlideIndexSync: handleSlideIndexSync,
          onChangeCode: handleChangeCode,
          // deck-reveal-presenter is being ported in parallel to accept
          // LiveBundle; this cast keeps tsc green until that lands.
          liveSession:
            liveSessionResolved as unknown as DeckLiveControls["liveSession"],
          onClosePoll: handleClosePoll,
          onStartQuestion: handleStartQuestion,
          onStopQuestion: handleStopQuestion,
          onExpireQuestion: handleExpireQuestion,
          onSetLobbyVisible: handleSetLobbyVisible,
          onKickPlayer: handleKickPlayer,
          onStartTeamFormation: handleStartTeamFormation,
          onAssignTeamLeader: handleAssignTeamLeader,
          onOpenTeamJoining: handleOpenTeamJoining,
          onAutoAssignTeams: handleAutoAssignTeams,
          onStartGameStore: handleStartGameStore,
          onStartGameplay: handleStartGameplay,
          onResetBattleRound: handleResetBattleRound,
          onShowBattleLog: handleShowBattleLog,
          onShowPodium: handleShowPodium,
          onLeaveBattleRoyaleAfterPodium: handleLeaveBattleRoyaleAfterPodium,
        }}
      />
      {pendingImportDialog}
    </>
  )
}
