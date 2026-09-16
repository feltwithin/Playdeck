"use client"

import { useMemo, useRef } from "react"

import type { QuestionBlock } from "@/features/decks/parse-slide-question"
import { slideMarkdownToSafeHtml } from "@/features/decks/render-slide-markdown"
import { Button, cn } from "@/design-system"
import { Check, Trophy } from "lucide-react"

export type QuestionSlideVariant = "preview" | "audience" | "presenter"
export type QuestionSlideLayout = "card" | "overlay"
export type QuestionCardState = "idle" | "open" | "revealed"

type QuestionOptionOrderRow = {
  canonicalIndex: number
  text: string
  isCorrect: boolean
}

type QuestionResultTone = "correct" | "wrong"

const questionResultToneClasses: Record<
  QuestionResultTone,
  { container: string; fill: string }
> = {
  correct: {
    container:
      "border-emerald-500/60 bg-emerald-500/10 shadow-[0_12px_40px_-12px_rgba(16,185,129,0.5)] dark:border-emerald-400/50 dark:bg-emerald-500/15",
    fill: "bg-gradient-to-r from-emerald-500/40 to-emerald-400/30 dark:from-emerald-500/40 dark:to-emerald-400/30",
  },
  wrong: {
    container:
      "border-border/70 bg-muted/30 dark:border-border/60 dark:bg-muted/20",
    fill: "bg-foreground/[0.07] dark:bg-foreground/[0.08]",
  },
}

function InlineMd({
  markdown,
  className,
}: {
  markdown: string
  className?: string
}) {
  const html = slideMarkdownToSafeHtml(markdown)
  return (
    <span className={className} dangerouslySetInnerHTML={{ __html: html }} />
  )
}

function formatPercent(frac: number): string {
  if (frac <= 0) return "0%"
  return `${(frac * 100).toFixed(1)}%`
}

function hashSeed(input: string): number {
  let h = 2166136261
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

function mulberry32(seed: number) {
  return function next() {
    let t = (seed += 0x6d2b79f5)
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function shuffledQuestionRows(
  block: QuestionBlock,
  audienceAccountId: string | undefined,
  variant: QuestionSlideVariant
): QuestionOptionOrderRow[] {
  const rows = block.options.map((option, canonicalIndex) => ({
    canonicalIndex,
    text: option.text,
    isCorrect: option.isCorrect,
  }))

  if (variant !== "audience" || !audienceAccountId) {
    return rows
  }

  const next = [...rows]
  const rand = mulberry32(hashSeed(`${block.questionKey}:${audienceAccountId}`))
  for (let i = next.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1))
    ;[next[i], next[j]] = [next[j], next[i]]
  }
  return next
}

function QuestionResultsRow({
  indexLabel,
  row,
  count,
  totalAnswers,
  myPick,
}: {
  indexLabel: number
  row: QuestionOptionOrderRow
  count: number
  totalAnswers: number
  myPick: boolean
}) {
  const frac = totalAnswers > 0 ? count / totalAnswers : 0
  const tone: QuestionResultTone = row.isCorrect ? "correct" : "wrong"
  const toneClasses = questionResultToneClasses[tone]
  const isWinner = row.isCorrect && totalAnswers > 0

  return (
    <div
      data-question-result-tone={tone}
      className={cn(
        "relative overflow-hidden rounded-md border-2 transition-all duration-500 motion-reduce:animate-none motion-reduce:transition-none",
        toneClasses.container,
        isWinner && "scale-[1.01]",
        !isWinner && "opacity-90",
        myPick &&
          "ring-2 ring-amber-500/50 ring-offset-2 ring-offset-background dark:ring-amber-400/45"
      )}
    >
      <div
        data-question-result-fill={tone}
        className={cn(
          "pointer-events-none absolute inset-y-0 left-0 transition-[width] duration-700 ease-out",
          toneClasses.fill
        )}
        style={{ width: `${frac * 100}%` }}
        aria-hidden
      />
      <div className="relative z-10 flex items-center gap-4 px-5 py-5 md:gap-5 md:px-7 md:py-6">
        <span
          className={cn(
            "flex size-9 shrink-0 items-center justify-center rounded-md border text-sm font-bold tabular-nums md:size-11 md:text-base",
            isWinner
              ? "border-emerald-600/30 bg-emerald-500 text-white shadow-lg dark:border-emerald-400/30"
              : "border-border/70 bg-background/80 text-muted-foreground"
          )}
        >
          {isWinner ? (
            <Trophy className="size-4 md:size-5" aria-label="Correct answer" />
          ) : (
            indexLabel
          )}
        </span>
        <div className="min-w-0 flex-1 space-y-1.5">
          <div
            className={cn(
              "text-lg leading-snug md:text-2xl",
              isWinner
                ? "font-bold text-foreground"
                : "font-medium text-foreground/90"
            )}
            data-question-option-text
          >
            <InlineMd markdown={row.text} className="[&_p]:mb-0 [&_p]:inline" />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {isWinner ? (
              <span className="inline-flex items-center gap-1.5 rounded-md bg-emerald-500 px-3 py-1 text-xs font-bold tracking-[0.12em] text-white uppercase shadow-sm">
                <Check className="size-3.5" />
                Correct
              </span>
            ) : null}
            {myPick ? (
              <span className="rounded-md bg-muted/80 px-2.5 py-1 text-xs font-medium text-foreground">
                Your choice
              </span>
            ) : null}
          </div>
        </div>
        <div className="flex shrink-0 flex-col items-end gap-1 text-right">
          <p
            className={cn(
              "leading-none tabular-nums",
              isWinner
                ? "text-2xl font-black text-emerald-700 md:text-3xl dark:text-emerald-300"
                : "text-xl font-bold text-muted-foreground md:text-2xl"
            )}
          >
            {formatPercent(frac)}
          </p>
          <p className="text-xs text-muted-foreground tabular-nums md:text-sm">
            {count} {count === 1 ? "vote" : "votes"}
          </p>
        </div>
      </div>
    </div>
  )
}

/** Neutral/default audience tile style for viewer-facing MCQ options. */
function audienceOptionTileClass(): string {
  return "bg-card text-foreground"
}

function audienceGridColsClass(optionCount: number): string {
  return optionCount >= 5 ? "grid-cols-3" : "grid-cols-2"
}

/** Shared Kahoot/Gimkit-style prompt typography for the colored question band. */
const theaterPromptProseClass =
  "question-theater-prompt font-display w-full max-w-none px-5 text-center tracking-[-0.02em] text-primary-foreground sm:px-8"

function AudienceTheaterQuestionStrip({ block }: { block: QuestionBlock }) {
  const html = slideMarkdownToSafeHtml(block.prompt)

  return (
    <div
      className={cn(
        "flex shrink-0 flex-col items-center justify-center overflow-y-auto bg-primary",
        /* Slightly shorter band to give answer tiles more vertical room. */
        "min-h-[min(40vh,44%)] py-5 sm:min-h-[min(36vh,40%)] sm:py-6 md:py-7",
        "text-primary-foreground"
      )}
    >
      {block.kicker ? (
        <p className="mb-3 text-center text-xs font-semibold tracking-[0.22em] text-primary-foreground/85 uppercase sm:mb-4 sm:text-sm">
          {block.kicker}
        </p>
      ) : null}
      <div
        className={theaterPromptProseClass}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  )
}

function AudienceQuestionRevealFeedback({
  isCorrect,
  hasAnswered,
  correctRow,
}: {
  isCorrect: boolean
  hasAnswered: boolean
  correctRow: QuestionOptionOrderRow | null
}) {
  const toneClass = hasAnswered
    ? isCorrect
      ? "bg-emerald-500/12 text-emerald-950 dark:bg-emerald-500/20 dark:text-emerald-50"
      : "bg-red-500/12 text-red-950 dark:bg-red-500/20 dark:text-red-50"
    : "bg-card text-foreground"

  const title = hasAnswered
    ? isCorrect
      ? "Correct!"
      : "Not quite!"
    : "Time's up!"
  const subtitle = hasAnswered
    ? isCorrect
      ? "Great job! That's the correct answer."
      : "Don't sweat it, you'll get the next one!"
    : "You missed this one, but here's the correct answer."

  return (
    <div
      className={cn(
        "flex min-h-0 flex-1 flex-col items-center justify-center px-6 py-8",
        toneClass
      )}
    >
      <div className="w-full max-w-2xl space-y-5 text-center">
        <p className="text-3xl font-bold sm:text-4xl">{title}</p>
        {hasAnswered && isCorrect ? (
          <p className="text-lg font-bold text-emerald-600 dark:text-emerald-400">
            +20 PlayPoints Bonus!
          </p>
        ) : null}
        <p className="text-base leading-relaxed opacity-90 sm:text-lg">
          {subtitle}
        </p>
        <div className="mx-auto w-full max-w-xl rounded-none border border-current/25 bg-background/80 px-5 py-4 text-left text-foreground dark:bg-background/50">
          <p className="mb-2 text-xs font-semibold tracking-[0.14em] text-muted-foreground uppercase">
            Correct option
          </p>
          {correctRow ? (
            <div className="text-lg leading-relaxed font-medium">
              <InlineMd
                markdown={correctRow.text}
                className="[&_p]:mb-0 [&_p]:inline"
              />
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">
              No correct option configured.
            </p>
          )}
        </div>
      </div>
    </div>
  )
}

type QuestionSlideCardProps = {
  block: QuestionBlock
  variant: QuestionSlideVariant
  state: QuestionCardState
  resultsVisible?: boolean
  layout?: QuestionSlideLayout
  counts: number[]
  answeredCount: number
  viewerCount?: number
  myAnswer: number | null
  audienceAccountId?: string
  /** When set, that option is omitted from the audience answer grid (e.g. 1/4 power-up). */
  audienceHideCanonicalOptionIndex?: number | null
  onSubmit?: (canonicalIndex: number) => void
  submitPending?: boolean
  submitError?: string | null
  accountReady?: boolean
  onStart?: () => void
  onStop?: () => void
  /** Presenter overlay only: CTA after reveal to advance (e.g. battle royale next round). */
  onPresenterNextQuestion?: () => void
  presenterNextQuestionLabel?: string
}

export function QuestionSlideCard({
  block,
  variant,
  state,
  resultsVisible,
  layout = "card",
  counts,
  answeredCount,
  viewerCount,
  myAnswer,
  audienceAccountId,
  audienceHideCanonicalOptionIndex,
  onSubmit,
  submitPending,
  submitError,
  accountReady = true,
  onStart,
  onStop,
  onPresenterNextQuestion,
  presenterNextQuestionLabel = "Next question",
}: QuestionSlideCardProps) {
  void onStart
  void onStop
  const overlay = layout === "overlay"
  const audienceTheater = overlay && variant === "audience"
  const isPresenterOverlay = overlay && variant === "presenter"
  const articleRef = useRef<HTMLElement>(null)
  const orderedRows = useMemo(
    () => shuffledQuestionRows(block, audienceAccountId, variant),
    [audienceAccountId, block, variant]
  )
  const questionMarkdownKey = useMemo(
    () =>
      JSON.stringify([
        block.prompt,
        ...orderedRows.map((row) => row.text),
        variant,
        state,
        resultsVisible ?? null,
        myAnswer ?? null,
      ]),
    [block.prompt, myAnswer, orderedRows, resultsVisible, state, variant]
  )
  void questionMarkdownKey

  const audienceAnswerRows = useMemo(() => {
    if (
      audienceHideCanonicalOptionIndex == null ||
      audienceHideCanonicalOptionIndex < 0
    ) {
      return orderedRows
    }
    return orderedRows.filter(
      (row) => row.canonicalIndex !== audienceHideCanonicalOptionIndex
    )
  }, [audienceHideCanonicalOptionIndex, orderedRows])

  const showPreview = variant === "preview"
  const showIdle = variant !== "preview" && state === "idle"
  const showAudienceSelection =
    variant === "audience" && state === "open" && myAnswer == null
  const showAudienceSubmitted =
    variant === "audience" && state === "open" && myAnswer != null
  const showResults = resultsVisible ?? state === "revealed"
  const showPresenterQuestion =
    variant === "presenter" && (state === "idle" || state === "open")
  const showPresenterOpen = variant === "presenter" && state === "open"
  const hideOptionRowsUntilReveal =
    overlay && variant === "presenter" && !showResults
  const totalAnswers = counts.reduce((sum, count) => sum + count, 0)
  const myRow =
    orderedRows.find((row) => row.canonicalIndex === myAnswer) ?? null
  const correctRow = orderedRows.find((row) => row.isCorrect) ?? null
  const revealedHasAnswer = myAnswer != null
  const revealedIsCorrect =
    myAnswer != null && block.options[myAnswer]?.isCorrect === true

  const canSubmit = Boolean(onSubmit) && accountReady && !submitPending

  if (audienceTheater) {
    const gridCols = audienceGridColsClass(audienceAnswerRows.length)
    const submitDisabled = !canSubmit

    return (
      <article ref={articleRef} className="flex h-full min-h-0 w-full flex-col">
        {showIdle ? (
          <div className="flex min-h-0 flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
            <p className="text-2xl font-bold text-foreground">Get ready!</p>
            <p className="max-w-sm text-base leading-relaxed text-muted-foreground">
              The next question is coming right up. Eyes on the screen!
            </p>
          </div>
        ) : null}

        {showAudienceSubmitted ? (
          <div className="flex min-h-0 flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
            <p className="text-2xl font-bold text-foreground">
              Got your answer!
            </p>
            <div className="inline-flex items-center rounded-md border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-sm font-bold text-amber-600 dark:border-amber-400/20 dark:bg-amber-400/10 dark:text-amber-400">
              +10 PlayPoints
            </div>
            <p className="max-w-sm text-base leading-relaxed text-muted-foreground">
              Hang tight! We&apos;ll reveal the results once everyone has
              answered.
            </p>
            {myRow ? (
              <div className="w-full max-w-md rounded-none border border-border/80 bg-card/80 px-5 py-4 text-left">
                <p className="mb-2 text-xs font-semibold tracking-[0.14em] text-muted-foreground uppercase">
                  Your choice
                </p>
                <div className="text-lg leading-relaxed font-medium text-foreground">
                  <InlineMd
                    markdown={myRow.text}
                    className="[&_p]:mb-0 [&_p]:inline"
                  />
                </div>
              </div>
            ) : null}
          </div>
        ) : null}

        {showAudienceSelection ? (
          <>
            <AudienceTheaterQuestionStrip block={block} />
            <fieldset
              className={cn("grid min-h-0 flex-1 auto-rows-fr gap-0", gridCols)}
            >
              <legend className="sr-only">Question options — pick one</legend>
              {audienceAnswerRows.map((row, displayIndex) => {
                const tileClass = audienceOptionTileClass()
                const spanThird =
                  audienceAnswerRows.length === 3 && displayIndex === 2
                    ? "col-span-2"
                    : ""
                return (
                  <button
                    key={row.canonicalIndex}
                    type="button"
                    disabled={submitDisabled}
                    aria-label={`Answer with option ${displayIndex + 1}`}
                    className={cn(
                      "flex min-h-0 flex-col items-center justify-center rounded-none border border-foreground/25 px-3 py-4 text-center text-base leading-snug font-medium transition-[opacity,transform,filter] motion-reduce:transition-none sm:px-4 sm:py-5 sm:text-base",
                      spanThird,
                      tileClass,
                      submitDisabled && "cursor-not-allowed opacity-60",
                      !submitDisabled &&
                        "cursor-pointer hover:brightness-105 active:scale-[0.99] motion-reduce:active:scale-100"
                    )}
                    onClick={() => {
                      if (submitDisabled || !onSubmit) return
                      onSubmit(row.canonicalIndex)
                    }}
                  >
                    <span
                      className="line-clamp-6 wrap-anywhere"
                      data-question-option-text
                    >
                      <InlineMd
                        markdown={row.text}
                        className="[&_p]:mb-0 [&_p]:inline"
                      />
                    </span>
                  </button>
                )
              })}
            </fieldset>
          </>
        ) : null}

        {showResults ? (
          <AudienceQuestionRevealFeedback
            isCorrect={revealedIsCorrect}
            hasAnswered={revealedHasAnswer}
            correctRow={correctRow}
          />
        ) : null}

        {submitError ? (
          <p
            role="alert"
            aria-live="assertive"
            className="shrink-0 px-3 pb-2 text-center text-sm text-destructive sm:px-4"
          >
            {submitError}
          </p>
        ) : null}
      </article>
    )
  }

  return (
    <article
      ref={articleRef}
      className={cn(
        "w-full",
        isPresenterOverlay
          ? "max-w-none px-0 py-0"
          : overlay
            ? "max-w-lg px-0 py-0"
            : "max-w-4xl rounded-none border border-border/80 bg-card/40 px-4 py-4"
      )}
    >
      {isPresenterOverlay ? null : (
        <div className={cn("flex items-start justify-between gap-3")}>
          <div className="min-w-0 space-y-2">
            <p className="text-[11px] font-semibold tracking-[0.2em] text-muted-foreground uppercase">
              Question
            </p>
            {block.kicker ? (
              <p className="text-[11px] font-semibold tracking-[0.16em] text-muted-foreground/90 uppercase">
                {block.kicker}
              </p>
            ) : null}
          </div>
          {variant === "presenter" && overlay ? (
            showPresenterOpen ? (
              <div className="flex items-center gap-3">
                <div className="flex flex-col items-end gap-1.5 text-[11px] text-muted-foreground">
                  {viewerCount !== undefined && viewerCount > 0 ? (
                    <>
                      <div className="flex items-center gap-2">
                        <span className="font-semibold tabular-nums">
                          {answeredCount} / {viewerCount} responses
                        </span>
                        <div className="flex h-1.5 w-16 overflow-hidden rounded-sm bg-border shadow-inner">
                          <div
                            className="h-full bg-primary transition-all duration-300"
                            style={{
                              width: `${Math.min(100, (answeredCount / viewerCount) * 100)}%`,
                            }}
                          />
                        </div>
                      </div>
                    </>
                  ) : (
                    <span className="font-semibold tabular-nums">
                      {answeredCount} responses
                    </span>
                  )}
                </div>
              </div>
            ) : state === "revealed" ? (
              <span className="text-xs text-muted-foreground">
                {showResults ? "Final results" : "Question closed"}
              </span>
            ) : null
          ) : null}
        </div>
      )}

      {showPreview || showResults || showPresenterQuestion ? (
        <div
          className={cn(
            isPresenterOverlay ? "space-y-6 md:space-y-8" : "space-y-3"
          )}
        >
          <div
            className={cn(
              isPresenterOverlay &&
                "mx-auto flex w-full max-w-4xl flex-col items-center text-center"
            )}
          >
            {isPresenterOverlay && block.kicker ? (
              <p className="mb-5 font-sans text-xs font-semibold tracking-[0.22em] text-muted-foreground uppercase md:mb-6 md:text-sm">
                {block.kicker}
              </p>
            ) : null}
            <div
              className={cn(
                "leading-relaxed",
                isPresenterOverlay
                  ? "w-full text-center font-display text-4xl leading-[1.05] font-medium tracking-[-0.03em] text-balance sm:text-5xl lg:text-6xl [&_.prose]:text-foreground"
                  : overlay
                    ? "font-display text-2xl font-medium tracking-[-0.02em] md:text-3xl [&_.prose]:text-foreground"
                    : "text-sm"
              )}
            >
              <div
                className={cn(
                  "question-overlay-prompt max-w-none",
                  isPresenterOverlay &&
                    "question-overlay-prompt-center text-center",
                  !overlay && "text-sm leading-relaxed"
                )}
                dangerouslySetInnerHTML={{
                  __html: slideMarkdownToSafeHtml(block.prompt),
                }}
              />
            </div>
            {isPresenterOverlay && showPresenterOpen ? (
              <p className="mt-8 font-sans text-base tracking-normal text-muted-foreground md:mt-10 md:text-lg">
                <span className="font-medium text-foreground tabular-nums">
                  {viewerCount !== undefined && viewerCount > 0
                    ? `${answeredCount} / ${viewerCount}`
                    : answeredCount}
                </span>
                {answeredCount === 1 ? " answer" : " answers"}
              </p>
            ) : null}
            {isPresenterOverlay && showIdle ? (
              <p className="mt-8 max-w-md font-sans text-sm leading-relaxed tracking-normal text-muted-foreground md:mt-10 md:text-base">
                Use Launch Question in the top bar when you want the audience to
                participate.
              </p>
            ) : null}
          </div>

          {hideOptionRowsUntilReveal ? null : (
            <ul
              aria-label={showResults ? "Question results" : "Question options"}
              className={cn(
                isPresenterOverlay
                  ? "mx-auto mb-10 w-full max-w-4xl space-y-4 text-left md:space-y-5"
                  : overlay
                    ? "mb-8 space-y-3"
                    : "mb-4 space-y-3"
              )}
            >
              {orderedRows.map((row, displayIndex) => {
                const count = counts[row.canonicalIndex] ?? 0
                const myPick = myAnswer === row.canonicalIndex
                return (
                  <li key={row.canonicalIndex}>
                    {showResults ? (
                      <QuestionResultsRow
                        indexLabel={displayIndex + 1}
                        row={row}
                        count={count}
                        totalAnswers={totalAnswers}
                        myPick={myPick}
                      />
                    ) : overlay ? (
                      <div
                        className={cn(
                          "relative overflow-hidden border bg-card",
                          isPresenterOverlay
                            ? "rounded-md border-border/70 px-6 py-5 shadow-sm md:px-7 md:py-6"
                            : "rounded-none border-border/90"
                        )}
                      >
                        <div
                          className={cn(
                            "relative z-10 flex gap-4",
                            isPresenterOverlay
                              ? "items-center"
                              : "gap-3 px-4 py-4"
                          )}
                        >
                          <span
                            className={cn(
                              "shrink-0 text-center tabular-nums",
                              isPresenterOverlay
                                ? "flex size-9 items-center justify-center rounded-md border border-border/70 bg-muted/50 text-sm font-bold text-muted-foreground md:size-11 md:text-base"
                                : "mt-1 w-4 text-xs font-medium text-muted-foreground"
                            )}
                          >
                            {displayIndex + 1}
                          </span>
                          <div className="min-w-0 flex-1">
                            <div
                              className={cn(
                                "leading-snug",
                                isPresenterOverlay
                                  ? "text-lg font-medium md:text-2xl"
                                  : "text-base"
                              )}
                              data-question-option-text
                            >
                              <InlineMd
                                markdown={row.text}
                                className="[&_p]:mb-0 [&_p]:inline"
                              />
                            </div>
                          </div>
                          <span
                            className={cn(
                              "shrink-0 text-muted-foreground tabular-nums",
                              isPresenterOverlay
                                ? "text-lg font-bold md:text-xl"
                                : "text-sm"
                            )}
                          >
                            {formatPercent(0)}
                          </span>
                        </div>
                      </div>
                    ) : (
                      <div className="rounded-none border border-border/90 bg-card/70 px-4 py-4">
                        <p className="mb-2 text-xs font-medium tracking-[0.12em] text-muted-foreground uppercase">
                          Answer {displayIndex + 1}
                        </p>
                        <div
                          className="text-base leading-snug"
                          data-question-option-text
                        >
                          <InlineMd
                            markdown={row.text}
                            className="[&_p]:mb-0 [&_p]:inline"
                          />
                        </div>
                      </div>
                    )}
                  </li>
                )
              })}
            </ul>
          )}
        </div>
      ) : null}

      {showIdle && variant === "presenter" && !isPresenterOverlay ? (
        <p
          className={cn(
            "text-muted-foreground",
            overlay ? "text-center text-xs" : "mb-2 text-xs"
          )}
        >
          Use Launch Question in the top bar when you want the audience to
          participate.
        </p>
      ) : null}

      {showPresenterOpen && !isPresenterOverlay ? (
        <p
          className={cn(
            "text-muted-foreground",
            overlay ? "text-center text-xs" : "mb-2 text-xs"
          )}
        >
          End the question to reveal results and the correct answer.
        </p>
      ) : null}

      {variant === "preview" ? (
        <p
          className={cn(
            "text-muted-foreground",
            overlay ? "text-center text-xs" : "mb-2 text-xs"
          )}
        >
          Preview — start the question live to let the audience answer.
        </p>
      ) : null}

      {showResults ? (
        <div
          className={cn(
            "flex flex-wrap items-center gap-2 text-muted-foreground",
            isPresenterOverlay
              ? "mx-auto mt-8 w-full max-w-4xl justify-center text-sm md:text-base"
              : "text-xs",
            overlay && !isPresenterOverlay && "justify-between"
          )}
        >
          {isPresenterOverlay ? (
            <span className="inline-flex items-center gap-2.5">
              <span className="font-bold text-foreground tabular-nums">
                {viewerCount !== undefined && viewerCount > 0
                  ? `${answeredCount} / ${viewerCount}`
                  : `${answeredCount}`}
              </span>
              {answeredCount === 1 ? "answer" : "answers"}
            </span>
          ) : (
            <span>
              {viewerCount !== undefined && viewerCount > 0
                ? `${answeredCount} / ${viewerCount} responses`
                : `${answeredCount} responses`}
            </span>
          )}
        </div>
      ) : null}

      {variant === "presenter" &&
      overlay &&
      showResults &&
      onPresenterNextQuestion ? (
        <div
          className={cn("mt-6 flex w-full", overlay ? "justify-center" : "")}
        >
          <Button
            type="button"
            variant="default"
            size="lg"
            className={cn(
              isPresenterOverlay
                ? "px-10 py-6 text-lg font-bold shadow-lg"
                : overlay && "rounded-none px-8"
            )}
            onClick={onPresenterNextQuestion}
          >
            {presenterNextQuestionLabel}
          </Button>
        </div>
      ) : null}

      {submitError ? (
        <p
          role="alert"
          aria-live="assertive"
          className={cn("text-sm text-destructive", overlay && "text-center")}
        >
          {submitError}
        </p>
      ) : null}
    </article>
  )
}
