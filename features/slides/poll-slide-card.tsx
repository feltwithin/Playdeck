"use client"

import { useMemo, useRef, useState } from "react"

import type { PollBlock } from "@/features/decks/parse-slide-poll"
import { slideMarkdownToSafeHtml } from "@/features/decks/render-slide-markdown"
import { Button, cn } from "@/design-system"
import { Check, Trophy } from "@react-zero-ui/icon-sprite"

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

export type PollSlideVariant = "preview" | "audience" | "presenter"

export type PollSlideLayout = "card" | "overlay"

type OverlayOptionMode = "selecting" | "results"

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
      data-tone={
        mode === "selecting"
          ? selected
            ? "selected"
            : undefined
          : isWinner && large
            ? "correct"
            : myPick
              ? "selected"
              : undefined
      }
      className={cn(
        "answer-tile",
        large && "rounded-[1.25rem]",
        mode === "selecting" &&
          "has-focus-visible:ring-4 has-focus-visible:ring-ring/30"
      )}
    >
      {mode === "selecting" ? (
        <label
          htmlFor={id}
          className={cn(
            "flex cursor-pointer items-center gap-4",
            large ? "px-6 py-5 md:px-7 md:py-6" : "gap-3 px-4 py-3.5"
          )}
        >
          <input
            type="radio"
            id={id}
            name={name}
            checked={selected}
            onChange={onSelect}
            className="peer sr-only"
          />
          <span className="answer-key">{optionIndex + 1}</span>
          <div
            className={cn(
              "min-w-0 flex-1 leading-snug",
              large ? "text-lg font-bold md:text-2xl" : "text-base font-medium"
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
          className={cn(
            "relative",
            large ? "px-5 py-5 md:px-7 md:py-6" : "px-4 py-3.5"
          )}
        >
          <div
            aria-hidden
            className="answer-tile-fill"
            style={{ width: `${(frac * 100).toFixed(1)}%` }}
          />
          <div
            className={cn(
              "relative flex items-center",
              large ? "gap-4 md:gap-5" : "gap-3"
            )}
          >
            <span
              className={cn(
                "answer-key",
                large && "size-9 md:size-11 md:text-base"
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
                <span className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-success px-3 py-1 text-xs font-extrabold text-success-foreground">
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
  const showPollLocked = canVote && myVote != null && !pollClosed
  const showVoteButton = showPollRadios && selected != null
  const overlay = layout === "overlay"
  const maxCount = counts.length > 0 ? Math.max(...counts) : 0
  const overlayMode: OverlayOptionMode = showPollRadios
    ? "selecting"
    : "results"

  void onClosePoll

  // Keep full-screen takeover for missed; voting + locked + results use the
  // single compact centered card below.
  if (overlay && variant === "audience") {
    const showMissed = myVote == null && pollClosed
    if (showMissed) {
      return (
        <article className="flex h-full min-h-0 w-full flex-col">
          <div className="flex min-h-0 flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
            <p className="text-2xl font-bold text-foreground">
              Time&apos;s up!
            </p>
            <p className="max-w-sm text-base leading-relaxed text-muted-foreground">
              You missed this poll, but you can still check out the results on
              the main screen!
            </p>
          </div>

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
  }

  void viewerCount
  return (
    <article
      className={cn(
        "w-full",
        overlay
          ? "m-auto max-w-2xl px-0 py-0"
          : "max-w-4xl rounded-2xl border-2 border-border bg-card px-4 py-4"
      )}
    >
      {overlay ? (
        <div className="flex flex-col items-center gap-2 text-center">
          <p className="inline-flex h-7 items-center rounded-full bg-warning-soft px-3 text-xs font-extrabold text-warning-foreground">
            Live poll
          </p>
        </div>
      ) : (
        <div className={cn("flex items-start justify-between gap-3")}>
          <p className="inline-flex h-7 items-center rounded-full bg-warning-soft px-3 text-xs font-extrabold text-warning-foreground">
            Live poll
          </p>
        </div>
      )}

      <div
        className={cn(
          "mx-auto flex w-full flex-col items-center",
          overlay ? "mt-4 max-w-2xl space-y-6" : "mt-2 space-y-3"
        )}
      >
        <div className="flex w-full flex-col items-center text-center">
          <div
            className={cn(
              "w-full text-center text-balance",
              overlay
                ? "font-display text-2xl font-bold tracking-[-0.02em] md:text-3xl"
                : "text-sm leading-relaxed"
            )}
          >
            <div
              ref={promptRef}
              className={cn(
                "prose prose-invert prose-p:leading-relaxed w-full max-w-none text-center",
                overlay &&
                  "poll-overlay-prompt prose-p:text-2xl prose-p:font-bold md:prose-p:text-3xl"
              )}
              dangerouslySetInnerHTML={{
                __html: slideMarkdownToSafeHtml(block.prompt),
              }}
            />
          </div>
        </div>

        {showPollRadios ? (
          <fieldset
            className={cn("w-full text-left", overlay ? "mb-8" : "mb-4")}
          >
            <legend className="sr-only">Poll options — pick one</legend>
            <ul className="space-y-3 text-left">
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
                        large={false}
                        count={n}
                      />
                    ) : (
                      <div
                        data-tone={selected === i ? "selected" : undefined}
                        className="answer-tile rounded-xl"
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
                            className="mt-0.5 size-4 shrink-0 accent-(--brand)"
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
        ) : showPollLocked ? (
          <ul
            aria-label="Your vote is locked in"
            className={cn(
              "w-full space-y-3 text-left",
              overlay ? "mb-8" : "mb-4"
            )}
          >
            {block.options.map((opt, i) => {
              const isMyPick = myVote === i
              return (
                <li key={i}>
                  <div
                    aria-current={isMyPick ? "true" : undefined}
                    aria-label={`Option ${i + 1}${isMyPick ? " — your choice" : ""}`}
                    data-poll-locked-option={isMyPick ? "active" : "inactive"}
                    data-tone={isMyPick ? "selected" : "muted"}
                    className={cn("answer-tile", !overlay && "rounded-xl")}
                  >
                    <div
                      className={cn(overlay ? "px-4 py-3.5" : "px-3 py-2.5")}
                    >
                      <div className="flex items-center gap-3">
                        <span className="answer-key">{i + 1}</span>
                        <div
                          className={cn(
                            "min-w-0 flex-1 leading-snug font-medium",
                            overlay ? "text-base" : "text-sm",
                            isMyPick && "font-bold"
                          )}
                        >
                          <InlineMd
                            markdown={opt}
                            className="[&_p]:mb-0 [&_p]:inline"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
              )
            })}
          </ul>
        ) : (
          <ul
            aria-label="Poll results"
            className={cn(
              "w-full space-y-3 text-left",
              overlay ? "mb-8" : "mb-4"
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
                      large={false}
                      count={n}
                    />
                  ) : (
                    <div
                      data-tone={
                        isWinner ? "correct" : myPick ? "selected" : undefined
                      }
                      className="answer-tile rounded-xl px-3 py-2.5"
                    >
                      <div
                        aria-hidden
                        className="answer-tile-fill"
                        style={{ width: `${(frac * 100).toFixed(1)}%` }}
                      />
                      <div className="relative flex items-start gap-2 text-sm">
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
          Draft preview. Results show during the live session.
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
            size={overlay ? "lg" : "sm"}
            pending={votePending}
            disabled={!voteAccountReady || onVote == null}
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
