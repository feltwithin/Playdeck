"use client"

import { memo, useCallback, useMemo, useState } from "react"
import { CircleHelp } from "lucide-react"

import type { MathAnswer } from "@/features/math-input/answer"
import { MathAnswerInput } from "@/features/math-input/components/math-answer-input"
import { gradeInput } from "@/features/math-input/math-equivalence"
import { LazyLessonCard } from "@/features/takeaway/components/lazy-lesson-card"
import type { LessonBlock } from "@/features/takeaway/parse-lesson-blocks"
import { renderLessonBlock } from "@/features/takeaway/render-lesson-blocks"
import { Button, cn } from "@/design-system"

type ContentLessonBlock = Extract<LessonBlock, { type: "content" }>
type McqLessonBlock = Extract<LessonBlock, { type: "mcq" }>
type RevealLessonBlock = Extract<LessonBlock, { type: "reveal" }>
type InputLessonBlock = Extract<LessonBlock, { type: "input" }>

type InputStatus = "idle" | "checking" | "correct" | "incorrect"

type McqUiState = {
  selected: number | null
  submitted: boolean
}

const EMPTY_MCQ_STATE: McqUiState = { selected: null, submitted: false }

const MD_BASE =
  "lesson-md text-sm leading-relaxed [&_p]:mb-2 [&_p:last-child]:mb-0"
const MD_INLINE = "[&_p]:mb-0 [&_p]:inline"

type Props = {
  blocks: LessonBlock[]
  lessonId: string
  className?: string
  /** Scroll container for lazy card mounting (defaults to the viewport). */
  scrollRoot?: Element | null
}

/** Renders pre-built safe HTML; no markdown parsing happens here. */
const SafeHtml = memo(function SafeHtml({
  html,
  className,
  inline,
}: {
  html: string
  className?: string
  inline?: boolean
}) {
  if (html === "") return null
  const Tag = inline ? "span" : "div"
  return (
    <Tag
      className={cn(MD_BASE, inline && MD_INLINE, className)}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
})

const ContentCard = memo(function ContentCard({
  block,
}: {
  block: ContentLessonBlock
}) {
  const rendered = useMemo(() => renderLessonBlock(block), [block])
  return (
    <article className="rounded-xl border border-border/80 bg-card/40 px-4 py-4">
      <header className="mb-3 flex items-start justify-between gap-2">
        <h2 className="font-display text-base font-semibold tracking-tight text-foreground">
          {rendered.titleHtml ? (
            <SafeHtml html={rendered.titleHtml} inline />
          ) : (
            "Lesson"
          )}
        </h2>
        <button
          type="button"
          className="shrink-0 rounded-md p-1 text-muted-foreground"
          aria-label="Help"
          disabled
        >
          <CircleHelp className="size-4" aria-hidden />
        </button>
      </header>
      {rendered.bodyHtml ? <SafeHtml html={rendered.bodyHtml} /> : null}
    </article>
  )
})

const McqCard = memo(function McqCard({
  block,
  index,
  name,
  selected,
  submitted,
  onSelect,
  onSubmit,
  onRetry,
}: {
  block: McqLessonBlock
  index: number
  name: string
  selected: number | null
  submitted: boolean
  onSelect: (blockIndex: number, option: number) => void
  onSubmit: (blockIndex: number) => void
  onRetry: (blockIndex: number) => void
}) {
  const rendered = useMemo(() => renderLessonBlock(block), [block])
  const correct = submitted && selected === rendered.correctIndex
  const wrong =
    submitted && selected != null && selected !== rendered.correctIndex

  return (
    <article className="rounded-xl border border-border/80 bg-card/40 px-4 py-4">
      <header className="mb-3 flex items-start justify-between gap-2">
        <h2 className="font-display text-base font-semibold tracking-tight text-foreground">
          {rendered.titleHtml ? (
            <SafeHtml html={rendered.titleHtml} inline />
          ) : (
            "Question"
          )}
        </h2>
        <button
          type="button"
          className="shrink-0 rounded-md p-1 text-muted-foreground"
          aria-label="Help"
          disabled
        >
          <CircleHelp className="size-4" aria-hidden />
        </button>
      </header>

      <div className="mb-4">
        <SafeHtml html={rendered.promptHtml} />
      </div>

      <ul className="mb-4 space-y-2">
        {rendered.optionHtml.map((optionHtml, i) => {
          const id = `${name}-opt-${i}`
          return (
            <li key={i} className="flex gap-2">
              <input
                type="radio"
                id={id}
                name={name}
                checked={selected === i}
                disabled={submitted}
                onChange={() => onSelect(index, i)}
                className="mt-1.5 size-4 shrink-0 accent-foreground"
              />
              <label
                htmlFor={id}
                className={cn(
                  "min-w-0 flex-1 cursor-pointer text-sm leading-relaxed",
                  submitted && "cursor-default"
                )}
              >
                <span className="mr-2 font-medium text-muted-foreground tabular-nums">
                  {i + 1}.
                </span>
                <SafeHtml html={optionHtml} inline className="inline" />
              </label>
            </li>
          )
        })}
      </ul>

      {!submitted ? (
        <Button
          type="button"
          size="sm"
          disabled={selected == null}
          onClick={() => onSubmit(index)}
        >
          Submit
        </Button>
      ) : null}

      {submitted ? (
        <div className="mt-4 space-y-3 border-t border-border/60 pt-4">
          <div className="flex items-center justify-between gap-3">
            <p
              className={cn(
                "text-sm font-medium",
                correct && "text-emerald-700 dark:text-emerald-400",
                wrong && "text-destructive"
              )}
            >
              {correct ? "Correct." : wrong ? "Incorrect." : null}
            </p>
            {wrong ? (
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => onRetry(index)}
              >
                Retry
              </Button>
            ) : null}
          </div>
          {rendered.explanationHtml ? (
            <div className="text-sm leading-relaxed text-muted-foreground">
              <span className="font-medium text-foreground">Explain: </span>
              <SafeHtml
                html={rendered.explanationHtml}
                inline
                className="inline"
              />
            </div>
          ) : null}
        </div>
      ) : null}
    </article>
  )
})

const RevealCard = memo(function RevealCard({
  block,
  index,
  shown,
  onNext,
  onShowAll,
  onHide,
}: {
  block: RevealLessonBlock
  index: number
  /** How many steps are visible (the answer counts as the last step). */
  shown: number
  onNext: (blockIndex: number) => void
  onShowAll: (blockIndex: number, total: number) => void
  onHide: (blockIndex: number) => void
}) {
  const rendered = useMemo(() => renderLessonBlock(block), [block])
  const hasAnswer = rendered.answerHtml !== ""
  const total = rendered.stepHtml.length + (hasAnswer ? 1 : 0)
  const visibleSteps = rendered.stepHtml.slice(0, shown)
  const answerVisible = hasAnswer && shown >= total
  const done = shown >= total

  return (
    <article className="rounded-xl border border-border/80 bg-card/40 px-4 py-4">
      <header className="mb-3 flex items-start justify-between gap-2">
        <h2 className="font-display text-base font-semibold tracking-tight text-foreground">
          {rendered.titleHtml ? (
            <SafeHtml html={rendered.titleHtml} inline />
          ) : (
            "Question"
          )}
        </h2>
        <button
          type="button"
          className="shrink-0 rounded-md p-1 text-muted-foreground"
          aria-label="Help"
          disabled
        >
          <CircleHelp className="size-4" aria-hidden />
        </button>
      </header>

      <div className="mb-4">
        <SafeHtml html={rendered.promptHtml} />
      </div>

      {shown > 0 ? (
        <ol className="mb-4 space-y-3 border-t border-border/60 pt-4">
          {visibleSteps.map((stepHtml, i) => (
            <li
              key={i}
              className="flex animate-in gap-3 duration-200 fade-in slide-in-from-top-1"
            >
              <span
                className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-muted text-[0.7rem] font-medium text-muted-foreground tabular-nums"
                aria-hidden
              >
                {i + 1}
              </span>
              <SafeHtml
                html={stepHtml}
                className="min-w-0 flex-1 overflow-x-auto"
              />
            </li>
          ))}
          {answerVisible ? (
            <li className="animate-in rounded-lg border border-emerald-600/30 bg-emerald-600/5 px-3 py-2.5 duration-200 fade-in slide-in-from-top-1 dark:border-emerald-400/30 dark:bg-emerald-400/5">
              <span className="mb-1 block text-xs font-medium tracking-wide text-emerald-700 uppercase dark:text-emerald-400">
                Answer
              </span>
              <SafeHtml
                html={rendered.answerHtml}
                className="overflow-x-auto"
              />
            </li>
          ) : null}
        </ol>
      ) : null}

      <div className="flex flex-wrap items-center gap-2">
        {shown === 0 ? (
          <Button type="button" size="sm" onClick={() => onNext(index)}>
            Reveal answer
          </Button>
        ) : null}
        {shown > 0 && !done ? (
          <Button type="button" size="sm" onClick={() => onNext(index)}>
            {shown === total - 1 && hasAnswer ? "Show answer" : "Next step"}
          </Button>
        ) : null}
        {!done ? (
          <Button
            type="button"
            size="sm"
            variant="ghost"
            onClick={() => onShowAll(index, total)}
          >
            Show all
          </Button>
        ) : (
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={() => onHide(index)}
          >
            Hide
          </Button>
        )}
        {shown > 0 ? (
          <span className="ml-auto text-xs text-muted-foreground tabular-nums">
            {Math.min(shown, total)} of {total}
          </span>
        ) : null}
      </div>
    </article>
  )
})

const InputCard = memo(function InputCard({
  block,
  index,
  status,
  onSubmit,
  onRetry,
}: {
  block: InputLessonBlock
  index: number
  status: InputStatus
  onSubmit: (
    blockIndex: number,
    block: InputLessonBlock,
    response: MathAnswer
  ) => void
  onRetry: (blockIndex: number) => void
}) {
  const rendered = useMemo(() => renderLessonBlock(block), [block])
  const [response, setResponse] = useState<MathAnswer | null>(null)
  const [answerShown, setAnswerShown] = useState(false)

  const locked = status !== "idle"
  const submitted = status === "correct" || status === "incorrect"

  const submit = () => {
    if (response) onSubmit(index, block, response)
  }

  return (
    <article className="rounded-xl border border-border/80 bg-card/40 px-4 py-4">
      <header className="mb-3 flex items-start justify-between gap-2">
        <h2 className="font-display text-base font-semibold tracking-tight text-foreground">
          {rendered.titleHtml ? (
            <SafeHtml html={rendered.titleHtml} inline />
          ) : (
            "Question"
          )}
        </h2>
        <button
          type="button"
          className="shrink-0 rounded-md p-1 text-muted-foreground"
          aria-label="Help"
          disabled
        >
          <CircleHelp className="size-4" aria-hidden />
        </button>
      </header>

      <div className="mb-4">
        <SafeHtml html={rendered.promptHtml} />
      </div>

      <MathAnswerInput
        kind={block.answers[0]?.kind ?? "expression"}
        onChange={setResponse}
        disabled={locked}
        className="mb-4"
      />

      {!submitted ? (
        <Button
          type="button"
          size="sm"
          disabled={response == null || status === "checking"}
          onClick={submit}
        >
          {status === "checking" ? "Checking…" : "Submit"}
        </Button>
      ) : null}

      {submitted ? (
        <div className="mt-4 space-y-3 border-t border-border/60 pt-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p
              className={cn(
                "text-sm font-medium",
                status === "correct" &&
                  "text-emerald-700 dark:text-emerald-400",
                status === "incorrect" && "text-destructive"
              )}
            >
              {status === "correct" ? "Correct." : "Incorrect."}
            </p>
            {status === "incorrect" ? (
              <div className="flex gap-2">
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  onClick={() => setAnswerShown((v) => !v)}
                >
                  {answerShown ? "Hide answer" : "Show answer"}
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    setAnswerShown(false)
                    onRetry(index)
                  }}
                >
                  Retry
                </Button>
              </div>
            ) : null}
          </div>
          {status === "incorrect" && answerShown ? (
            <div className="rounded-lg border border-emerald-600/30 bg-emerald-600/5 px-3 py-2.5 dark:border-emerald-400/30 dark:bg-emerald-400/5">
              <span className="mb-1 block text-xs font-medium tracking-wide text-emerald-700 uppercase dark:text-emerald-400">
                Answer
              </span>
              <SafeHtml
                html={rendered.answerHtml}
                className="overflow-x-auto"
              />
            </div>
          ) : null}
          {rendered.explanationHtml ? (
            <div className="text-sm leading-relaxed text-muted-foreground">
              <span className="font-medium text-foreground">Explain: </span>
              <SafeHtml
                html={rendered.explanationHtml}
                inline
                className="inline"
              />
            </div>
          ) : null}
        </div>
      ) : null}
    </article>
  )
})

export function LessonBlockRunner({
  blocks,
  lessonId,
  className,
  scrollRoot = null,
}: Props) {
  const [mcqMap, setMcqMap] = useState<Record<number, McqUiState>>({})
  const [revealMap, setRevealMap] = useState<Record<number, number>>({})
  const [inputMap, setInputMap] = useState<Record<number, InputStatus>>({})
  const total = blocks.length

  const handleSelect = useCallback((blockIndex: number, option: number) => {
    setMcqMap((prev) => {
      const base = prev[blockIndex] ?? EMPTY_MCQ_STATE
      if (base.submitted || base.selected === option) return prev
      return {
        ...prev,
        [blockIndex]: { ...base, selected: option },
      }
    })
  }, [])

  const handleSubmit = useCallback((blockIndex: number) => {
    setMcqMap((prev) => {
      const base = prev[blockIndex] ?? EMPTY_MCQ_STATE
      if (base.submitted || base.selected == null) return prev
      return {
        ...prev,
        [blockIndex]: { ...base, submitted: true },
      }
    })
  }, [])

  const handleRetry = useCallback((blockIndex: number) => {
    setMcqMap((prev) => {
      const base = prev[blockIndex]
      if (!base || !base.submitted) return prev
      return {
        ...prev,
        [blockIndex]: EMPTY_MCQ_STATE,
      }
    })
  }, [])

  const handleInputSubmit = useCallback(
    (blockIndex: number, block: InputLessonBlock, response: MathAnswer) => {
      setInputMap((prev) => ({ ...prev, [blockIndex]: "checking" }))
      gradeInput(block, response)
        .catch((): InputStatus => "incorrect")
        .then((result: InputStatus) => {
          setInputMap((prev) =>
            prev[blockIndex] === "checking"
              ? { ...prev, [blockIndex]: result }
              : prev
          )
        })
    },
    []
  )

  const handleInputRetry = useCallback((blockIndex: number) => {
    setInputMap((prev) => {
      if (prev[blockIndex] == null) return prev
      const next = { ...prev }
      delete next[blockIndex]
      return next
    })
  }, [])

  const handleRevealNext = useCallback((blockIndex: number) => {
    setRevealMap((prev) => ({
      ...prev,
      [blockIndex]: (prev[blockIndex] ?? 0) + 1,
    }))
  }, [])

  const handleRevealAll = useCallback((blockIndex: number, count: number) => {
    setRevealMap((prev) =>
      prev[blockIndex] === count ? prev : { ...prev, [blockIndex]: count }
    )
  }, [])

  const handleRevealHide = useCallback((blockIndex: number) => {
    setRevealMap((prev) => {
      if (!prev[blockIndex]) return prev
      const next = { ...prev }
      delete next[blockIndex]
      return next
    })
  }, [])

  if (total === 0) return null

  return (
    <div className={cn("space-y-6", className)}>
      <div className="space-y-5">
        {blocks.map((block, index) => {
          if (block.type === "content") {
            return (
              <LazyLessonCard
                key={`c-${index}`}
                root={scrollRoot}
                estimatedHeight={280}
              >
                <ContentCard block={block} />
              </LazyLessonCard>
            )
          }
          if (block.type === "reveal") {
            return (
              <LazyLessonCard
                key={`r-${index}`}
                root={scrollRoot}
                estimatedHeight={240}
              >
                <RevealCard
                  block={block}
                  index={index}
                  shown={revealMap[index] ?? 0}
                  onNext={handleRevealNext}
                  onShowAll={handleRevealAll}
                  onHide={handleRevealHide}
                />
              </LazyLessonCard>
            )
          }
          if (block.type === "input") {
            return (
              <LazyLessonCard
                key={`i-${index}`}
                root={scrollRoot}
                estimatedHeight={300}
              >
                <InputCard
                  block={block}
                  index={index}
                  status={inputMap[index] ?? "idle"}
                  onSubmit={handleInputSubmit}
                  onRetry={handleInputRetry}
                />
              </LazyLessonCard>
            )
          }
          const st = mcqMap[index] ?? EMPTY_MCQ_STATE
          return (
            <LazyLessonCard
              key={`m-${index}`}
              root={scrollRoot}
              estimatedHeight={420}
            >
              <McqCard
                block={block}
                index={index}
                name={`mcq-${lessonId}-${index}`}
                selected={st.selected}
                submitted={st.submitted}
                onSelect={handleSelect}
                onSubmit={handleSubmit}
                onRetry={handleRetry}
              />
            </LazyLessonCard>
          )
        })}
      </div>

      <p className="text-center text-xs text-muted-foreground">
        {total} {total === 1 ? "section" : "sections"}
      </p>
    </div>
  )
}
