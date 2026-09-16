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
import type { DeckLiveControls } from "@/features/slides/deck-reveal-presenter"
import {
  createPresenterChannel,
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
      }
      // live-session/close handled in Task 2.3 — ignore for now.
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
        toast.success(`Live! Join code ${reg.code}`)
      } finally {
        isStartingLiveRef.current = false
        setIsStartingLive(false)
      }
    },
    [db, user, deck, views, role]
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
      toast.success(`Live! Join code ${reg.code}`)
    } finally {
      isStartingLiveRef.current = false
      setIsStartingLive(false)
    }
  }, [pendingImportConfirm, db, user, deck, views])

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
    [db, liveSessionId, liveMarkdown, viewsLength]
  )

  const handleChangeCode = useCallback(
    async (newCode: string) => {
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
        return { ok: true }
      } catch {
        return { ok: false, error: "Network error" }
      }
    },
    [db, user, liveSessionId]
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
    await tearDownLiveSession()
    setJoinCode(null)
  }, [tearDownLiveSession])

  useEffect(() => {
    const onPageHide = (e: PageTransitionEvent) => {
      if (e.persisted) return
      void tearDownLiveSession()
    }
    window.addEventListener("pagehide", onPageHide)
    return () => window.removeEventListener("pagehide", onPageHide)
  }, [tearDownLiveSession])

  const mountedRef = useRef(true)
  useEffect(() => {
    mountedRef.current = true
    return () => {
      mountedRef.current = false
      setTimeout(() => {
        if (!mountedRef.current) {
          void tearDownLiveSession()
        }
      }, 0)
    }
  }, [tearDownLiveSession])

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
    </>
  )
}
