"use client"

import { memo, useMemo, type ReactNode } from "react"

import type { RevealSlideModel } from "@/features/decks/slide-timeline"
import type { LiveBundle } from "@/features/live/live-bundle"
import { importedSlideRevealBackgroundUrl } from "@/features/decks/parse-slide-import"
import { InteractiveErrorCard } from "@/features/slides/interactive-error-card"
import { ImportedSlideFrame } from "@/features/slides/imported-slide-frame"
import { PollSlideCard } from "@/features/slides/poll-slide-card"
import { QuestionSlideCard } from "@/features/slides/question-slide-card"
import { CodeSlideCard } from "@/features/slides/code-slide-card"
import {
  countQuestionAnswers,
  isPollClosed,
  questionStatus,
  usePollTally,
  useQuestionTally,
} from "@/features/live/live-session-state"
import {
  REVEAL_HEIGHT,
  REVEAL_WIDTH,
  SLIDE_PAPER,
  SlideMarkdownHtml,
  ThumbOverlayShell,
  ThumbRevealBase,
} from "@/features/slides/slide-visual"

import "reveal.js/reveal.css"
import "reveal.js/theme/white.css"

// Re-exported so existing `SLIDE_PAPER` / size imports keep working;
// new code should import from `@/features/slides/slide-visual`.
export { REVEAL_HEIGHT, REVEAL_WIDTH, SLIDE_PAPER }

/** Subset of presenter live controls needed for grid / outline thumbs. */
export type GridSlideLive = {
  isActive: boolean
  liveSession?: LiveBundle | null
}

/**
 * Thumbs are scaled-down clones of live slides: same `section flex`
 * + `div.w-full` markdown structure, same `layout="overlay"` interactive
 * cards, same full-bleed imported handling — only scaled via
 * `scale(calc(100cqw / 960px))`, non-interactive, and `overflow-hidden`.
 */
function ScaledSlideCanvas({
  paper = false,
  children,
}: {
  paper?: boolean
  children: ReactNode
}) {
  return (
    <div
      className="@container relative w-full overflow-hidden rounded-md border border-border bg-background"
      style={{
        aspectRatio: `${REVEAL_WIDTH} / ${REVEAL_HEIGHT}`,
        ...(paper ? { backgroundColor: SLIDE_PAPER } : null),
      }}
    >
      <div
        className="pointer-events-none absolute left-0 top-0 origin-top-left"
        style={{
          width: REVEAL_WIDTH,
          height: REVEAL_HEIGHT,
          transform: `scale(calc(100cqw / ${REVEAL_WIDTH}px))`,
        }}
      >
        {children}
      </div>
    </div>
  )
}

// Memoized: with the per-slide reveal-model cache upstream, unchanged
// slides keep referential identity, so typing in one slide skips
// re-rendering every other thumbnail.
export const GridSlideThumbnail = memo(function GridSlideThumbnail({
  slide,
  index,
  live,
}: {
  slide: RevealSlideModel
  index: number
  live?: GridSlideLive
}) {
  const liveBundle =
    live?.isActive && live.liveSession ? live.liveSession : null

  // Phase 3: hooks before early returns so per-thumb tallies memoize.
  const questionKey = slide.question?.questionKey ?? ""
  const questionOptionCount = slide.question?.options.length ?? 0
  const pollKey = slide.poll?.pollKey ?? ""
  const pollOptionCount = slide.poll?.options.length ?? 0
  const questionCountsRaw = useQuestionTally(
    liveBundle?.questionSubmissions,
    questionKey,
    questionOptionCount,
  )
  const pollCountsRaw = usePollTally(
    liveBundle?.pollVotes,
    pollKey,
    pollOptionCount,
  )
  const thumbSubmissions = liveBundle?.questionSubmissions
  const thumbAnsweredCount = useMemo(
    () =>
      thumbSubmissions && questionKey
        ? countQuestionAnswers(thumbSubmissions, questionKey)
        : 0,
    [thumbSubmissions, questionKey],
  )

  if (slide.interactiveError) {
    return (
      <ScaledSlideCanvas>
        <ThumbRevealBase>
          <div className="w-full" />
        </ThumbRevealBase>
        <ThumbOverlayShell>
          <InteractiveErrorCard
            layout="overlay"
            title={slide.title}
            message={slide.interactiveError.message}
          />
        </ThumbOverlayShell>
      </ScaledSlideCanvas>
    )
  }

  if (slide.importedImage) {
    const bgUrl = importedSlideRevealBackgroundUrl(slide.importedImage.src)
    if (bgUrl) {
      // Mirrors live `data-background-image: cover/center` full-bleed.
      return (
        <ScaledSlideCanvas paper>
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: `url("${bgUrl.replaceAll('"', "%22")}")`,
              backgroundColor: SLIDE_PAPER,
            }}
          />
          <span className="sr-only">
            {slide.title.trim() || "Imported slide"}
          </span>
        </ScaledSlideCanvas>
      )
    }
    return (
      <ScaledSlideCanvas paper>
        <ThumbRevealBase>
          <ImportedSlideFrame
            source={slide.importedImage.src}
            title={slide.title}
            className="h-full w-full max-w-full"
          />
        </ThumbRevealBase>
      </ScaledSlideCanvas>
    )
  }

  if (slide.question) {
    const status = liveBundle
      ? questionStatus(liveBundle.questionStates, slide.question.questionKey)
      : "idle"
    const answeredCount = thumbAnsweredCount
    const counts =
      liveBundle && status === "revealed"
        ? questionCountsRaw
        : Array.from({ length: slide.question.options.length }, () => 0)

    return (
      <ScaledSlideCanvas>
        <ThumbRevealBase>
          <div className="w-full" />
        </ThumbRevealBase>
        <ThumbOverlayShell>
          <QuestionSlideCard
            layout="overlay"
            block={slide.question}
            variant={liveBundle ? "presenter" : "preview"}
            state={status}
            counts={counts}
            answeredCount={answeredCount}
            myAnswer={null}
            showExplanation={false}
          />
        </ThumbOverlayShell>
      </ScaledSlideCanvas>
    )
  }

  const poll = slide.poll
  if (poll) {
    const counts = liveBundle
      ? pollCountsRaw
      : Array.from({ length: poll.options.length }, () => 0)
    const pollClosed = liveBundle
      ? isPollClosed(liveBundle.session?.closedPollKeys, poll.pollKey)
      : false
    return (
      <ScaledSlideCanvas>
        <ThumbRevealBase>
          <div className="w-full" />
        </ThumbRevealBase>
        <ThumbOverlayShell>
          <PollSlideCard
            layout="overlay"
            block={poll}
            variant={liveBundle ? "presenter" : "preview"}
            counts={counts}
            myVote={null}
            name={`grid-poll-${index}`}
            pollClosed={pollClosed}
          />
        </ThumbOverlayShell>
      </ScaledSlideCanvas>
    )
  }

  if (slide.code) {
    return (
      <ScaledSlideCanvas>
        <ThumbRevealBase>
          <div className="w-full" />
        </ThumbRevealBase>
        <ThumbOverlayShell wide>
          <CodeSlideCard block={slide.code} layout="overlay" />
        </ThumbOverlayShell>
      </ScaledSlideCanvas>
    )
  }

  return (
    <ScaledSlideCanvas paper>
      <ThumbRevealBase>
        <SlideMarkdownHtml html={slide.html} />
      </ThumbRevealBase>
    </ScaledSlideCanvas>
  )
})
