"use client"

import { useMemo, useState, type ReactNode } from "react"
import { Check, X } from "lucide-react"

import {
  INPUT_CORRECT_INDEX,
  type QuestionBlock,
} from "@/features/decks/parse-slide-question"
import { slideMarkdownToSafeHtml } from "@/features/decks/render-slide-markdown"
import {
  expectedAnswerLatex,
  isSingleInput,
  type MathAnswer,
} from "@/features/math-input/answer"
import { LatexMath } from "@/features/math-input/components/latex-math"
import { MathAnswerFields } from "@/features/math-input/components/math-answer-fields"
import { Button, cn } from "@/design-system"

export type QuestionSlideVariant = "preview" | "audience" | "presenter"
export type QuestionSlideLayout = "card" | "overlay"
export type QuestionCardState = "idle" | "open" | "revealed"

type QuestionOptionOrderRow = {
  canonicalIndex: number
  text: string
  isCorrect: boolean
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
  isMyPick,
}: {
  indexLabel: number
  row: QuestionOptionOrderRow
  count: number
  totalAnswers: number
  isMyPick?: boolean
}) {
  const frac = totalAnswers > 0 ? count / totalAnswers : 0
  const isCorrect = row.isCorrect
  const clampedPct = Math.min(100, Math.max(0, frac * 100))
  const fillWidth = clampedPct <= 0 ? "0%" : `${clampedPct.toFixed(1)}%`

  return (
    <div
      data-question-result={isCorrect ? "correct" : "incorrect"}
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(clampedPct)}
      aria-label={`Option ${indexLabel}: ${formatPercent(frac)}`}
      data-tone={isCorrect ? "correct" : isMyPick ? "incorrect" : undefined}
      className="answer-tile"
    >
      <div
        data-question-result-fill
        aria-hidden="true"
        style={{ width: fillWidth }}
        className="answer-tile-fill motion-reduce:transition-none"
      />
      <div className="relative z-10 flex items-center gap-3 px-4 py-3.5">
        <span className="answer-key">
          {isCorrect ? (
            <Check className="size-4" strokeWidth={3} />
          ) : (
            indexLabel
          )}
        </span>
        <div className="min-w-0 flex-1 text-left">
          <div
            className={cn(
              "text-base leading-snug text-foreground",
              isCorrect ? "font-bold" : "font-medium"
            )}
            data-question-option-text
          >
            <InlineMd markdown={row.text} className="[&_p]:mb-0 [&_p]:inline" />
          </div>
        </div>
        <span
          className={cn(
            "shrink-0 text-sm font-bold tabular-nums",
            isCorrect ? "text-foreground" : "text-muted-foreground"
          )}
        >
          {formatPercent(frac)}
        </span>
      </div>
    </div>
  )
}

export type SubmittedTypedAnswer = { latex: string; correct: boolean }

/** Group identical submissions; most common first. */
function groupTypedAnswers(
  answers: readonly SubmittedTypedAnswer[]
): { latex: string; correct: boolean; count: number }[] {
  const byLatex = new Map<
    string,
    { latex: string; correct: boolean; count: number }
  >()
  for (const answer of answers) {
    const key = answer.latex.replace(/\s+/g, "")
    const row = byLatex.get(key)
    if (row) row.count++
    else
      byLatex.set(key, {
        latex: answer.latex,
        correct: answer.correct,
        count: 1,
      })
  }
  return [...byLatex.values()].sort(
    (a, b) => b.count - a.count || Number(b.correct) - Number(a.correct)
  )
}

const TYPED_ANSWER_LIST_LIMIT = 8

/** The viewer's own Correct/Incorrect line (audience). */
function MyResultLine({
  correct,
  note,
  children,
}: {
  correct: boolean
  /** Short extra, e.g. points earned ("+925"). */
  note?: string | null
  children?: ReactNode
}) {
  return (
    <p
      data-feedback={correct ? "correct" : "incorrect"}
      className={cn(
        "flex flex-wrap items-center gap-x-3 gap-y-1 rounded-2xl border-2 px-4 py-3 text-sm",
        correct
          ? "animate-pop border-success bg-success-soft"
          : "animate-nudge border-warning-edge bg-warning-soft"
      )}
    >
      <span
        aria-hidden
        className={cn(
          "flex size-8 shrink-0 items-center justify-center rounded-full",
          correct
            ? "bg-success text-success-foreground"
            : "bg-warning text-warning-foreground"
        )}
      >
        {correct ? (
          <Check className="size-5" strokeWidth={3} />
        ) : (
          <X className="size-5" strokeWidth={3} />
        )}
      </span>
      <span className="text-lg font-extrabold">
        {correct ? "Correct!" : "Not quite"}
      </span>
      {note ? (
        <span className="ml-auto rounded-full bg-card px-2.5 py-0.5 text-sm font-extrabold text-success-edge tabular-nums">
          {note}
        </span>
      ) : null}
      {children}
    </p>
  )
}

/** Correct answer box plus, for the audience, how the viewer did. */
function TypedOwnResult({
  input,
  variant,
  myAnswer,
  myAnswerLatex,
  myResultNote,
}: {
  input: NonNullable<QuestionBlock["input"]>
  variant: QuestionSlideVariant
  myAnswer: number | null
  myAnswerLatex: string | null
  myResultNote?: string | null
}) {
  return (
    <>
      <section
        aria-label="Correct answer"
        className="answer-tile px-4 py-3"
        data-tone="correct"
      >
        <p className="text-sm font-bold text-foreground">Answer</p>
        <LatexMath
          latex={expectedAnswerLatex(input)}
          display
          className="mt-1 text-foreground"
        />
      </section>
      {variant === "audience" ? (
        myAnswer != null ? (
          <MyResultLine
            correct={myAnswer === INPUT_CORRECT_INDEX}
            note={myResultNote}
          >
            {myAnswerLatex ? (
              <span className="text-foreground">
                You answered <LatexMath latex={myAnswerLatex} />
              </span>
            ) : null}
          </MyResultLine>
        ) : (
          <p className="text-sm text-muted-foreground">
            You didn&apos;t answer this one.
          </p>
        )
      ) : null}
    </>
  )
}

/** Body of a typed-answer question for every variant/state. */
function TypedAnswerBody({
  block,
  input,
  variant,
  overlay,
  showResults,
  showSelfResult,
  showSelection,
  showLocked,
  showPresenterIdle,
  counts,
  totalAnswers,
  myAnswer,
  myAnswerLatex,
  myResultNote,
  submittedAnswers,
  submitDisabled,
  submitPending,
  onSubmitInput,
}: {
  block: QuestionBlock
  input: NonNullable<QuestionBlock["input"]>
  variant: QuestionSlideVariant
  overlay: boolean
  showResults: boolean
  /** Instant feedback: own result only, no class tallies. */
  showSelfResult: boolean
  showSelection: boolean
  showLocked: boolean
  showPresenterIdle: boolean
  counts: number[]
  totalAnswers: number
  myAnswer: number | null
  myAnswerLatex: string | null
  myResultNote?: string | null
  submittedAnswers?: readonly SubmittedTypedAnswer[]
  submitDisabled: boolean
  submitPending: boolean
  onSubmitInput?: (responses: MathAnswer[]) => void
}) {
  const [response, setResponse] = useState<MathAnswer[] | null>(null)
  const kind = input.fields[0]?.answers[0]?.kind ?? "expression"
  const spacing = overlay ? "mb-6" : "mb-4"

  if (showResults) {
    const grouped =
      variant === "presenter" && submittedAnswers
        ? groupTypedAnswers(submittedAnswers)
        : []
    return (
      <div className={cn("w-full space-y-3 text-left", spacing)}>
        <TypedOwnResult
          input={input}
          variant={variant}
          myAnswer={myAnswer}
          myAnswerLatex={myAnswerLatex}
          myResultNote={myResultNote}
        />
        <ul aria-label="Question results" className="space-y-3">
          {block.options.map((option, index) => (
            <li key={index}>
              <QuestionResultsRow
                indexLabel={index + 1}
                row={{
                  canonicalIndex: index,
                  text: option.text,
                  isCorrect: option.isCorrect,
                }}
                count={counts[index] ?? 0}
                totalAnswers={totalAnswers}
                isMyPick={myAnswer === index}
              />
            </li>
          ))}
        </ul>
        {grouped.length > 0 ? (
          <section aria-label="Submitted answers" className="space-y-2">
            <p className="text-sm font-bold text-foreground">
              What students entered
            </p>
            <ul className="space-y-1.5">
              {grouped.slice(0, TYPED_ANSWER_LIST_LIMIT).map((row) => (
                <li
                  key={row.latex}
                  className="flex items-center gap-3 rounded-xl border-2 border-border bg-card px-3 py-2"
                >
                  {row.correct ? (
                    <Check
                      className="size-4 shrink-0 text-success-edge"
                      aria-label="Correct"
                    />
                  ) : (
                    <X
                      className="size-4 shrink-0 text-destructive"
                      aria-label="Incorrect"
                    />
                  )}
                  <LatexMath
                    latex={row.latex}
                    className="min-w-0 flex-1 math-scroll-x"
                  />
                  <span className="shrink-0 text-sm text-muted-foreground tabular-nums">
                    ×{row.count}
                  </span>
                </li>
              ))}
            </ul>
            {grouped.length > TYPED_ANSWER_LIST_LIMIT ? (
              <p className="text-xs text-muted-foreground">
                +{grouped.length - TYPED_ANSWER_LIST_LIMIT} other answers
              </p>
            ) : null}
          </section>
        ) : null}
      </div>
    )
  }

  if (showSelfResult) {
    return (
      <div className={cn("w-full space-y-3 text-left", spacing)}>
        <TypedOwnResult
          input={input}
          variant={variant}
          myAnswer={myAnswer}
          myAnswerLatex={myAnswerLatex}
        />
      </div>
    )
  }

  if (showSelection) {
    return (
      <form
        className={cn("w-full space-y-3 text-left", spacing)}
        onSubmit={(event) => {
          event.preventDefault()
          if (response && !submitDisabled) onSubmitInput?.(response)
        }}
      >
        <MathAnswerFields
          spec={input}
          onChange={setResponse}
          disabled={submitPending}
          className="text-base"
        />
        <Button
          type="submit"
          size="lg"
          className="w-full sm:w-auto"
          disabled={submitDisabled || response == null}
        >
          {submitPending ? "Submitting…" : "Submit answer"}
        </Button>
      </form>
    )
  }

  if (showLocked) {
    return (
      <div
        data-tone="selected"
        className={cn("answer-tile px-4 py-3", spacing)}
      >
        <p className="text-sm font-bold text-foreground">Your answer</p>
        {myAnswerLatex ? (
          <LatexMath latex={myAnswerLatex} display className="mt-1" />
        ) : null}
        <p className="mt-2 text-xs text-muted-foreground">
          Locked in. Results appear when the question ends.
        </p>
      </div>
    )
  }

  if (showPresenterIdle) return null

  return (
    <p
      className={cn(
        "w-full rounded-2xl border-2 border-dashed border-border-strong px-4 py-3 text-left text-sm text-muted-foreground",
        spacing
      )}
    >
      {!isSingleInput(input)
        ? `Students type ${input.fields.length} answers on their device.`
        : kind === "matrix"
          ? "Students type a matrix on their device (they choose its size)."
          : "Students type their answer on their device."}
    </p>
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
  /** Typed-answer questions: submit what the student entered. */
  onSubmitInput?: (responses: MathAnswer[]) => void
  /** Typed-answer questions: the viewer's submitted LaTeX. */
  myAnswerLatex?: string | null
  /** Audience: short note in the result banner, e.g. points earned. */
  myResultNote?: string | null
  /** Typed-answer questions, presenter results: every submitted answer. */
  submittedAnswers?: readonly SubmittedTypedAnswer[]
  submitPending?: boolean
  submitError?: string | null
  accountReady?: boolean
  /** Hide the explanation panel (e.g. scaled thumbnails). */
  showExplanation?: boolean
  /** Audience: show the viewer's own result as soon as they answer. */
  instantFeedback?: boolean
  onStart?: () => void
  onStop?: () => void
  /** Presenter overlay only: CTA after reveal to advance to the next question. */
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
  onSubmitInput,
  myAnswerLatex,
  myResultNote,
  submittedAnswers,
  submitPending,
  submitError,
  accountReady = true,
  showExplanation = true,
  instantFeedback = false,
  onStart,
  onStop,
  onPresenterNextQuestion,
  presenterNextQuestionLabel = "Next question",
}: QuestionSlideCardProps) {
  void onStart
  void onStop
  const overlay = layout === "overlay"
  const orderedRows = useMemo(
    () => shuffledQuestionRows(block, audienceAccountId, variant),
    [audienceAccountId, block, variant]
  )
  const explanationHtml = useMemo(() => {
    const explanation = block.explanation?.trim()
    return explanation ? slideMarkdownToSafeHtml(explanation) : ""
  }, [block.explanation])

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
  const showResults = resultsVisible ?? state === "revealed"
  const showAudienceSelfResult =
    variant === "audience" &&
    state === "open" &&
    myAnswer != null &&
    instantFeedback &&
    !showResults
  const showAudienceLocked =
    variant === "audience" &&
    state === "open" &&
    myAnswer != null &&
    !showAudienceSelfResult
  const showPresenterQuestion = variant === "presenter" && state === "open"
  const showPresenterIdle = variant === "presenter" && state === "idle"
  const totalAnswers = counts.reduce((sum, count) => sum + count, 0)

  const canSubmit = Boolean(onSubmit) && accountReady && !submitPending
  const submitDisabled = !canSubmit
  // Audience uses filtered rows (power-ups); everyone else uses canonical order.
  const displayRows = variant === "audience" ? audienceAnswerRows : orderedRows
  const showUnifiedPrompt =
    showPreview ||
    showResults ||
    showPresenterQuestion ||
    showPresenterIdle ||
    showAudienceSelection ||
    showAudienceSelfResult ||
    showAudienceLocked

  // Keep full-screen takeover for idle, but mirror the presenter's idle view:
  // the upcoming prompt is visible while answer options stay hidden until the
  // presenter launches the question. Selection + locked + results use the
  // single compact centered card below.
  if (overlay && variant === "audience" && showIdle) {
    return (
      <article className="flex h-full min-h-0 w-full flex-col">
        <div className="mx-auto flex min-h-0 w-full max-w-2xl flex-1 flex-col items-start justify-center px-6 text-left">
          <div className="flex flex-col items-start gap-1 text-left">
            <p className="inline-flex h-7 items-center rounded-full bg-brand-soft px-3 text-xs font-extrabold text-brand-edge">
              Question
            </p>
            {block.kicker ? (
              <p className="text-sm font-bold text-muted-foreground">
                {block.kicker}
              </p>
            ) : null}
          </div>
          <div className="mt-3 w-full text-left font-display text-xl leading-[1.35] font-bold tracking-[-0.015em] text-pretty md:text-2xl md:leading-[1.3]">
            <div
              className="question-overlay-prompt w-full max-w-none text-left"
              dangerouslySetInnerHTML={{
                __html: slideMarkdownToSafeHtml(block.prompt),
              }}
            />
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
            {block.input
              ? "Get ready. You'll type your answer when the question starts."
              : "Get ready. Answer options appear when the question starts."}
          </p>
        </div>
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
      className={cn(
        "w-full",
        overlay
          ? "m-auto max-w-2xl px-0 py-0"
          : "max-w-4xl rounded-2xl border-2 border-border bg-card px-4 py-4"
      )}
    >
      {overlay ? (
        <div className="flex flex-col items-start gap-1 text-left">
          <p className="inline-flex h-7 items-center rounded-full bg-brand-soft px-3 text-xs font-extrabold text-brand-edge">
            Question
          </p>
          {block.kicker ? (
            <p className="text-sm font-bold text-muted-foreground">
              {block.kicker}
            </p>
          ) : null}
        </div>
      ) : (
        <div className={cn("flex items-start justify-between gap-3")}>
          <div className="min-w-0 space-y-2">
            <p className="inline-flex h-7 items-center rounded-full bg-brand-soft px-3 text-xs font-extrabold text-brand-edge">
              Question
            </p>
            {block.kicker ? (
              <p className="text-sm font-bold text-muted-foreground">
                {block.kicker}
              </p>
            ) : null}
          </div>
        </div>
      )}

      {showUnifiedPrompt ? (
        <div
          className={cn(
            "mx-auto flex w-full flex-col items-start",
            overlay ? "mt-3 max-w-2xl space-y-4" : "mt-2 space-y-3"
          )}
        >
          <div className="flex w-full flex-col items-start text-left">
            <div
              className={cn(
                "w-full text-left text-pretty",
                overlay
                  ? "font-display text-xl leading-[1.35] font-bold tracking-[-0.015em] md:text-2xl md:leading-[1.3]"
                  : "text-sm leading-relaxed"
              )}
            >
              <div
                className={cn(
                  "question-overlay-prompt w-full max-w-none text-left",
                  !overlay && "text-sm leading-relaxed"
                )}
                dangerouslySetInnerHTML={{
                  __html: slideMarkdownToSafeHtml(block.prompt),
                }}
              />
            </div>
            {variant === "presenter" && state === "open" && !showResults ? (
              <p className="mt-2 text-left text-xs text-muted-foreground">
                <span className="font-medium text-foreground tabular-nums">
                  {viewerCount !== undefined && viewerCount > 0
                    ? `${answeredCount} / ${viewerCount}`
                    : answeredCount}
                </span>{" "}
                {answeredCount === 1 ? "answer" : "answers"}
              </p>
            ) : null}
          </div>

          {block.input ? (
            <TypedAnswerBody
              block={block}
              input={block.input}
              variant={variant}
              overlay={overlay}
              showResults={showResults}
              showSelfResult={showAudienceSelfResult}
              showSelection={showAudienceSelection}
              showLocked={showAudienceLocked}
              showPresenterIdle={showPresenterIdle}
              counts={counts}
              totalAnswers={totalAnswers}
              myAnswer={myAnswer}
              myAnswerLatex={myAnswerLatex ?? null}
              myResultNote={myResultNote}
              submittedAnswers={submittedAnswers}
              submitDisabled={
                !onSubmitInput || !accountReady || !!submitPending
              }
              submitPending={!!submitPending}
              onSubmitInput={onSubmitInput}
            />
          ) : showResults ? (
            <div
              className={cn(
                "w-full space-y-3 text-left",
                overlay ? "mb-6" : "mb-4"
              )}
            >
              {variant === "audience" && myAnswer != null ? (
                <MyResultLine
                  correct={myAnswer === block.correctOptionIndex}
                  note={myResultNote}
                />
              ) : null}
              <ul aria-label="Question results" className="space-y-3">
                {displayRows.map((row, displayIndex) => {
                  const count = counts[row.canonicalIndex] ?? 0
                  return (
                    <li key={row.canonicalIndex}>
                      <QuestionResultsRow
                        indexLabel={displayIndex + 1}
                        row={row}
                        count={count}
                        totalAnswers={totalAnswers}
                        isMyPick={myAnswer === row.canonicalIndex}
                      />
                    </li>
                  )
                })}
              </ul>
            </div>
          ) : showAudienceSelection ? (
            <fieldset className="mb-6 w-full">
              <legend className="sr-only">Question options — pick one</legend>
              <ul className="w-full space-y-3 text-left">
                {displayRows.map((row, displayIndex) => (
                  <li key={row.canonicalIndex}>
                    <button
                      type="button"
                      disabled={submitDisabled}
                      aria-label={`Answer with option ${displayIndex + 1}`}
                      onClick={() => {
                        if (submitDisabled || !onSubmit) return
                        onSubmit(row.canonicalIndex)
                      }}
                      className={cn(
                        "answer-tile",
                        submitDisabled && "cursor-not-allowed"
                      )}
                    >
                      <span className="relative z-10 flex items-center gap-3 px-4 py-3.5">
                        <span className="answer-key">{displayIndex + 1}</span>
                        <span className="min-w-0 flex-1">
                          <span
                            className="block text-base leading-snug font-medium text-foreground"
                            data-question-option-text
                          >
                            <InlineMd
                              markdown={row.text}
                              className="[&_p]:mb-0 [&_p]:inline"
                            />
                          </span>
                        </span>
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </fieldset>
          ) : showAudienceSelfResult ? (
            <div
              className={cn(
                "w-full space-y-3 text-left",
                overlay ? "mb-6" : "mb-4"
              )}
            >
              <MyResultLine correct={myAnswer === block.correctOptionIndex} />
              <ul aria-label="Your result" className="space-y-3">
                {displayRows.map((row, displayIndex) => {
                  const isMyPick = myAnswer === row.canonicalIndex
                  return (
                    <li key={row.canonicalIndex}>
                      <div
                        aria-current={isMyPick ? "true" : undefined}
                        aria-label={`Option ${displayIndex + 1}${row.isCorrect ? " — correct answer" : ""}${isMyPick ? " — your choice" : ""}`}
                        data-tone={
                          row.isCorrect
                            ? "correct"
                            : isMyPick
                              ? "incorrect"
                              : "muted"
                        }
                        className="answer-tile flex items-center gap-3 px-4 py-3.5"
                      >
                        <span className="answer-key">{displayIndex + 1}</span>
                        <div
                          className={cn(
                            "min-w-0 flex-1 text-base leading-snug font-medium text-foreground",
                            (isMyPick || row.isCorrect) && "font-bold"
                          )}
                          data-question-option-text
                        >
                          <InlineMd
                            markdown={row.text}
                            className="[&_p]:mb-0 [&_p]:inline"
                          />
                        </div>
                        {row.isCorrect ? (
                          <Check
                            className="size-5 shrink-0 text-success-edge"
                            strokeWidth={3}
                            aria-hidden
                          />
                        ) : isMyPick ? (
                          <X
                            className="size-5 shrink-0 text-warning-edge"
                            strokeWidth={3}
                            aria-hidden
                          />
                        ) : null}
                      </div>
                    </li>
                  )
                })}
              </ul>
            </div>
          ) : showAudienceLocked ? (
            <ul
              aria-label="Your answer is locked in"
              className={cn(
                "w-full space-y-3 text-left",
                overlay ? "mb-6" : "mb-4"
              )}
            >
              {displayRows.map((row, displayIndex) => {
                const isMyPick = myAnswer === row.canonicalIndex
                return (
                  <li key={row.canonicalIndex}>
                    <div
                      aria-current={isMyPick ? "true" : undefined}
                      aria-label={`Option ${displayIndex + 1}${isMyPick ? " — your choice" : ""}`}
                      data-question-locked-option={
                        isMyPick ? "active" : "inactive"
                      }
                      data-tone={isMyPick ? "selected" : "muted"}
                      className="answer-tile"
                    >
                      <div className="relative z-10 flex items-center gap-3 px-4 py-3.5">
                        <span className="answer-key">{displayIndex + 1}</span>
                        <div className="min-w-0 flex-1">
                          <div
                            className={cn(
                              "text-base leading-snug font-medium text-foreground",
                              isMyPick && "font-bold"
                            )}
                            data-question-option-text
                          >
                            <InlineMd
                              markdown={row.text}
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
          ) : showPresenterIdle ? null : (
            <ul
              aria-label="Question options"
              className={cn(
                "w-full space-y-3 text-left",
                overlay ? "mb-6" : "mb-4"
              )}
            >
              {displayRows.map((row, displayIndex) => (
                <li key={row.canonicalIndex}>
                  <div className="answer-tile">
                    <div className="relative z-10 flex items-center gap-3 px-4 py-3.5">
                      <span className="answer-key">{displayIndex + 1}</span>
                      <div className="min-w-0 flex-1">
                        <div
                          className="text-base leading-snug text-foreground"
                          data-question-option-text
                        >
                          <InlineMd
                            markdown={row.text}
                            className="[&_p]:mb-0 [&_p]:inline"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}

          {(showResults || showAudienceSelfResult) &&
          showExplanation &&
          explanationHtml ? (
            <section
              aria-label="Answer explanation"
              className="w-full rounded-2xl border-2 border-border bg-muted/50 p-4 text-left"
            >
              <p className="text-sm font-extrabold text-foreground">
                Explanation
              </p>
              <div
                className={cn(
                  "lesson-md mt-2 leading-relaxed text-foreground",
                  overlay ? "text-base" : "text-sm",
                  "[&_p]:mb-2 [&_p:last-child]:mb-0"
                )}
                dangerouslySetInnerHTML={{ __html: explanationHtml }}
              />
            </section>
          ) : null}
        </div>
      ) : null}

      {showAudienceSelfResult ? (
        <p
          className={cn(
            "text-muted-foreground",
            overlay ? "text-left text-xs" : "mb-2 text-xs"
          )}
        >
          Class results appear when the question ends.
        </p>
      ) : null}

      {variant === "presenter" && state === "idle" ? (
        <p
          className={cn(
            "text-muted-foreground",
            overlay ? "text-left text-xs" : "mb-2 text-xs"
          )}
        >
          Use Launch Question in the top bar when you want the audience to
          participate.
        </p>
      ) : null}

      {variant === "presenter" && state === "open" && !showResults ? (
        <p
          className={cn(
            "text-muted-foreground",
            overlay ? "text-left text-xs" : "mb-2 text-xs"
          )}
        >
          End the question to reveal results and the correct answer.
        </p>
      ) : null}

      {variant === "preview" ? (
        <p
          className={cn(
            "text-muted-foreground",
            overlay ? "text-left text-xs" : "mb-2 text-xs"
          )}
        >
          Preview — start the question live to let the audience answer.
        </p>
      ) : null}

      {showResults ? (
        <div className="flex flex-wrap items-center justify-center gap-2 text-center text-xs text-muted-foreground">
          <span>
            {viewerCount !== undefined && viewerCount > 0
              ? `${answeredCount} / ${viewerCount} responses`
              : `${answeredCount} responses`}
          </span>
        </div>
      ) : null}

      {variant === "presenter" &&
      overlay &&
      showResults &&
      onPresenterNextQuestion ? (
        <div className="mt-6 flex w-full justify-center">
          <Button
            type="button"
            variant="default"
            size="lg"
            className="px-8"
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
          className={cn("text-sm text-destructive", overlay && "text-left")}
        >
          {submitError}
        </p>
      ) : null}
    </article>
  )
}
