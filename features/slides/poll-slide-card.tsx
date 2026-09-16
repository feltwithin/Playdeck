"use client"

import { useMemo, useRef, useState, type CSSProperties } from "react"

import type { PollBlock } from "@/features/decks/parse-slide-poll"
import { slideMarkdownToSafeHtml } from "@/features/decks/render-slide-markdown"
import { Button, cn } from "@/design-system"
import { Check, Trophy } from "lucide-react"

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

function formatPollPercent(frac: number): string {
  if (frac <= 0) return "0%"
  return `${(frac * 100).toFixed(1)}%`
}

/**
 * Random vote shares for preview mockups; always sums to 1 (100%).
 * Uses uniform random weights then normalizes (avoids Dirichlet edge cases).
 */
function randomVoteSharesSummingToOne(optionCount: number): number[] {
  if (optionCount <= 0) return []
  const raw = Array.from({ length: optionCount }, () => Math.random())
  const sum = raw.reduce((a, b) => a + b, 0)
  if (sum <= 0)
    return Array.from({ length: optionCount }, () => 1 / optionCount)
  return raw.map((x) => x / sum)
}

/** Vote share from real counts, or preview-only fake shares; live modes show 0% until votes exist. */
function pollFraction(
  counts: readonly number[],
  index: number,
  totalVotes: number,
  variant: PollSlideVariant,
  optionCount: number,
  previewShares: readonly number[] | null
): number {
  if (totalVotes > 0) return (counts[index] ?? 0) / totalVotes
  if (optionCount <= 0) return 0
  if (
    variant === "preview" &&
    previewShares != null &&
    previewShares.length === optionCount
  ) {
    return previewShares[index] ?? 0
  }
  return 0
}

function ratioGradientStyle(frac: number): CSSProperties {
  const pct = `${(frac * 100).toFixed(1)}%`
  return {
    background: `linear-gradient(to right, color-mix(in srgb, var(--primary) 15%, transparent) ${pct}, transparent ${pct})`,
  }
}

export type PollSlideVariant = "preview" | "audience" | "presenter"

export type PollSlideLayout = "card" | "overlay"

type OverlayOptionMode = "selecting" | "results"

function audienceGridColsClass(optionCount: number): string {
  return optionCount >= 5 ? "grid-cols-3" : "grid-cols-2"
}

const theaterPromptProseClass =
  "question-theater-prompt font-display w-full max-w-none px-5 text-center tracking-[-0.02em] text-primary-foreground sm:px-8"

function AudienceTheaterPollPrompt({ block }: { block: PollBlock }) {
  const html = slideMarkdownToSafeHtml(block.prompt)
  const containerRef = useRef<HTMLDivElement>(null)

  return (
    <div
      className={cn(
        "flex shrink-0 flex-col items-center justify-center overflow-y-auto bg-primary",
        "min-h-[min(40vh,44%)] py-5 sm:min-h-[min(36vh,40%)] sm:py-6 md:py-7",
        "text-primary-foreground"
      )}
    >
      <div
        ref={containerRef}
        className={theaterPromptProseClass}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  )
}

function OverlayPollOptionRow({
  id,
  name,
  optionMarkdown,
  optionIndex,
  mode,
  selected,
  onSelect,
  frac,
  isWinner,
  myPick,
  large = false,
  count,
}: {
  id: string
  name: string
  optionMarkdown: string
  optionIndex: number
  mode: OverlayOptionMode
  selected: boolean
  onSelect: () => void
  frac: number
  isWinner: boolean
  myPick: boolean
  large?: boolean
  count?: number
}) {
  return (
    <div
      className={cn(
        "overflow-hidden border transition-all duration-500 motion-reduce:animate-none motion-reduce:transition-none",
        large ? "rounded-md border-2" : "rounded-md border-border/90",
        mode === "selecting" &&
          "bg-card hover:border-ring/50 hover:bg-muted/25",
        mode === "selecting" &&
          selected &&
          "border-primary bg-muted/20 ring-2 ring-primary/35",
        mode === "results" && !large && "bg-card",
        mode === "results" &&
          large &&
          (isWinner
            ? "scale-[1.01] border-primary/60 bg-primary/[0.08] shadow-[0_12px_40px_-12px_var(--primary)]"
            : "border-border/70 bg-card opacity-90"),
        mode === "results" && myPick && "ring-2 ring-primary/40"
      )}
    >
      {mode === "selecting" ? (
        <label
          htmlFor={id}
          className={cn(
            "flex cursor-pointer gap-4",
            large ? "px-6 py-5 md:px-7 md:py-6" : "gap-3 px-4 py-4"
          )}
        >
          <input
            type="radio"
            id={id}
            name={name}
            checked={selected}
            onChange={onSelect}
            className="mt-1 size-4 shrink-0 accent-primary"
          />
          <div
            className={cn(
              "min-w-0 flex-1 leading-snug",
              large ? "text-lg font-medium md:text-2xl" : "text-base"
            )}
          >
            <InlineMd
              markdown={optionMarkdown}
              className="[&_p]:mb-0 [&_p]:inline"
            />
          </div>
        </label>
      ) : (
        <div
          className={cn(large ? "px-5 py-5 md:px-7 md:py-6" : "px-4 py-4")}
          style={ratioGradientStyle(frac)}
        >
          <div
            className={cn(
              "flex",
              large ? "items-center gap-4 md:gap-5" : "gap-3"
            )}
          >
            <span
              className={cn(
                "shrink-0 text-center tabular-nums",
                large
                  ? isWinner
                    ? "flex size-9 items-center justify-center rounded-md bg-primary text-white shadow-lg md:size-11"
                    : "flex size-9 items-center justify-center rounded-md border border-border/70 bg-background/80 text-sm font-bold text-muted-foreground md:size-11 md:text-base"
                  : "mt-1 w-4 text-xs font-medium text-muted-foreground",
                !large && isWinner && "font-semibold text-foreground"
              )}
            >
              {large && isWinner ? (
                <Trophy
                  className="size-4 md:size-5"
                  aria-label="Leading option"
                />
              ) : (
                optionIndex + 1
              )}
            </span>
            <div className="min-w-0 flex-1">
              <div
                className={cn(
                  "leading-snug",
                  large
                    ? isWinner
                      ? "text-lg font-bold text-foreground md:text-2xl"
                      : "text-lg font-medium text-foreground/90 md:text-2xl"
                    : "text-base leading-snug",
                  !large && isWinner && "font-semibold"
                )}
              >
                <InlineMd
                  markdown={optionMarkdown}
                  className="[&_p]:mb-0 [&_p]:inline"
                />
              </div>
              {large && isWinner ? (
                <span className="mt-2 inline-flex items-center gap-1.5 rounded-md bg-primary px-3 py-1 text-xs font-bold tracking-[0.12em] text-primary-foreground uppercase shadow-sm">
                  <Check className="size-3.5" />
                  Leading
                </span>
              ) : null}
            </div>
            <span
              className={cn(
                "flex shrink-0 flex-col items-end gap-1 self-start tabular-nums",
                !large && "text-sm text-muted-foreground",
                !large && isWinner && "font-semibold text-foreground"
              )}
            >
              <span
                className={
                  large
                    ? isWinner
                      ? "text-2xl font-black text-foreground md:text-3xl"
                      : "text-xl font-bold text-muted-foreground md:text-2xl"
                    : undefined
                }
              >
                {formatPollPercent(frac)}
              </span>
              {large && count !== undefined ? (
                <span className="text-xs text-muted-foreground md:text-sm">
                  {count} {count === 1 ? "vote" : "votes"}
                </span>
              ) : null}
            </span>
          </div>
        </div>
      )}
    </div>
  )
}

export function PollSlideCard({
  block,
  variant,
  layout = "card",
  counts,
  myVote,
  name,
  onVote,
  voteError,
  votePending,
  voteAccountReady = true,
  pollClosed = false,
  viewerCount,
  onClosePoll,
}: {
  block: PollBlock
  variant: PollSlideVariant
  layout?: PollSlideLayout
  counts: number[]
  myVote: number | null
  name: string
  onVote?: (optionIndex: number) => void
  voteError?: string | null
  votePending?: boolean
  /** When false, submit is disabled (e.g. account still loading). */
  voteAccountReady?: boolean
  pollClosed?: boolean
  viewerCount?: number
  onClosePoll?: () => void
}) {
  const [selected, setSelected] = useState<number | null>(null)
  const totalVotes = counts.reduce((a, b) => a + b, 0)
  const promptRef = useRef<HTMLDivElement>(null)
  const previewShares = useMemo(
    () => {
      if (variant !== "preview") return null
      return randomVoteSharesSummingToOne(block.options.length)
    },
    // block.pollKey encodes prompt/title/options; length alone misses prompt-only edits
    // eslint-disable-next-line react-hooks/exhaustive-deps -- need pollKey + variant, not block.options.length
    [variant, block.pollKey]
  )
  const canVote = variant === "audience"
  const showPollRadios = canVote && myVote == null && !pollClosed
  const showVoteButton = showPollRadios && selected != null
  const overlay = layout === "overlay"
  const audienceTheater = overlay && variant === "audience"
  const isPresenterOverlay = overlay && variant === "presenter"
  const maxCount = counts.length > 0 ? Math.max(...counts) : 0
  const overlayMode: OverlayOptionMode = showPollRadios
    ? "selecting"
    : "results"

  void onClosePoll

  if (audienceTheater) {
    const orderedOptions = block.options.map((opt, index) => ({ opt, index }))
    const showAudienceSelection = myVote == null && !pollClosed
    const showAudienceSubmitted = myVote != null
    const showMissed = myVote == null && pollClosed
    const gridCols = audienceGridColsClass(orderedOptions.length)
    const submitDisabled = votePending || !voteAccountReady || !onVote
    const myOption = myVote != null ? block.options[myVote] : null

    return (
      <article className="flex h-full min-h-0 w-full flex-col">
        {showAudienceSubmitted ? (
          <div className="flex min-h-0 flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
            <p className="text-2xl font-bold text-foreground">Got your vote!</p>
            <div className="inline-flex items-center rounded-md border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-sm font-bold text-amber-600 dark:border-amber-400/20 dark:bg-amber-400/10 dark:text-amber-400">
              +10 PlayPoints
            </div>
            <p className="max-w-sm text-base leading-relaxed text-muted-foreground">
              {pollClosed
                ? "The poll has ended. Check out the results on the main screen!"
                : "Hang tight! We'll show the results as soon as everyone finishes."}
            </p>
            {myOption ? (
              <div className="w-full max-w-md rounded-none border border-border/80 bg-card/80 px-5 py-4 text-left">
                <p className="mb-2 text-xs font-semibold tracking-[0.14em] text-muted-foreground uppercase">
                  Your choice
                </p>
                <div className="text-lg leading-relaxed font-medium text-foreground">
                  <InlineMd
                    markdown={myOption}
                    className="[&_p]:mb-0 [&_p]:inline"
                  />
                </div>
              </div>
            ) : null}
          </div>
        ) : null}

        {showAudienceSelection ? (
          <>
            <AudienceTheaterPollPrompt block={block} />
            <fieldset
              className={cn("grid min-h-0 flex-1 auto-rows-fr gap-0", gridCols)}
            >
              <legend className="sr-only">Poll options — pick one</legend>
              {orderedOptions.map(({ opt, index }, displayIndex) => {
                const spanThird =
                  orderedOptions.length === 3 && displayIndex === 2
                    ? "col-span-2"
                    : ""
                return (
                  <button
                    key={index}
                    type="button"
                    disabled={submitDisabled}
                    aria-label={`Vote for option ${displayIndex + 1}`}
                    className={cn(
                      "flex min-h-0 flex-col items-center justify-center rounded-none border border-foreground/25 bg-card px-3 py-4 text-center text-base leading-snug font-medium text-foreground transition-[opacity,transform,filter] motion-reduce:transition-none sm:px-4 sm:py-5 sm:text-base",
                      spanThird,
                      submitDisabled && "cursor-not-allowed opacity-60",
                      !submitDisabled &&
                        "cursor-pointer hover:brightness-105 active:scale-[0.99] motion-reduce:active:scale-100"
                    )}
                    onClick={() => {
                      if (submitDisabled || !onVote) return
                      onVote(index)
                    }}
                  >
                    <span
                      className="line-clamp-6 wrap-anywhere"
                      data-question-option-text
                    >
                      <InlineMd
                        markdown={opt}
                        className="[&_p]:mb-0 [&_p]:inline"
                      />
                    </span>
                  </button>
                )
              })}
            </fieldset>
          </>
        ) : null}

        {showMissed ? (
          <div className="flex min-h-0 flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
            <p className="text-2xl font-bold text-foreground">
              Time&apos;s up!
            </p>
            <p className="max-w-sm text-base leading-relaxed text-muted-foreground">
              You missed this poll, but you can still check out the results on
              the main screen!
            </p>
          </div>
        ) : null}

        {voteError ? (
          <p
            role="alert"
            aria-live="assertive"
            className="shrink-0 px-3 pb-2 text-center text-sm text-destructive sm:px-4"
          >
            {voteError}
          </p>
        ) : null}
      </article>
    )
  }

  return (
    <article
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
          <p className="text-[11px] font-semibold tracking-[0.2em] text-muted-foreground uppercase">
            Live Poll
          </p>
          {variant === "presenter" && overlay ? (
            pollClosed ? (
              <div className="flex flex-col items-end gap-0.5 text-xs">
                <span className="text-muted-foreground">Final results</span>
                {viewerCount !== undefined && viewerCount > 0 ? (
                  <span className="text-[10px] text-muted-foreground/70 tabular-nums">
                    {totalVotes} / {viewerCount} responses
                  </span>
                ) : (
                  <span className="text-[10px] text-muted-foreground/70 tabular-nums">
                    {totalVotes} responses
                  </span>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <div className="flex flex-col items-end gap-1.5 text-[11px] text-muted-foreground">
                  {viewerCount !== undefined && viewerCount > 0 ? (
                    <>
                      <div className="flex items-center gap-2">
                        <span className="font-semibold tabular-nums">
                          {totalVotes} / {viewerCount} responses
                        </span>
                        <div className="flex h-1.5 w-16 overflow-hidden rounded-sm bg-border shadow-inner">
                          <div
                            className="h-full bg-primary transition-all duration-300"
                            style={{
                              width: `${Math.min(100, (totalVotes / viewerCount) * 100)}%`,
                            }}
                          />
                        </div>
                      </div>
                    </>
                  ) : (
                    <span className="font-semibold tabular-nums">
                      {totalVotes} responses
                    </span>
                  )}
                </div>
              </div>
            )
          ) : null}
        </div>
      )}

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
              ref={promptRef}
              className={cn(
                "prose prose-invert prose-p:leading-relaxed max-w-none",
                isPresenterOverlay
                  ? "poll-overlay-prompt-center prose-p:text-4xl prose-p:font-medium sm:prose-p:text-5xl lg:prose-p:text-6xl text-center"
                  : overlay &&
                      "poll-overlay-prompt prose-p:text-2xl prose-p:font-medium md:prose-p:text-3xl"
              )}
              dangerouslySetInnerHTML={{
                __html: slideMarkdownToSafeHtml(block.prompt),
              }}
            />
          </div>
          {isPresenterOverlay ? (
            <p className="mt-8 font-sans text-base tracking-normal text-muted-foreground md:mt-10 md:text-lg">
              <span className="font-medium text-foreground tabular-nums">
                {viewerCount !== undefined && viewerCount > 0
                  ? `${totalVotes} / ${viewerCount}`
                  : totalVotes}
              </span>
              {totalVotes === 1 ? " answer" : " answers"}
            </p>
          ) : null}
        </div>

        {showPollRadios ? (
          <fieldset
            className={cn(
              isPresenterOverlay
                ? "mx-auto mb-10 w-full max-w-4xl text-left"
                : overlay
                  ? "mb-8"
                  : "mb-4"
            )}
          >
            <legend className="sr-only">Poll options — pick one</legend>
            <ul
              className={cn(
                isPresenterOverlay
                  ? "space-y-4 text-left md:space-y-5"
                  : overlay
                    ? "space-y-3"
                    : "space-y-3"
              )}
            >
              {block.options.map((opt, i) => {
                const id = `${name}-opt-${i}`
                const n = counts[i] ?? 0
                const optionCount = block.options.length
                const frac = pollFraction(
                  counts,
                  i,
                  totalVotes,
                  variant,
                  optionCount,
                  previewShares
                )
                const isWinner =
                  totalVotes > 0 && n === maxCount && maxCount > 0
                const myPick = variant === "audience" && myVote === i
                return (
                  <li key={i}>
                    {overlay ? (
                      <OverlayPollOptionRow
                        id={id}
                        name={name}
                        optionMarkdown={opt}
                        optionIndex={i}
                        mode={overlayMode}
                        selected={selected === i}
                        onSelect={() => setSelected(i)}
                        frac={frac}
                        isWinner={isWinner}
                        myPick={myPick}
                        large={isPresenterOverlay}
                        count={n}
                      />
                    ) : (
                      <div
                        className={cn(
                          "overflow-hidden rounded-lg border border-border/70 transition-colors motion-reduce:transition-none",
                          "hover:border-ring/50 hover:bg-muted/25",
                          selected === i &&
                            "border-primary bg-muted/20 ring-2 ring-primary/35"
                        )}
                      >
                        <label
                          htmlFor={id}
                          className="flex cursor-pointer items-center gap-2 px-3 py-2.5 text-sm"
                        >
                          <input
                            type="radio"
                            id={id}
                            name={name}
                            checked={selected === i}
                            onChange={() => setSelected(i)}
                            className="mt-0.5 size-4 shrink-0 accent-foreground"
                          />
                          <div className="min-w-0 flex-1">
                            <InlineMd
                              markdown={opt}
                              className="inline [&_p]:mb-0 [&_p]:inline"
                            />
                          </div>
                        </label>
                      </div>
                    )}
                  </li>
                )
              })}
            </ul>
          </fieldset>
        ) : (
          <ul
            aria-label="Poll results"
            className={cn(
              isPresenterOverlay
                ? "mx-auto mb-10 w-full max-w-4xl space-y-4 text-left md:space-y-5"
                : overlay
                  ? "mb-8 space-y-3"
                  : "mb-4 space-y-3"
            )}
          >
            {block.options.map((opt, i) => {
              const id = `${name}-opt-${i}`
              const n = counts[i] ?? 0
              const optionCount = block.options.length
              const frac = pollFraction(
                counts,
                i,
                totalVotes,
                variant,
                optionCount,
                previewShares
              )
              const isWinner = totalVotes > 0 && n === maxCount && maxCount > 0
              const myPick = variant === "audience" && myVote === i
              return (
                <li key={i}>
                  {overlay ? (
                    <OverlayPollOptionRow
                      id={id}
                      name={name}
                      optionMarkdown={opt}
                      optionIndex={i}
                      mode={overlayMode}
                      selected={selected === i}
                      onSelect={() => setSelected(i)}
                      frac={frac}
                      isWinner={isWinner}
                      myPick={myPick}
                      large={isPresenterOverlay}
                      count={n}
                    />
                  ) : (
                    <div
                      className={cn(
                        "overflow-hidden rounded-none border border-border/70 px-3 py-2.5",
                        isWinner && "border-primary/50",
                        myPick && "ring-2 ring-primary/40"
                      )}
                      style={ratioGradientStyle(frac)}
                    >
                      <div className="flex items-start gap-2 text-sm">
                        <span
                          className={cn(
                            "w-5 shrink-0 text-center font-medium text-muted-foreground tabular-nums",
                            isWinner && "text-foreground"
                          )}
                        >
                          {i + 1}
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-2">
                            <InlineMd
                              markdown={opt}
                              className={cn(
                                "inline [&_p]:mb-0 [&_p]:inline",
                                isWinner && "font-semibold"
                              )}
                            />
                            <span
                              className={cn(
                                "shrink-0 text-xs text-muted-foreground tabular-nums",
                                isWinner && "font-semibold text-foreground"
                              )}
                            >
                              {formatPollPercent(frac)}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </li>
              )
            })}
          </ul>
        )}
      </div>

      {variant === "preview" ? (
        <p
          className={cn(
            "text-muted-foreground",
            overlay ? "text-center text-xs" : "mb-2 text-xs"
          )}
        >
          Draft preview — results will be visible during the live session.
        </p>
      ) : null}

      {voteError ? (
        <p
          role="alert"
          aria-live="assertive"
          className={cn("text-sm text-destructive", overlay && "text-center")}
        >
          {voteError}
        </p>
      ) : null}

      {showVoteButton ? (
        <div className="flex justify-end pt-2">
          <Button
            type="button"
            size={overlay ? "default" : "sm"}
            className="rounded-none"
            disabled={votePending || !voteAccountReady || onVote == null}
            onClick={() => {
              if (selected == null || !onVote) return
              onVote(selected)
            }}
          >
            {votePending
              ? "Casting…"
              : !voteAccountReady
                ? "Connecting…"
                : "Cast vote"}
          </Button>
        </div>
      ) : null}
    </article>
  )
}
