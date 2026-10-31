"use client"

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react"
import { Check, Lock, X } from "@react-zero-ui/icon-sprite"

import {
  INPUT_CORRECT_INDEX,
  type QuestionBlock,
} from "@/features/decks/parse-slide-question"
import { slideMarkdownToSafeHtml } from "@/features/decks/render-slide-markdown"
import {
  answerToLatex,
  expectedAnswerLatex,
  isSingleInput,
  type MathAnswer,
} from "@/features/math-input/answer"
import {
  BoxplotView,
  boxplotForView,
} from "@/features/math-input/components/boxplot-answer-input"
import {
  PlotView,
  plotForView,
} from "@/features/math-input/components/plot-answer-input"
import { TreeView } from "@/features/math-input/components/tree-answer-input"
import { ChooseAnswerView } from "@/features/math-input/components/choose-answer-input"
import { decodeChoice } from "@/features/math-input/choose"
import { choiceSlotsCorrect } from "@/features/math-input/math-equivalence"
import {
  VennView,
  vennForView,
} from "@/features/math-input/components/venn-answer-input"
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

/** Stagger step for tiles rising in on reveal. */
const RISE_STEP_MS = 25

/** Option shortcuts by key position: 1-9, A S D F G and Q W E R T all pick option 1, 2, 3... */
const OPTION_KEY_ROWS = [
  ["KeyA", "KeyS", "KeyD", "KeyF", "KeyG"],
  ["KeyQ", "KeyW", "KeyE", "KeyR", "KeyT"],
]

function optionIndexForKey(code: string): number | null {
  const digit = /^(?:Digit|Numpad)([1-9])$/.exec(code)
  if (digit) return Number(digit[1]) - 1
  for (const row of OPTION_KEY_ROWS) {
    const index = row.indexOf(code)
    if (index >= 0) return index
  }
  return null
}

/** Calls `onPick(displayIndex)` for an option shortcut while `active`. */
function useOptionShortcuts(
  active: boolean,
  optionCount: number,
  onPick: (displayIndex: number) => void
) {
  const onPickRef = useRef(onPick)
  useEffect(() => {
    onPickRef.current = onPick
  }, [onPick])

  useEffect(() => {
    if (!active) return
    function onKeyDown(e: KeyboardEvent) {
      if (e.repeat || e.isComposing) return
      if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return
      const el = e.target as HTMLElement | null
      if (
        el?.closest(
          "input, textarea, select, math-field, [contenteditable], [role=dialog]"
        )
      )
        return
      const index = optionIndexForKey(e.code)
      if (index == null || index >= optionCount) return
      e.preventDefault()
      onPickRef.current(index)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [active, optionCount])
}

function riseDelay(index: number): CSSProperties {
  return { "--rise-delay": `${index * RISE_STEP_MS}ms` } as CSSProperties
}

/** Key chip content: a check on the right answer, an X on a wrong pick. */
function OutcomeKey({
  label,
  correct,
  wrongPick,
}: {
  label: ReactNode
  correct: boolean
  wrongPick: boolean
}) {
  return (
    <span className="answer-key">
      {correct ? (
        <Check className="size-4" strokeWidth={3} aria-hidden />
      ) : wrongPick ? (
        <X className="size-4" strokeWidth={3} aria-hidden />
      ) : (
        label
      )}
    </span>
  )
}

/** Small tag marking the viewer's own pick. */
function YouTag() {
  return (
    <span className="shrink-0 rounded-full bg-foreground/8 px-2 py-0.5 text-[0.6875rem] font-bold tracking-wide text-foreground/70 uppercase">
      You
    </span>
  )
}

/** "+925" lifting off the tile the viewer got right. */
function PointsFloat({ note }: { note: string }) {
  return (
    <span
      aria-hidden
      className="points-float pointer-events-none absolute -top-3 right-4 z-20 rounded-full bg-[#22a86a] px-2.5 py-0.5 text-sm font-extrabold text-white tabular-nums shadow-[0_6px_18px_-6px_rgb(34_168_106/0.8)]"
    >
      {note}
    </span>
  )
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
  const wrongPick = Boolean(isMyPick) && !isCorrect
  const clampedPct = Math.min(100, Math.max(0, frac * 100))
  const fillWidth = clampedPct <= 0 ? "0%" : `${clampedPct.toFixed(1)}%`

  return (
    <div
      data-question-result={isCorrect ? "correct" : "incorrect"}
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(clampedPct)}
      aria-label={`Option ${indexLabel}: ${formatPercent(frac)}${isCorrect ? " — correct answer" : ""}${isMyPick ? " — your choice" : ""}`}
      data-tone={isCorrect ? "correct" : wrongPick ? "incorrect" : undefined}
      className="answer-tile"
    >
      <div
        data-question-result-fill
        aria-hidden="true"
        style={{ width: fillWidth }}
        className="answer-tile-fill motion-reduce:transition-none"
      />
      <div className="relative z-10 flex items-center gap-3 px-4 py-3.5">
        <OutcomeKey
          label={indexLabel}
          correct={isCorrect}
          wrongPick={wrongPick}
        />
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
        {isMyPick ? <YouTag /> : null}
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

/** Quiet confirmation under a locked-in answer. */
function LockedInChip({ className }: { className?: string }) {
  return (
    <p
      className={cn(
        "frost-rise inline-flex items-center gap-1.5 rounded-full bg-foreground/6 px-3 py-1 text-xs font-bold text-foreground/70",
        className
      )}
      style={riseDelay(2)}
    >
      <Lock className="size-3.5" aria-hidden />
      Locked in · results appear when the question ends
    </p>
  )
}

/** One labelled LaTeX tile (typed answers). */
function TypedAnswerTile({
  label,
  latex,
  tone,
  ariaLabel,
  pointsNote,
  plot,
}: {
  label: string
  latex: string
  tone: "correct" | "incorrect"
  ariaLabel: string
  pointsNote?: string | null
  /** A drawing of the answer (the box-plot exercise), shown under the text. */
  plot?: React.ReactNode
}) {
  return (
    <div className="relative">
      <section
        aria-label={ariaLabel}
        data-tone={tone}
        className="answer-tile flex items-center gap-3 px-4 py-2.5"
      >
        <OutcomeKey
          label={null}
          correct={tone === "correct"}
          wrongPick={tone === "incorrect"}
        />
        <div className="min-w-0 flex-1 text-left">
          <p className="text-xs font-bold tracking-wide text-muted-foreground uppercase">
            {label}
          </p>
          {latex ? (
            <div className="math-scroll-x mt-0.5 text-lg text-foreground">
              <LatexMath latex={latex} />
            </div>
          ) : null}
          {plot ? <div className="mt-2">{plot}</div> : null}
        </div>
      </section>
      {pointsNote ? <PointsFloat note={pointsNote} /> : null}
    </div>
  )
}

/**
 * The correct answer plus, for the audience, their own entry. A right
 * answer is one green tile; a wrong one sits above the correct answer.
 */
function TypedOwnResult({
  input,
  variant,
  myAnswer,
  myAnswerLatex,
  myAnswerRaw,
  myResultNote,
}: {
  input: NonNullable<QuestionBlock["input"]>
  variant: QuestionSlideVariant
  myAnswer: number | null
  myAnswerLatex: string | null
  myAnswerRaw?: readonly MathAnswer[] | null
  myResultNote?: string | null
}) {
  const expected = expectedAnswerLatex(input)
  const expectedAnswer = input.fields[0]?.answers[0]
  const audience = variant === "audience"
  const answered = audience && myAnswer != null
  const correct = answered && myAnswer === INPUT_CORRECT_INDEX

  // The drawing of an answer (box plot, grid points, Venn shading) for either side.
  const drawAnswer = (
    answers: readonly (MathAnswer | undefined)[] | null,
    tone: "brand" | "correct",
    who: string
  ) => {
    if (!answers) return null
    if (input.choose) {
      const mine = who === "your"
      return (
        <ChooseAnswerView
          spec={input.choose}
          picks={input.fields.map((_, i) => {
            const a = answers[i]
            return a?.kind === "expression" ? decodeChoice(a.latex) : null
          })}
          // Mark each of the student's blanks right or wrong; the key is all right.
          right={mine ? choiceSlotsCorrect(input, answers) : input.fields.map(() => true)}
        />
      )
    }
    if (input.tree) {
      return (
        <TreeView
          spec={input.tree}
          values={input.fields.map((_, i) =>
            answers[i] ? answerToLatex(answers[i]) : ""
          )}
          label={`The tree with ${who} values filled in`}
        />
      )
    }
    const first = answers[0]
    const latex = first?.kind === "expression" ? first.latex : null
    if (!latex) return null
    const boxplot = input.boxplot ? boxplotForView(latex) : null
    if (boxplot && input.boxplot) {
      return (
        <BoxplotView
          spec={input.boxplot}
          values={boxplot.values}
          outliers={boxplot.outliers}
          label={`${who} box plot`}
        />
      )
    }
    const points = input.plot ? plotForView(latex) : null
    if (points && input.plot) {
      return (
        <PlotView
          spec={input.plot}
          added={points}
          tone={tone}
          label={`The grid with ${who} points added`}
        />
      )
    }
    const shading = input.venn ? vennForView(latex) : null
    if (shading && input.venn) {
      return (
        <VennView
          spec={input.venn}
          shaded={shading}
          tone={tone}
          label={`The Venn diagram with ${who} regions shaded`}
        />
      )
    }
    return null
  }

  // Stacked, not side by side: graphs and long math need the full width.
  const both = answered && Boolean(myAnswerLatex) && !correct

  return (
    <div className={cn("w-full", both && "space-y-3")}>
      {answered && myAnswerLatex ? (
        <TypedAnswerTile
          label="Your answer"
          ariaLabel={
            correct ? "Your answer — correct" : "Your answer — incorrect"
          }
          latex={(input.tree || input.choose) && myAnswerRaw ? "" : myAnswerLatex}
          tone={correct ? "correct" : "incorrect"}
          pointsNote={correct ? myResultNote : null}
          plot={drawAnswer(
            myAnswerRaw ?? null,
            correct ? "correct" : "brand",
            "your"
          )}
        />
      ) : null}
      {correct && myAnswerLatex ? null : (
        <TypedAnswerTile
          label="Answer"
          ariaLabel="Correct answer"
          // A drawn tree already shows every value; its text outline would repeat it.
          latex={input.tree || input.choose ? "" : expected}
          tone="correct"
          pointsNote={correct ? myResultNote : null}
          plot={drawAnswer(
            input.fields.map((f) => f.answers[0]),
            "correct",
            "the correct"
          )}
        />
      )}
      {audience && myAnswer == null ? (
        <p className="text-sm text-muted-foreground">
          You didn&apos;t answer this one.
        </p>
      ) : null}
    </div>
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
  myAnswerRaw,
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
  myAnswerRaw?: readonly MathAnswer[] | null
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
          myAnswerRaw={myAnswerRaw}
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
                    className="math-scroll-x min-w-0 flex-1"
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
          myAnswerRaw={myAnswerRaw}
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
          pending={submitPending}
          disabled={submitDisabled || response == null}
        >
          {submitPending ? "Submitting…" : "Submit answer"}
        </Button>
      </form>
    )
  }

  if (showLocked) {
    return (
      <div className={cn("w-full space-y-3 text-left", spacing)}>
        <div
          data-tone="selected"
          className="answer-tile animate-pop flex items-start gap-3 px-4 py-3"
        >
          <span className="answer-key">
            <Lock className="size-3.5" aria-hidden />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold tracking-wide text-muted-foreground uppercase">
              Your answer
            </p>
            {myAnswerLatex ? (
              <LatexMath latex={myAnswerLatex} display className="mt-1" />
            ) : null}
          </div>
        </div>
        <LockedInChip />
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
      {input.boxplot
        ? "Students build the box plot on their device."
        : input.plot
          ? "Students add the missing points to the grid on their device."
          : input.venn
            ? "Students shade the regions of the Venn diagram on their device."
            : input.logic
            ? input.logic.mode === "expr"
              ? "Students type a Boolean expression on their device."
              : input.logic.mode === "table"
                ? "Students fill in the truth table on their device."
                : input.logic.mode === "kmap"
                  ? "Students fill in the K-map on their device."
                  : "Students loop the groups of the K-map on their device."
            : input.template || input.tree
              ? `Students fill in ${input.fields.length} blanks on their device.`
              : !isSingleInput(input)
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
  /**
   * Multi-select (2+ correct options, Dojo): the student ticks options and
   * presses Check, which submits every ticked canonical index.
   */
  onSubmitMany?: (canonicalIndices: number[]) => void
  /** Multi-select: the viewer's ticked options once answered. */
  myAnswers?: readonly number[] | null
  /** Typed-answer questions: submit what the student entered. */
  onSubmitInput?: (responses: MathAnswer[]) => void
  /** Typed-answer questions: the viewer's submitted LaTeX. */
  myAnswerLatex?: string | null
  /** The viewer's raw responses (plot, box plot, Venn, tree), for the review picture. */
  myAnswerRaw?: readonly MathAnswer[] | null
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
  /** Line under the instant result. Live decks say class results come later; Dojo passes null. */
  selfResultFootnote?: string | null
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
  onSubmitMany,
  myAnswers,
  onSubmitInput,
  myAnswerLatex,
  myAnswerRaw,
  myResultNote,
  submittedAnswers,
  submitPending,
  submitError,
  accountReady = true,
  showExplanation = true,
  instantFeedback = false,
  selfResultFootnote = "Class results appear when the question ends.",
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

  // Multi-select: more than one correct option ("select all that apply").
  const multi =
    !block.input && block.options.filter((o) => o.isCorrect).length > 1
  const [picks, setPicks] = useState<number[]>([])
  const togglePick = (canonicalIndex: number) =>
    setPicks((prev) =>
      prev.includes(canonicalIndex)
        ? prev.filter((i) => i !== canonicalIndex)
        : [...prev, canonicalIndex]
    )
  const hasAnswered = myAnswer != null || myAnswers != null
  const isMine = (canonicalIndex: number) =>
    myAnswers ? myAnswers.includes(canonicalIndex) : myAnswer === canonicalIndex

  const showPreview = variant === "preview"
  const showIdle = variant !== "preview" && state === "idle"
  const showAudienceSelection =
    variant === "audience" && state === "open" && !hasAnswered
  const showResults = resultsVisible ?? state === "revealed"
  const showAudienceSelfResult =
    variant === "audience" &&
    state === "open" &&
    hasAnswered &&
    instantFeedback &&
    !showResults
  const showAudienceLocked =
    variant === "audience" &&
    state === "open" &&
    hasAnswered &&
    !showAudienceSelfResult
  useOptionShortcuts(
    showAudienceSelection && !block.input,
    variant === "audience" ? audienceAnswerRows.length : orderedRows.length,
    (displayIndex) => {
      const rows = variant === "audience" ? audienceAnswerRows : orderedRows
      const row = rows[displayIndex]
      if (!row || !accountReady || submitPending) return
      if (multi) {
        if (!onSubmitMany) return
        togglePick(row.canonicalIndex)
      } else {
        onSubmit?.(row.canonicalIndex)
      }
    }
  )
  const showPresenterQuestion = variant === "presenter" && state === "open"
  const showPresenterIdle = variant === "presenter" && state === "idle"
  const totalAnswers = counts.reduce((sum, count) => sum + count, 0)

  const canSubmit =
    Boolean(multi ? onSubmitMany : onSubmit) && accountReady && !submitPending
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
              myAnswerRaw={myAnswerRaw ?? null}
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
              <ul aria-label="Question results" className="space-y-3">
                {displayRows.map((row, displayIndex) => {
                  const count = counts[row.canonicalIndex] ?? 0
                  const isMyPick =
                    variant === "audience" && isMine(row.canonicalIndex)
                  return (
                    <li key={row.canonicalIndex} className="relative">
                      <QuestionResultsRow
                        indexLabel={displayIndex + 1}
                        row={row}
                        count={count}
                        totalAnswers={totalAnswers}
                        isMyPick={isMyPick}
                      />
                      {isMyPick && row.isCorrect && myResultNote ? (
                        <PointsFloat note={myResultNote} />
                      ) : null}
                    </li>
                  )
                })}
              </ul>
            </div>
          ) : showAudienceSelection && multi ? (
            <fieldset className="mb-6 w-full">
              <legend className="mb-3 text-sm font-extrabold text-muted-foreground">
                Select all that apply
              </legend>
              <ul className="w-full space-y-3 text-left">
                {displayRows.map((row, displayIndex) => {
                  const ticked = picks.includes(row.canonicalIndex)
                  return (
                    <li key={row.canonicalIndex}>
                      <button
                        type="button"
                        disabled={submitDisabled}
                        aria-pressed={ticked}
                        aria-label={`Option ${displayIndex + 1}`}
                        data-tone={ticked ? "selected" : undefined}
                        onClick={() => togglePick(row.canonicalIndex)}
                        className={cn(
                          "answer-tile",
                          submitDisabled && "cursor-not-allowed"
                        )}
                      >
                        <span className="relative z-10 flex items-center gap-3 px-4 py-3.5">
                          <span className="answer-key">
                            {ticked ? (
                              <Check className="size-3.5" strokeWidth={3} aria-hidden />
                            ) : (
                              displayIndex + 1
                            )}
                          </span>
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
                  )
                })}
              </ul>
              <div className="mt-4 flex justify-end">
                <Button
                  type="button"
                  size="lg"
                  className="min-w-36"
                  disabled={submitDisabled || picks.length === 0}
                  onClick={() => {
                    if (submitDisabled || !onSubmitMany || picks.length === 0) return
                    onSubmitMany([...picks].sort((a, b) => a - b))
                  }}
                >
                  Check
                </Button>
              </div>
            </fieldset>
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
              <ul aria-label="Your result" className="space-y-3">
                {displayRows.map((row, displayIndex) => {
                  const isMyPick = isMine(row.canonicalIndex)
                  const wrongPick = isMyPick && !row.isCorrect
                  return (
                    <li
                      key={row.canonicalIndex}
                      className="frost-rise"
                      style={riseDelay(displayIndex)}
                    >
                      <div
                        aria-current={isMyPick ? "true" : undefined}
                        aria-label={`Option ${displayIndex + 1}${row.isCorrect ? " — correct answer" : ""}${isMyPick ? " — your choice" : ""}`}
                        data-tone={
                          row.isCorrect
                            ? "correct"
                            : wrongPick
                              ? "incorrect"
                              : "muted"
                        }
                        className={cn(
                          "answer-tile flex items-center gap-3 px-4 py-3.5",
                          wrongPick && "animate-nudge"
                        )}
                      >
                        <OutcomeKey
                          label={displayIndex + 1}
                          correct={row.isCorrect}
                          wrongPick={wrongPick}
                        />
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
                        {isMyPick ? <YouTag /> : null}
                      </div>
                    </li>
                  )
                })}
              </ul>
            </div>
          ) : showAudienceLocked ? (
            <div
              className={cn(
                "w-full space-y-3 text-left",
                overlay ? "mb-6" : "mb-4"
              )}
            >
              <ul aria-label="Your answer is locked in" className="space-y-3">
                {displayRows.map((row, displayIndex) => {
                  const isMyPick = isMine(row.canonicalIndex)
                  return (
                    <li key={row.canonicalIndex}>
                      <div
                        aria-current={isMyPick ? "true" : undefined}
                        aria-label={`Option ${displayIndex + 1}${isMyPick ? " — your choice" : ""}`}
                        data-question-locked-option={
                          isMyPick ? "active" : "inactive"
                        }
                        data-tone={isMyPick ? "selected" : "muted"}
                        className={cn("answer-tile", isMyPick && "animate-pop")}
                      >
                        <div className="relative z-10 flex items-center gap-3 px-4 py-3.5">
                          <span className="answer-key">
                            {isMyPick ? (
                              <Lock className="size-3.5" aria-hidden />
                            ) : (
                              displayIndex + 1
                            )}
                          </span>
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
              <LockedInChip />
            </div>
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
              className="frost-rise w-full border-l-2 border-foreground/15 py-0.5 pl-4 text-left"
            >
              <p className="text-xs font-bold tracking-wide text-muted-foreground uppercase">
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

      {showAudienceSelfResult && selfResultFootnote ? (
        <p
          className={cn(
            "text-muted-foreground",
            overlay ? "text-left text-xs" : "mb-2 text-xs"
          )}
        >
          {selfResultFootnote}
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
