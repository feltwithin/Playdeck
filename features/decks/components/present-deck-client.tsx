"use client"

import { useEffect, useMemo } from "react"
import { useRouter } from "next/navigation"

import { getFirebaseDb } from "@/features/firestore/firebase-app"
import { useAuthUser } from "@/features/firestore/auth-provider"
import { useDeck } from "@/features/firestore/use-decks"
import { deckSlidesToViews } from "@/features/decks/deck-map"
import { presenterRevealSlidesFromSources } from "@/features/decks/slide-markdown-document"
import { PresentRevealLoader } from "@/features/slides/present-reveal-loader"
import { PresenterViewShell } from "@/features/presenter-view/presenter-view-shell"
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
  const { user, loading: authLoading } = useAuthUser()
  const db = getFirebaseDb()
  const deckState = useDeck(user?.uid, deckId)

  const deck = deckState.data
  const views = useMemo(() => (deck ? deckSlidesToViews(deck) : []), [deck])

  const {
    bundle,
    liveSessionResolved,
    joinCode,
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

  // Single live-controls object shared by the presenter console and the
  // full/audience reveal — one copy so changes can't drift between branches.
  const live: DeckLiveControls = {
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
  }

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
          live={live}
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
        live={live}
      />
      {pendingImportDialog}
    </>
  )
}
