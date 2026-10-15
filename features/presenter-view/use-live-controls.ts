"use client"

import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import type { ConvexReactClient } from "convex/react"
import type { LiveUser } from "@/features/live/auth-provider"

import {
  useLiveSession,
  useLiveSessionCollections,
  useLiveSessionForDeck,
} from "@/features/live/use-live-session"
import type { LiveBundle } from "@/features/live/live-bundle"
import {
  changeSessionJoinCode,
  closePoll,
  endLiveSession,
  expireQuestion,
  extendQuestionDeadline,
  goLive,
  kickPlayer,
  replaceImportedLiveSlideSource,
  restartQuestion,
  setLobbyVisible,
  setQuestionDeadline,
  startQuestion,
  stopQuestion,
  toErrorMessage,
  updateLiveSlideIndex,
} from "@/features/live/live-session-mutations"
import {
  deckSlidesToRevealModels,
  parseMarkdownDocumentToSlides,
  slidesToMarkdownDocument,
} from "@/features/decks/slide-markdown-document"
import { ensureImportedSlideUploaded } from "@/features/decks/local-imported-slide-store"
import { extractLocalImportedSlideIds } from "@/features/decks/parse-slide-import"
import {
  createPresenterChannel,
  type PresenterChannel,
} from "@/features/presenter-view/presenter-channel"
import { toast } from "@/design-system"
import type { DeckSlideView } from "@/features/decks/deck-types"

export type UseLiveControlsArgs = {
  db: ConvexReactClient | null
  user: LiveUser | null
  deck: { title: string; markdown?: string } | null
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
  const [isStartingLive, setIsStartingLive] = useState(false)
  const [pendingImportConfirm, setPendingImportConfirm] = useState<{
    count: number
    ids: string[]
    slideIndex: number
  } | null>(null)
  const isStartingLiveRef = useRef(false)
  const lastSyncedSlideIndexRef = useRef<number | null>(null)
  const channelRef = useRef<PresenterChannel | null>(null)
  const exitingRef = useRef(false)
  const [closeSignal, setCloseSignal] = useState(0)
  const [isExiting, setIsExiting] = useState(false)
  const [channelSlideIndex, setChannelSlideIndex] = useState<number | null>(
    null
  )
  const [presenterIndex, setPresenterIndex] = useState(initialSlideIndex)

  // Durable attach: both presenter and audience windows query Convex for
  // the live row for this deck. No localStorage handoff / orphan cleanup.
  const deckLive = useLiveSessionForDeck(user?.uid ?? null, deckId)
  const liveSessionId = deckLive.data?.id ?? null
  const joinCode = deckLive.data?.joinCode ?? null

  const sessionState = useLiveSession(liveSessionId)
  const liveMarkdown = sessionState.data?.markdown
  const liveSlides = useMemo(
    () =>
      liveMarkdown
        ? deckSlidesToRevealModels(parseMarkdownDocumentToSlides(liveMarkdown))
        : [],
    [liveMarkdown]
  )
  // Subscribe to one question's answers, not the whole session's: the open
  // question, else the one on the slide this window shows.
  const viewedSlideIndex =
    role === "audience" ? (channelSlideIndex ?? presenterIndex) : presenterIndex
  const activeQuestionKey =
    sessionState.data?.openQuestionKey ??
    liveSlides[viewedSlideIndex]?.question?.questionKey ??
    null
  const cols = useLiveSessionCollections(liveSessionId, {
    activeQuestionKey,
    skipSubmissions: activeQuestionKey == null,
  })

  useEffect(() => {
    lastSyncedSlideIndexRef.current = null
  }, [liveSessionId])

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
      } else if (msg.type === "close") {
        // Exit UX only: close the peer window. Session teardown is owned by
        // the window that clicked Exit / End Live — not by unload peers.
        if (exitingRef.current) return
        exitingRef.current = true
        setChannelSlideIndex(null)
        if (msg.reason !== "unload") {
          setCloseSignal((n) => n + 1)
        }
      }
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
    [channel, role]
  )

  const leaveAudienceView = useCallback(() => {
    // Audience never owns the session: clear local UI only.
    setChannelSlideIndex(null)
  }, [])

  const viewsLength = views.length

  // Prefer the stored markdown (source of truth; preserves the author's
  // formatting) over re-serializing derived slides.
  const liveSourceMarkdown = useMemo(() => {
    const stored = deck?.markdown
    return stored != null && stored.trim() !== ""
      ? stored
      : slidesToMarkdownDocument(views)
  }, [deck, views])

  const bundle: LiveBundle | null = useMemo(
    () =>
      liveSessionId && sessionState.data
        ? {
            session: sessionState.data,
            players: cols.players.data,
            pollVotes: cols.pollVotes.data,
            questionStates: cols.questionStates.data,
            questionSubmissions: cols.questionSubmissions.data,
            questionResults: cols.questionResults.data,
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
      cols.questionResults.data,
    ]
  )

  const liveSlideCount =
    liveSlides.length > 0 ? liveSlides.length : viewsLength

  const runGoLive = useCallback(
    async (currentSlideIndex: number) => {
      if (role === "audience") return
      if (!db || !user || !deck) return
      if (isStartingLiveRef.current) return

      isStartingLiveRef.current = true
      setIsStartingLive(true)
      try {
        const markdown = liveSourceMarkdown
        const created = await goLive(
          db,
          user.uid,
          deckId,
          deck.title,
          markdown,
          views.length,
          currentSlideIndex
        )
        if (!created.ok) {
          toast.error("Could not start live session", {
            description:
              toErrorMessage(created.error) ??
              "Could not start the live session.",
          })
          return
        }
        toast.success(`Live! Join code ${created.code}`)
      } catch (e) {
        // goLive can throw raw transport values (DOM Events) that stringify
        // to "[object Event]" — sanitize before toasting, keep raw in console.
        try {
          console.error("[go-live]", e)
        } catch {
          // Logging must never throw.
        }
        toast.error("Could not start live session", {
          description: toErrorMessage(e) ?? "Could not start the live session.",
        })
      } finally {
        isStartingLiveRef.current = false
        setIsStartingLive(false)
      }
    },
    [db, user, deck, role, deckId, liveSourceMarkdown, views.length]
  )

  const handleGoLive = useCallback(
    async (currentSlideIndex: number) => {
      if (role === "audience") return
      if (!db || !user || !deck) return
      if (isStartingLiveRef.current) return

      const markdown = liveSourceMarkdown
      const pendingImportedIds = extractLocalImportedSlideIds(markdown)
      if (pendingImportedIds.length > 0) {
        setPendingImportConfirm({
          count: pendingImportedIds.length,
          ids: pendingImportedIds,
          slideIndex: currentSlideIndex,
        })
        return
      }
      await runGoLive(currentSlideIndex)
    },
    [db, user, deck, role, runGoLive, liveSourceMarkdown]
  )

  const handleConfirmPendingImports = useCallback(async () => {
    const pending = pendingImportConfirm
    setPendingImportConfirm(null)
    if (!pending || !db || !user || !deck) return
    for (const importId of pending.ids) {
      void ensureImportedSlideUploaded(importId)
    }
    await runGoLive(pending.slideIndex)
  }, [pendingImportConfirm, db, user, deck, runGoLive])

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
      if (role === "audience") return
      if (!db || !liveSessionId) return
      if (lastSyncedSlideIndexRef.current === index) return
      lastSyncedSlideIndexRef.current = index
      const slideCount = liveSlideCount
      if (slideCount < 1) return
      try {
        await updateLiveSlideIndex(db, liveSessionId, index, slideCount)
      } catch {
        // best-effort sync
      }
    },
    [db, liveSessionId, liveSlideCount, role]
  )

  const handleChangeCode = useCallback(
    async (newCode: string) => {
      if (role === "audience")
        return { ok: false, error: "Audience view is read-only" }
      if (!db || !user || !liveSessionId)
        return { ok: false, error: "No active session" }

      try {
        return await changeSessionJoinCode(db, liveSessionId, user.uid, newCode)
      } catch {
        return { ok: false, error: "Network error" }
      }
    },
    [db, user, liveSessionId, role]
  )

  const handleClosePoll = useCallback(
    async (pollKey: string) => {
      if (!db || !user || !liveSessionId) return
      const r = await closePoll(db, liveSessionId, user.uid, pollKey)
      if (!r.ok)
        toast.error("Could not close poll", {
          description: toErrorMessage(r.error) ?? "Could not close the poll.",
        })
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
        toast.error("Could not start question", {
          description:
            toErrorMessage(result.error) ?? "Could not start the question.",
        })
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
        toast.error("Could not stop question", {
          description:
            toErrorMessage(result.error) ?? "Could not stop the question.",
        })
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
        if (!result.error.includes("not-expired")) {
          toast.error("Could not expire question", {
            description:
              toErrorMessage(result.error) ?? "Could not expire the question.",
          })
        }
      }
    },
    [db, user, liveSessionId]
  )

  const handleExtendQuestion = useCallback(
    async (questionKey: string, extraSec = 10) => {
      if (!db || !user || !liveSessionId) return
      const result = await extendQuestionDeadline(
        db,
        liveSessionId,
        user.uid,
        questionKey,
        extraSec
      )
      if (!result.ok) {
        toast.error("Could not extend time", {
          description:
            toErrorMessage(result.error) ?? "Could not extend the question.",
        })
      } else if (result.clamped) {
        toast.info("Extended to the 120s maximum")
      } else {
        toast.success(`+${extraSec}s added`)
      }
    },
    [db, user, liveSessionId]
  )

  const handleSetQuestionDeadline = useCallback(
    async (questionKey: string, durationSec: number) => {
      if (!db || !user || !liveSessionId) return
      const result = await setQuestionDeadline(
        db,
        liveSessionId,
        user.uid,
        questionKey,
        durationSec
      )
      if (!result.ok) {
        toast.error("Could not set timer", {
          description:
            toErrorMessage(result.error) ?? "Could not set the question timer.",
        })
      }
    },
    [db, user, liveSessionId]
  )

  const handleRestartQuestion = useCallback(
    async (questionKey: string) => {
      if (!db || !user || !liveSessionId) return
      const result = await restartQuestion(
        db,
        liveSessionId,
        user.uid,
        questionKey
      )
      if (!result.ok) {
        toast.error("Could not restart question", {
          description:
            toErrorMessage(result.error) ?? "Could not restart the question.",
        })
      } else {
        toast.success("Question restarted — answers cleared")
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

  const tearDownLiveSession = useCallback(async () => {
    if (!db || !liveSessionId) return
    try {
      await endLiveSession(db, liveSessionId)
    } catch {
      // best-effort teardown
    }
  }, [db, liveSessionId])

  const handleEndLive = useCallback(async () => {
    if (role === "audience") {
      leaveAudienceView()
      return
    }
    await tearDownLiveSession()
  }, [tearDownLiveSession, role, leaveAudienceView])

  const postCloseSignal = useCallback(
    (reason: "exit" | "unload") => {
      try {
        channelRef.current?.post({ type: "close", source: role, reason })
      } catch {
        // best-effort broadcast
      }
    },
    [role]
  )

  // Explicit Exit: end the live session (presenter/full), then ask the peer
  // window to close. Unload alone does NOT end the session (durable).
  const handleExitAndClose = useCallback(async () => {
    if (exitingRef.current) return
    exitingRef.current = true
    setIsExiting(true)
    if (role !== "audience") {
      await tearDownLiveSession()
    }
    postCloseSignal("exit")
    setChannelSlideIndex(null)
  }, [postCloseSignal, tearDownLiveSession, role])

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
    handleExtendQuestion,
    handleSetQuestionDeadline,
    handleRestartQuestion,
    handleSetLobbyVisible,
    handleKickPlayer,
    handleEndLive,
    handleExitAndClose,
    isExiting,
    closeSignal,
    handleChannelSlideChange,
  }
}

export type UseLiveControlsResult = ReturnType<typeof useLiveControls>
