"use client"

import { useCallback, useEffect, useMemo, useState } from "react"
import { useRouter } from "next/navigation"

import { getConvexDb } from "@/features/live/convex-provider"
import { useAuthUser } from "@/features/live/auth-provider"
import { useDeck } from "@/features/live/use-decks"
import { deckSlidesToViews } from "@/features/decks/deck-map"
import { presenterRevealSlidesFromSources } from "@/features/decks/slide-markdown-document"
import { PresentRevealLoader } from "@/features/slides/present-reveal-loader"
import type { DeckLiveControls } from "@/features/slides/deck-reveal-presenter"
import { useLiveControls } from "@/features/presenter-view/use-live-controls"
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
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
  const router = useRouter()
  const backHref = `/presenter/decks/${deckId}`
  const { user, loading: authLoading } = useAuthUser()
  const db = getConvexDb()
  const deckState = useDeck(user?.uid, deckId)

  const deck = deckState.data
  const views = useMemo(() => (deck ? deckSlidesToViews(deck) : []), [deck])
  const [notesOpen, setNotesOpen] = useState(false)
  const handleToggleNotes = useCallback(() => setNotesOpen((v) => !v), [])

  const {
    bundle,
    liveSessionResolved,
    joinCode,
    liveSessionId,
    isStartingLive,
    pendingImportConfirm,
    setPendingImportConfirm,
    channelSlideIndex,
    presenterIndex,
    setPresenterIndex,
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
  } = useLiveControls({
    db,
    user,
    deck,
    views,
    deckId,
    channel,
    role,
    initialSlideIndex,
  })

  const [showExitConfirm, setShowExitConfirm] = useState(false)

  // Exit cascade self-close: window.close() succeeds for the script-opened
  // presenter popup; the audience tab is blocked so fall back to deck-page
  // navigation. Must run AFTER handleExitAndClose resolves so the Jazz
  // session is ended before this window unloads (single-window full mode has
  // no peer to finish the deletes).
  const handleSelfClose = useCallback(() => {
    try {
      window.close()
    } catch {
      // Blocked — fall through to navigate fallback below.
    }
    window.setTimeout(() => {
      try {
        if (!window.closed) router.replace(backHref)
      } catch {
        // Navigation unavailable — nothing else to try.
      }
    }, 150)
  }, [router, backHref])

  const handleConfirmExit = useCallback(async () => {
    setShowExitConfirm(false)
    await handleExitAndClose()
    handleSelfClose()
  }, [handleExitAndClose, handleSelfClose])

  const handleExit = useCallback(() => {
    if (isExiting) return
    // Live session active → confirm first; on confirm the session is ended
    // automatically before closing. No live session → exit immediately.
    if (joinCode !== null || liveSessionId !== null) {
      setShowExitConfirm(true)
      return
    }
    void (async () => {
      await handleExitAndClose()
      handleSelfClose()
    })()
  }, [isExiting, joinCode, liveSessionId, handleExitAndClose, handleSelfClose])

  // Memoized below BEFORE early returns (hooks must stay unconditional):
  // without this, every Jazz snapshot (each vote/join) re-parses the
  // entire markdown document into N slide models and hands a new `slides`
  // array identity to DeckRevealPresenter, forcing a full re-reconcile of
  // all sections.
  const liveMarkdownForSlides =
    joinCode !== null && bundle?.session ? bundle.session.markdown : undefined
  const slidesForPresentation = useMemo(
    () =>
      presenterRevealSlidesFromSources({
        liveMarkdown: liveMarkdownForSlides,
        deckViews: views,
      }),
    [liveMarkdownForSlides, views],
  )

  // Single live-controls object shared by the presenter console and the
  // full/audience reveal — one copy so changes can't drift between branches.
  // Memoized: a fresh object identity every render would force
  // DeckRevealPresenter to re-render even when no live field changed
  // (it receives `live` as a prop and reads bundle slices during render).
  const live: DeckLiveControls = useMemo(
    () => ({
      isActive: joinCode !== null,
      joinCode,
      isStartingLive,
      onGoLive: handleGoLive,
      onEndLive: handleEndLive,
      onSlideIndexSync: handleSlideIndexSync,
      onChangeCode: handleChangeCode,
      // liveSessionResolved is already LiveBundle | null, which matches
      // DeckLiveControls["liveSession"] (LiveBundle | null | undefined).
      liveSession: liveSessionResolved,
      onClosePoll: handleClosePoll,
      onStartQuestion: handleStartQuestion,
      onStopQuestion: handleStopQuestion,
      onExpireQuestion: handleExpireQuestion,
      onExtendQuestion: handleExtendQuestion,
      onSetQuestionDeadline: handleSetQuestionDeadline,
      onRestartQuestion: handleRestartQuestion,
      onSetLobbyVisible: handleSetLobbyVisible,
      onKickPlayer: handleKickPlayer,
    }),
    [
      joinCode,
      isStartingLive,
      handleGoLive,
      handleEndLive,
      handleSlideIndexSync,
      handleChangeCode,
      liveSessionResolved,
      handleClosePoll,
      handleStartQuestion,
      handleStopQuestion,
      handleExpireQuestion,
      handleExtendQuestion,
      handleSetQuestionDeadline,
      handleRestartQuestion,
      handleSetLobbyVisible,
      handleKickPlayer,
    ],
  )

  // Stable presenter-nav handler (hoisted so its identity doesn't churn per
  // render and force PresentRevealLoader re-renders).
  const handlePresenterSlideChange = useCallback(
    (i: number) => {
      setPresenterIndex(i)
      handleChannelSlideChange(i)
      // No-ops until a live session exists (guarded inside); the channel
      // broadcast above keeps the audience window in sync pre-live.
      void handleSlideIndexSync(i)
    },
    [handleChannelSlideChange, handleSlideIndexSync, setPresenterIndex],
  )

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

  // Exit confirmation: only when a live session exists. Confirming ends
  // the session automatically (handleExitAndClose) before self-closing.
  const exitConfirmDialog = (
    <Dialog
      open={showExitConfirm}
      onOpenChange={(open) => {
        if (!open && !isExiting) setShowExitConfirm(false)
      }}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>End live session and exit?</DialogTitle>
          <DialogDescription>
            A live session is running
            {joinCode ? (
              <>
                {" "}
                (join code{" "}
                <span className="font-mono font-semibold">{joinCode}</span>)
              </>
            ) : null}
            . Exiting will end the session for everyone and close the
            presentation.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            disabled={isExiting}
            onClick={() => setShowExitConfirm(false)}
          >
            Cancel
          </Button>
          <Button
            type="button"
            variant="default"
            disabled={isExiting}
            onClick={() => void handleConfirmExit()}
          >
            {isExiting ? "Ending…" : "End session & exit"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )

  // Presenter popup is the full-screen presentation — same header controls
  // as the full view — plus a toggleable speaker-notes overlay. It owns
  // navigation: every local nav broadcasts over the channel and syncs the
  // Jazz slide index so the read-only audience window follows. Exiting
  // (Exit button or browser/tab close) broadcasts `close`, ends the shared
  // live session, and closes the other window; only explicit End Live keeps
  // both windows open. Note: handleGoLive takes the
  // caller's current index, so the popup's Go Live uses clampedPresenterIndex
  // (not channelSlideIndex, which only the audience sets).
  // Both branches clamp: the deck loads async, so a ?slide=N param parsed
  // server-side can exceed the actual slide count.
  const maxIndex = Math.max(0, slidesForPresentation.length - 1)
  const clampedInitialSlideIndex = Math.min(
    Math.max(0, initialSlideIndex),
    maxIndex,
  )
  if (role === "presenter") {
    const clampedPresenterIndex = Math.min(
      Math.max(0, presenterIndex),
      maxIndex,
    )
    return (
      <>
        <PresentRevealLoader
          deckTitle={deck.title}
          slides={slidesForPresentation}
          backHref={backHref}
          initialSlideIndex={clampedPresenterIndex}
          role="presenter"
          externalSlideIndex={null}
          onSlideChange={handlePresenterSlideChange}
          live={live}
          notes={
            slidesForPresentation[clampedPresenterIndex]?.notes ?? null
          }
          notesOpen={notesOpen}
          onToggleNotes={handleToggleNotes}
          onExit={handleExit}
          isExiting={isExiting}
          closeSignal={closeSignal}
        />
        {pendingImportDialog}
        {exitConfirmDialog}
      </>
    )
  }

  // Full mode owns the screen, so it gets the speaker-notes toggle (derived
  // from the active slide inside DeckRevealPresenter). Audience never receives
  // it to avoid leaking notes onto the projected display.
  const isFullMode = role === "full"
  return (
    <>
      <PresentRevealLoader
        deckTitle={deck.title}
        slides={slidesForPresentation}
        backHref={backHref}
        initialSlideIndex={clampedInitialSlideIndex}
        role={role}
        externalSlideIndex={channelSlideIndex}
        onSlideChange={handleChannelSlideChange}
        live={live}
        notesOpen={isFullMode ? notesOpen : undefined}
        onToggleNotes={isFullMode ? handleToggleNotes : undefined}
        onExit={handleExit}
        isExiting={isExiting}
        closeSignal={closeSignal}
      />
      {pendingImportDialog}
      {exitConfirmDialog}
    </>
  )
}
