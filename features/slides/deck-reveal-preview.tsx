"use client"

import { useCallback, useEffect, useRef, useState, memo } from "react"

import { importedSlideRevealBackgroundUrl } from "@/features/decks/parse-slide-import"
import type { RevealSlideModel } from "@/features/decks/slide-timeline"
import { InteractiveErrorCard } from "@/features/slides/interactive-error-card"
import {
  ImportedSlideFrame,
  useImportedSlidePrefetch,
} from "@/features/slides/imported-slide-frame"
import { PollSlideCard } from "@/features/slides/poll-slide-card"
import type { QuestionBlock } from "@/features/decks/parse-slide-question"
import { gradeTypedQuestionResponse } from "@/features/live/live-session-mutations"
import { QuestionSlideCard } from "@/features/slides/question-slide-card"
import { CodeSlideCard } from "@/features/slides/code-slide-card"
import { SLIDE_PAPER } from "@/features/slides/slide-visual"
import { useRevealAutoLayout } from "@/features/slides/use-reveal-auto-layout"
import { Button, cn, Spinner } from "@/design-system"
import { ChevronLeft, ChevronRight } from "@react-zero-ui/icon-sprite"
import type { RevealApi, RevealConfig } from "reveal.js"

import "reveal.js/reveal.css"
import "reveal.js/theme/white.css"

const LAZY_RADIUS = 2

function clampSlideIndex(index: number, count: number): number {
  if (count < 1) return 0
  return Math.min(Math.max(0, index), count - 1)
}

/**
 * Question slide as a student sees it: answerable, with their own result
 * shown right away. Keyed by questionKey so switching slides resets it.
 */
function PreviewQuestion({ block }: { block: QuestionBlock }) {
  const [answer, setAnswer] = useState<{
    index: number
    latex: string | null
  } | null>(null)
  const [grading, setGrading] = useState(false)

  return (
    <>
      <QuestionSlideCard
        layout="overlay"
        block={block}
        variant="audience"
        state="open"
        instantFeedback
        counts={block.options.map(() => 0)}
        answeredCount={0}
        myAnswer={answer?.index ?? null}
        myAnswerLatex={answer?.latex ?? null}
        submitPending={grading}
        onSubmit={(index) => setAnswer({ index, latex: null })}
        onSubmitInput={(responses) => {
          if (!block.input) return
          setGrading(true)
          void gradeTypedQuestionResponse(block.input, responses)
            .then((graded) =>
              setAnswer({
                index: graded.optionIndex,
                latex: graded.answerLatex,
              }),
            )
            .finally(() => setGrading(false))
        }}
      />
      <div className="mt-2 flex items-center gap-3 text-xs text-muted-foreground">
        <span>Preview — this is what students see.</span>
        {answer ? (
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={() => setAnswer(null)}
          >
            Try again
          </Button>
        ) : null}
      </div>
    </>
  )
}

export type DeckRevealPreviewProps = {
  slides: RevealSlideModel[]
  /** Stable serialized slide content for sync (e.g. JSON of html strings). */
  slidesContentKey: string
  className?: string
  /** Controlled slide index (e.g. outline selection). Uncontrolled when omitted. */
  activeSlideIndex?: number
  onActiveSlideChange?: (index: number) => void
}

/** Memoized slide body to prevent re-renders when other slides change */
const SlideBody = memo(function SlideBody({
  slide,
  slideIndex,
  activeIndex,
}: {
  slide: RevealSlideModel
  slideIndex: number
  activeIndex: number
}) {
  const show = Math.abs(slideIndex - activeIndex) <= LAZY_RADIUS

  if (slide.poll || slide.question || slide.interactiveError || slide.code) {
    return <div className="h-0 w-0 overflow-hidden opacity-0" aria-hidden />
  }

  if (!show) {
    if (
      slide.importedImage &&
      importedSlideRevealBackgroundUrl(slide.importedImage.src)
    ) {
      return (
        <div className="h-0 w-0 overflow-hidden opacity-0" aria-hidden />
      )
    }
    return (
      <div
        className="flex min-h-[min(70vh,700px)] w-full max-w-4xl items-center justify-center"
        aria-hidden
      >
        <Spinner size="md" className="text-muted-foreground/40" />
      </div>
    )
  }

  if (slide.importedImage) {
    const bgUrl = importedSlideRevealBackgroundUrl(slide.importedImage.src)
    if (bgUrl) {
      return (
        <div className="flex h-full w-full min-h-0 flex-col">
          <span className="sr-only">
            {slide.title.trim() || "Imported slide"}
          </span>
          <div className="min-h-0 flex-1" aria-hidden />
        </div>
      )
    }
    return (
      <ImportedSlideFrame
        source={slide.importedImage.src}
        title={slide.title}
        priority={slideIndex === activeIndex}
        className="h-full w-full max-w-full"
      />
    )
  }

  const inner =
    slide.html.trim() === ""
      ? "<p>Empty slide</p>"
      : slide.html

  return (
    <div className="w-full" dangerouslySetInnerHTML={{ __html: inner }} />
  )
})

export function DeckRevealPreview({
  slides,
  slidesContentKey,
  className,
  activeSlideIndex: controlledIndex,
  onActiveSlideChange,
}: DeckRevealPreviewProps) {
  const [activeIndex, setActiveIndex] = useState(() =>
    clampSlideIndex(controlledIndex ?? 0, slides.length),
  )
  const [loadError, setLoadError] = useState<string | null>(null)
  const [revealReady, setRevealReady] = useState(false)

  const revealRef = useRef<HTMLDivElement>(null)
  const viewportRef = useRef<HTMLDivElement>(null)
  const deckApiRef = useRef<RevealApi | null>(null)
  const resizeObserverRef = useRef<ResizeObserver | null>(null)
  const onSlideChangedHandlerRef = useRef<() => void>(() => {})
  const activeIndexRef = useRef(activeIndex)
  const onActiveSlideChangeRef = useRef(onActiveSlideChange)

  useEffect(() => {
    onActiveSlideChangeRef.current = onActiveSlideChange
  }, [onActiveSlideChange])

  const numSlides = slides.length

  const onSlideChanged = useCallback(() => {
    const deck = deckApiRef.current
    const h = deck?.getIndices?.().h
    if (typeof h !== "number" || Number.isNaN(h)) return
    setActiveIndex(h)
    onActiveSlideChangeRef.current?.(h)
  }, [])

  useEffect(() => {
    onSlideChangedHandlerRef.current = onSlideChanged
  }, [onSlideChanged])

  useEffect(() => {
    activeIndexRef.current = activeIndex
  }, [activeIndex])

  // Controlled mode: outline selection drives the deck (e.g. clicking a
  // thumbnail while in preview navigates instead of being ignored).
  useEffect(() => {
    if (!revealReady) return
    if (controlledIndex == null) return
    const deck = deckApiRef.current
    if (!deck) return
    const target = clampSlideIndex(controlledIndex, numSlides)
    if (target !== activeIndexRef.current) {
      deck.slide(target, 0)
    }
  }, [controlledIndex, revealReady, numSlides])

  const requestRevealLayout = useCallback(() => {
    const deck = deckApiRef.current
    if (!deck) return
    deck.sync()
    deck.layout()
  }, [])

  useRevealAutoLayout({
    enabled: revealReady && numSlides > 0,
    contentRef: revealRef,
    viewportRef,
    onLayout: requestRevealLayout,
  })

  useImportedSlidePrefetch(slides, activeIndex, revealReady)

  useEffect(() => {
    if (!revealRef.current || numSlides < 1) return

    // Phase 3: lazy-load Reveal into its own chunk.
    const el = revealRef.current
    const revealOptions: RevealConfig = {
      embedded: true,
      hash: false,
      controls: false,
      progress: true,
      slideNumber: "c/t",
      transition: "slide",
      backgroundTransition: "fade",
      width: 960,
      height: 700,
      margin: 0,
      // Reveal switches to its stacked scroll view whenever the deck is
      // ≤435px wide (every phone), which shows the next slides below the
      // current one. Keep the paged, scaled deck at every width.
      scrollActivationWidth: 0,
    }

    const wrapped = () => onSlideChangedHandlerRef.current()

    let cancelled = false
    let deck: RevealApi | null = null
    void (async () => {
      try {
        const { default: Reveal } = await import("reveal.js")
        if (cancelled || !revealRef.current) return
        deck = new Reveal(el, revealOptions)
        await deck.initialize()
        if (cancelled || !deck) return
        const start = clampSlideIndex(
          controlledIndex ?? activeIndexRef.current,
          numSlides,
        )
        deck.slide(start, 0)
        deckApiRef.current = deck
        setActiveIndex(deck.getIndices().h)
        setRevealReady(true)
        deck.layout()
        const viewportEl = viewportRef.current
        if (viewportEl && typeof ResizeObserver !== "undefined") {
          resizeObserverRef.current?.disconnect()
          const ro = new ResizeObserver(() => {
            deckApiRef.current?.layout()
          })
          ro.observe(viewportEl)
          resizeObserverRef.current = ro
        }
        el.addEventListener("slidechanged", wrapped)
      } catch {
        if (!cancelled) setLoadError("Could not start preview.")
      }
    })()

    return () => {
      cancelled = true
      setRevealReady(false)
      resizeObserverRef.current?.disconnect()
      resizeObserverRef.current = null
      el.removeEventListener("slidechanged", wrapped)
      try {
        deck?.destroy()
      } catch {
        // Best-effort teardown during unmount.
      }
      deckApiRef.current = null
    }
    // Mount-time init only: post-mount controlledIndex changes go through the
    // sync effect above (re-init would destroy Reveal on every outline click).
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slidesContentKey, numSlides])

  const goPrev = useCallback(() => {
    deckApiRef.current?.prev()
  }, [])

  const goNext = useCallback(() => {
    deckApiRef.current?.next()
  }, [])

  if (numSlides < 1) {
    return (
      <div
        className={cn(
          "flex min-h-70 flex-1 items-center justify-center bg-muted/30 px-4 text-center text-sm text-muted-foreground",
          className,
        )}
      >
        Add Markdown on the left (split slides with a line containing only{" "}
        <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs">---</code>
        ) to see the preview.
      </div>
    )
  }

  return (
    <div
      className={cn(
        "flex min-h-0 flex-1 flex-col overflow-hidden bg-muted/20",
        className,
      )}
    >
      <div className="flex shrink-0 items-center justify-between gap-2 border-b border-border px-3 py-2">
        <p className="text-xs text-muted-foreground tabular-nums">
          Preview
        </p>
        <div className="flex items-center gap-1">
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label="Previous slide"
            disabled={activeIndex <= 0}
            onClick={goPrev}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label="Next slide"
            disabled={activeIndex >= numSlides - 1}
            onClick={goNext}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
      <div className="relative min-h-0 flex-1">
        {loadError ? (
          <p className="p-6 text-center text-sm text-destructive">{loadError}</p>
        ) : (
          <>
            <div ref={viewportRef} className="reveal-viewport h-full min-h-0 w-full">
              <div ref={revealRef} className="reveal h-full min-h-[50vh]">
                <div className="slides">
                  {slides.map((slide, i) => {
                    const importedBgUrl =
                      slide.importedImage &&
                      importedSlideRevealBackgroundUrl(
                        slide.importedImage.src,
                      )
                    return (
                      <section
                        key={i}
                        className={cn(
                          "flex items-center justify-center",
                          slide.importedImage ? "p-0!" : "p-4!",
                        )}
                        data-background-color={SLIDE_PAPER}
                        {...(importedBgUrl
                          ? {
                              "data-background-image": importedBgUrl,
                              "data-background-size": "cover",
                              "data-background-position": "center",
                              "data-background-repeat": "no-repeat",
                            }
                          : {})}
                      >
                        <SlideBody
                          slide={slide}
                          slideIndex={i}
                          activeIndex={activeIndex}
                        />
                      </section>
                    )
                  })}
                </div>
              </div>
            </div>

            {slides[activeIndex]?.interactiveError ? (
              <div
                className="absolute inset-0 z-10 flex flex-col bg-background"
                role="presentation"
              >
                <div className="flex min-h-0 flex-1 flex-col overflow-auto px-6 py-8 md:px-10">
                  <div className="mx-auto flex w-full max-w-lg flex-1 flex-col justify-center">
                    <InteractiveErrorCard
                      layout="overlay"
                      title={slides[activeIndex].title}
                      message={slides[activeIndex].interactiveError!.message}
                    />
                  </div>
                </div>
              </div>
            ) : null}

            {slides[activeIndex]?.poll ? (
              <div
                className="absolute inset-0 z-10 flex flex-col bg-background"
                role="presentation"
              >
                <div className="flex min-h-0 flex-1 flex-col overflow-auto px-6 py-8 md:px-10">
                  <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center">
                    <PollSlideCard
                      layout="overlay"
                      block={slides[activeIndex].poll!}
                      variant="preview"
                      counts={Array.from(
                        {
                          length: slides[activeIndex].poll!.options.length,
                        },
                        () => 0,
                      )}
                      myVote={null}
                      name={`preview-poll-${activeIndex}`}
                    />
                  </div>
                </div>
              </div>
            ) : null}

            {slides[activeIndex]?.question ? (
              <div
                className="absolute inset-0 z-10 flex flex-col bg-background"
                role="presentation"
              >
                <div className="flex min-h-0 flex-1 flex-col overflow-auto px-6 py-8 md:px-10">
                  <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center">
                    <PreviewQuestion
                      key={slides[activeIndex].question!.questionKey}
                      block={slides[activeIndex].question!}
                    />
                  </div>
                </div>
              </div>
            ) : null}

            {slides[activeIndex]?.code ? (
              <div
                className="absolute inset-0 z-10 flex flex-col bg-background"
                role="presentation"
              >
                <div className="flex min-h-0 flex-1 flex-col overflow-auto px-6 py-8 md:px-10">
                  <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col justify-center">
                    <CodeSlideCard
                      block={slides[activeIndex].code!}
                      layout="overlay"
                    />
                  </div>
                </div>
              </div>
            ) : null}
          </>
        )}
      </div>
    </div>
  )
}
