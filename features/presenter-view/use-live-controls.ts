"use client"

import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import type { Firestore } from "firebase/firestore"
import type { User } from "firebase/auth"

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
import {
  parseMarkdownDocumentToSlides,
  slidesToMarkdownDocument,
} from "@/features/decks/slide-markdown-document"
import { ensureImportedSlideUploaded } from "@/features/decks/local-imported-slide-store"
import { extractLocalImportedSlideIds } from "@/features/decks/parse-slide-import"
import {
  createPresenterChannel,
  liveHandoffStorageKey,
  parseLiveHandoff,
  serializeLiveHandoff,
  type PresenterChannel,
} from "@/features/presenter-view/presenter-channel"
import { toast } from "@/design-system"
import type { DeckSlideView } from "@/features/decks/deck-types"

export type UseLiveControlsArgs = {
  db: Firestore | null
  user: User | null
  deck: { title: string } | null
  views: DeckSlideView[]
  deckId: string
  channel?: string
  role: "full" | "audience" | "presenter"
  initialSlideIndex: number
}

export function useLiveControls({
  db,
  user,
  deck,
  views,
  deckId,
  channel,
  role,
  initialSlideIndex,
}: UseLiveControlsArgs) {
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
  // Exit cascade guard: prevents close ping-pong (post() echoes to same-tab
  // subscribers) and double-teardown when both Exit click and pagehide fire.
  const exitingRef = useRef(false)
  // Bumped when the *other* window asks us to exit. PresentDeckClient /
  // DeckRevealPresenter listen and self-close (window.close + navigate fallback).
  const [closeSignal, setCloseSignal] = useState(0)
  const [isExiting, setIsExiting] = useState(false)
  const [channelSlideIndex, setChannelSlideIndex] = useState<number | null>(
    null,
  )
  const [presenterIndex, setPresenterIndex] = useState(initialSlideIndex)

  const clearHandoffStorage = useCallback(() => {
    try {
      if (typeof window !== "undefined" && window.localStorage) {
        window.localStorage.removeItem(liveHandoffStorageKey(deckId))
      }
    } catch {
      // best-effort cleanup
    }
  }, [deckId])

  const postCloseSignal = useCallback(
    (reason: "exit" | "unload") => {
      try {
        channelRef.current?.post({ type: "close", source: role, reason })
      } catch {
        // best-effort broadcast
      }
    },
    [role],
  )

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
      } else if (msg.type === "close") {
        // Exit cascade: the other window is exiting (explicit Exit button or
        // browser/tab close). End the shared live session and signal our UI
        // to self-close. exitingRef guards the same-tab echo of our own post
        // plus close ping-pong between the two windows.
        if (exitingRef.current) return
        exitingRef.current = true
        clearHandoffStorage()
        // Async teardown is best-effort here; the exiting window may already
        // be unloading, but this window is still open so it can finish.
        void tearDownLiveSession()
        setJoinCode(null)
        setChannelSlideIndex(null)
        setCloseSignal((n) => n + 1)
      }
    })
    return () => {
      unsubscribe()
      ch.close()
      if (channelRef.current === ch) channelRef.current = null
    }
  }, [deckId, channel, role, clearHandoffStorage, tearDownLiveSession])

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
    // Explicit End Live ends the Firestore session but keeps both windows
    // open. It must NOT broadcast `close` — that message is reserved for the
    // Exit cascade (close the other window).
    clearHandoffStorage()
    await tearDownLiveSession()
    setJoinCode(null)
  }, [tearDownLiveSession, role, leaveAudienceView, clearHandoffStorage])

  // Explicit Exit button: close the other window and end the shared live
  // session (when one exists). Broadcast first (synchronous, survives the
  // imminent unload), then await local teardown so single-window (full)
  // exits don't orphan the session — callers must await this before
  // self-closing/navigating. The still-open peer also tears down on receipt.
  // Idempotent: double-call safe via exitingRef.
  const handleExitAndClose = useCallback(async () => {
    if (exitingRef.current) return
    exitingRef.current = true
    setIsExiting(true)
    postCloseSignal("exit")
    clearHandoffStorage()
    await tearDownLiveSession()
    setJoinCode(null)
    setChannelSlideIndex(null)
  }, [postCloseSignal, clearHandoffStorage, tearDownLiveSession])

  useEffect(() => {
    const onPageHide = (e: PageTransitionEvent) => {
      if (e.persisted) return
      // Browser/tab close on either window cascades: broadcast synchronously
      // so the surviving peer can end the session and self-close. The closing
      // window's own async teardown is best-effort (may be killed mid-unload);
      // the peer's receipt handler does the reliable teardown.
      // Note: refresh also fires pagehide — treated as exit per product
      // decision (refresh recovery no longer preserves the session).
      if (exitingRef.current) return
      exitingRef.current = true
      try {
        channelRef.current?.post({ type: "close", source: role, reason: "unload" })
      } catch {
        // best-effort
      }
      try {
        if (typeof window !== "undefined" && window.localStorage) {
          window.localStorage.removeItem(liveHandoffStorageKey(deckId))
        }
      } catch {
        // best-effort cleanup
      }
      void tearDownLiveSession()
    }
    window.addEventListener("pagehide", onPageHide)
    return () => window.removeEventListener("pagehide", onPageHide)
  }, [role, deckId, tearDownLiveSession])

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

  const liveSessionResolved = joinCode !== null && bundle ? bundle : null

  return {
    bundle,
    liveSessionResolved,
    joinCode,
    liveSessionId,
    isStartingLive,
    pendingImportConfirm,
    setPendingImportConfirm,
    liveMarkdown,
    channelSlideIndex,
    setChannelSlideIndex,
    presenterIndex,
    setPresenterIndex,
    channelRef,
    broadcastAndPersistLiveSession,
    leaveAudienceView,
    tearDownLiveSession,
    handleGoLive,
    handleConfirmPendingImports,
    handleSlideIndexSync,
    handleChangeCode,
    handleClosePoll,
    handleStartQuestion,
    handleStopQuestion,
    handleExpireQuestion,
    handleSetLobbyVisible,
    handleKickPlayer,
    handleStartTeamFormation,
    handleAssignTeamLeader,
    handleOpenTeamJoining,
    handleAutoAssignTeams,
    handleStartGameStore,
    handleStartGameplay,
    handleResetBattleRound,
    handleShowBattleLog,
    handleShowPodium,
    handleLeaveBattleRoyaleAfterPodium,
    handleEndLive,
    handleExitAndClose,
    isExiting,
    closeSignal,
    handleChannelSlideChange,
  }
}

export type UseLiveControlsResult = ReturnType<typeof useLiveControls>
