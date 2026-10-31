"use client"

import { memo, useCallback, useEffect, useMemo, useRef, useState } from "react"
import { Check, X } from "@react-zero-ui/icon-sprite"

import type { MathAnswer } from "@/features/math-input/answer"
import { KmapAnswerInput } from "@/features/math-input/components/kmap-answer-input"
import { MathAnswerFields } from "@/features/math-input/components/math-answer-fields"
import { decodeLogicTable, minimalLoops } from "@/features/math-input/logic"
import { gradeInput } from "@/features/math-input/math-equivalence"
import { LazyLessonCard } from "@/features/takeaway/components/lazy-lesson-card"
import {
  isMcqPickCorrect,
  mcqAnswerKey,
  type LessonBlock,
} from "@/features/takeaway/parse-lesson-blocks"
import { renderLessonBlock } from "@/features/takeaway/render-lesson-blocks"
import { Button, cn } from "@/design-system"

type ContentLessonBlock = Extract<LessonBlock, { type: "content" }>
type McqLessonBlock = Extract<LessonBlock, { type: "mcq" }>
type RevealLessonBlock = Extract<LessonBlock, { type: "reveal" }>
type InputLessonBlock = Extract<LessonBlock, { type: "input" }>

type InputStatus = "idle" | "checking" | "correct" | "incorrect"

type McqUiState = {
  /** Picked options: at most one, or any number on a multi-select. */
  selected: number[]
  submitted: boolean
}

/** Per-question bookkeeping shared by MCQ and input blocks. */
type QuestionMeta = {
  /** Wrong submissions so far. */
  misses: number
  /** The student asked to see the answer after a wrong submission. */
  answerShown: boolean
}

const EMPTY_MCQ_STATE: McqUiState = { selected: [], submitted: false }

/** A checked MCQ whose picks are exactly the answer key. */
function isMcqStateCorrect(block: McqLessonBlock, mcq: McqUiState | undefined) {
  return mcq?.submitted === true && isMcqPickCorrect(mcqAnswerKey(block), mcq.selected)
}
const EMPTY_META: QuestionMeta = { misses: 0, answerShown: false }

const MD_BASE =
  "lesson-md text-base leading-relaxed [&_p]:mb-2 [&_p:last-child]:mb-0"
const MD_INLINE = "[&_p]:mb-0 [&_p]:inline"
const MD_PROMPT =
  "text-lg font-semibold leading-snug sm:text-xl [&_p]:mb-3 [&_.katex-display]:my-3"
/** Explanations and answers: one move per paragraph, with room between. */
const MD_SPACED = "[&_p]:mb-3 [&_.katex-display]:my-3"

/** Options this short (in visible characters) sit two to a row. */
const SHORT_OPTION_CHARS = 24

/** Rough visible length of an option: Markdown and LaTeX markup removed. */
function visibleLength(markdown: string): number {
  return markdown
    .replace(/\\(begin|end)\{[a-z]*matrix\}/g, "")
    .replace(/\\[a-zA-Z]+/g, "")
    .replace(/[$*_`{}\\&^]/g, "")
    .replace(/\s+/g, " ")
    .trim().length
}

const PRAISE = [
  "Nice work.",
  "Exactly right.",
  "Spot on.",
  "You've got it.",
] as const

function praiseFor(index: number, misses: number): string {
  if (misses > 0) return "You worked it out."
  return PRAISE[index % PRAISE.length]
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

type Feedback = "correct" | "incorrect" | null

function LessonCardShell({
  titleHtml,
  fallbackTitle,
  feedback = null,
  children,
}: {
  titleHtml: string
  fallbackTitle: string
  feedback?: Feedback
  children: React.ReactNode
}) {
  return (
    <article
      data-feedback={feedback ?? undefined}
      className="feedback-frame flex flex-col gap-5 p-5 sm:p-7"
    >
      <h2 className="text-sm font-extrabold text-muted-foreground">
        {titleHtml ? <SafeHtml html={titleHtml} inline /> : fallbackTitle}
      </h2>
      {children}
    </article>
  )
}

/** Green or yellow strip under a question once it has been checked. */
function FeedbackBar({
  tone,
  title,
  line,
  children,
}: {
  tone: "correct" | "incorrect"
  title: string
  line: string
  children?: React.ReactNode
}) {
  const correct = tone === "correct"
  return (
    <div
      className={cn(
        "animate-pop flex flex-col gap-3 rounded-2xl px-4 py-3 sm:flex-row sm:items-center",
        correct
          ? "bg-success-soft in-[.live-frost]:bg-[rgb(222_247_234/0.85)]"
          : "bg-warning-soft in-[.live-frost]:bg-[rgb(255_238_220/0.85)]"
      )}
    >
      <div role="status" className="flex min-w-0 flex-1 items-center gap-3">
        <span
          className={cn(
            "flex size-8 shrink-0 items-center justify-center rounded-full",
            correct
              ? "bg-success text-success-foreground"
              : "bg-warning text-warning-foreground"
          )}
        >
          {correct ? (
            <Check className="size-4.5" strokeWidth={3} aria-hidden />
          ) : (
            <X className="size-4.5" strokeWidth={3} aria-hidden />
          )}
        </span>
        <p className="min-w-0">
          <span className="block font-extrabold">{title}</span>
          <span className="block text-sm text-foreground/75">{line}</span>
        </p>
      </div>
      {children ? (
        <div className="flex flex-wrap gap-2 sm:shrink-0">{children}</div>
      ) : null}
    </div>
  )
}

function ExplanationBox({ html }: { html: string }) {
  return (
    <div className="animate-pop rounded-2xl border-2 border-border bg-muted/40 px-4 py-3 in-[.live-frost]:border in-[.live-frost]:border-white/70 in-[.live-frost]:bg-white/50">
      <p className="mb-1 text-sm font-extrabold">Why</p>
      <SafeHtml
        html={html}
        className={cn("text-[0.9375rem] text-foreground/85", MD_SPACED)}
      />
    </div>
  )
}

function AnswerBox({ html, children }: { html: string; children?: React.ReactNode }) {
  return (
    <div className="animate-pop rounded-2xl border-2 border-success/50 bg-success-soft/60 px-4 py-3 in-[.live-frost]:border in-[.live-frost]:border-[rgb(34_168_106/0.5)] in-[.live-frost]:bg-[rgb(222_247_234/0.7)]">
      <p className="mb-1 text-sm font-extrabold text-success-edge">Answer</p>
      {children}
      <SafeHtml html={html} className={cn("math-scroll-x", MD_SPACED)} />
    </div>
  )
}

/** A grouping question's answer drawn as loops on its K-map. */
function KmapLoopsAnswer({ block }: { block: InputLessonBlock }) {
  const logic = block.logic
  const want = block.fields[0]?.answers[0]
  const table = want?.kind === "expression" ? decodeLogicTable(want.latex) : null
  if (logic?.mode !== "group" || !table) return null
  return (
    <KmapAnswerInput
      spec={logic}
      given={table}
      initialLoops={minimalLoops(logic.vars.length, table, logic.minimal ?? "sop")}
      onChange={() => {}}
      disabled
      className="mb-2"
    />
  )
}

function ContinueButton({ onContinue }: { onContinue?: () => void }) {
  if (!onContinue) return null
  return (
    <Button
      type="button"
      variant="success"
      size="lg"
      className="min-w-36"
      onClick={onContinue}
    >
      Continue
    </Button>
  )
}

const ContentCard = memo(function ContentCard({
  block,
  onContinue,
}: {
  block: ContentLessonBlock
  onContinue?: () => void
}) {
  const rendered = useMemo(() => renderLessonBlock(block), [block])
  return (
    <LessonCardShell titleHtml={rendered.titleHtml} fallbackTitle="Lesson">
      {rendered.bodyHtml ? <SafeHtml html={rendered.bodyHtml} /> : null}
      {onContinue ? (
        <div className="flex justify-end">
          <ContinueButton onContinue={onContinue} />
        </div>
      ) : null}
    </LessonCardShell>
  )
})

const McqCard = memo(function McqCard({
  block,
  index,
  name,
  selected: pickedIndex,
  submitted: wasSubmitted,
  answered = false,
  meta,
  onSelect,
  onSubmit,
  onRetry,
  onShowAnswer,
  onContinue,
}: {
  block: McqLessonBlock
  index: number
  name: string
  selected: number[]
  submitted: boolean
  /** Show the question already solved: correct option marked, Why open, no controls. */
  answered?: boolean
  meta: QuestionMeta
  onSelect: (blockIndex: number, option: number, multi: boolean) => void
  onSubmit: (blockIndex: number) => void
  onRetry: (blockIndex: number) => void
  onShowAnswer: (blockIndex: number) => void
  onContinue?: () => void
}) {
  const rendered = useMemo(() => renderLessonBlock(block), [block])
  const [whyShown, setWhyShown] = useState(false)
  const submitted = answered || wasSubmitted
  const multi = rendered.multi
  const selected = answered ? rendered.answerKey : pickedIndex
  const correct = submitted && isMcqPickCorrect(rendered.answerKey, selected)
  const wrong = submitted && selected.length > 0 && !correct
  const revealCorrect = correct || (wrong && meta.answerShown)
  const feedback: Feedback = answered
    ? null
    : correct
      ? "correct"
      : wrong
        ? "incorrect"
        : null
  const shortOptions = block.options.every(
    (option) => visibleLength(option) <= SHORT_OPTION_CHARS
  )

  return (
    <LessonCardShell
      titleHtml={rendered.titleHtml}
      fallbackTitle="Question"
      feedback={feedback}
    >
      <SafeHtml html={rendered.promptHtml} className={MD_PROMPT} />

      <fieldset>
        <legend
          className={
            multi ? "mb-3 text-sm font-extrabold text-muted-foreground" : "sr-only"
          }
        >
          {multi ? "Select all that apply" : "Pick one answer"}
        </legend>
        <ul className={cn("grid gap-3", shortOptions && "grid-cols-2")}>
          {rendered.optionHtml.map((optionHtml, i) => {
            const id = `${name}-opt-${i}`
            const isPicked = selected.includes(i)
            const isAnswer = rendered.answerKey.includes(i)
            const tone =
              submitted && isPicked && isAnswer
                ? "correct"
                : submitted && isPicked
                  ? "incorrect"
                  : revealCorrect && isAnswer
                    ? "correct"
                    : submitted
                      ? "muted"
                      : isPicked
                        ? "selected"
                        : undefined
            return (
              <li key={i}>
                <label
                  htmlFor={id}
                  data-tone={tone}
                  className={cn(
                    "answer-tile flex items-center gap-3 px-4 py-3.5",
                    submitted && "cursor-default",
                    tone === "incorrect" && "animate-nudge"
                  )}
                >
                  <input
                    type={multi ? "checkbox" : "radio"}
                    id={id}
                    name={name}
                    checked={isPicked}
                    disabled={submitted}
                    onChange={() => onSelect(index, i, multi)}
                    className="sr-only"
                  />
                  <span className="answer-key" aria-hidden>
                    {i + 1}
                  </span>
                  <SafeHtml
                    html={optionHtml}
                    inline
                    className="min-w-0 flex-1 font-medium"
                  />
                </label>
              </li>
            )
          })}
        </ul>
      </fieldset>

      {answered ? null : !submitted ? (
        <div className="flex justify-end">
          <Button
            type="button"
            size="lg"
            className="min-w-36"
            disabled={selected.length === 0}
            onClick={() => onSubmit(index)}
          >
            Check
          </Button>
        </div>
      ) : correct ? (
        <FeedbackBar
          tone="correct"
          title="Correct!"
          line={praiseFor(index, meta.misses)}
        >
          {rendered.explanationHtml ? (
            <Button
              type="button"
              variant="secondary"
              size="lg"
              aria-pressed={whyShown}
              onClick={() => setWhyShown((v) => !v)}
            >
              Why?
            </Button>
          ) : null}
          <ContinueButton onContinue={onContinue} />
        </FeedbackBar>
      ) : (
        <FeedbackBar
          tone="incorrect"
          title="Not quite"
          line={
            meta.answerShown
              ? multi
                ? "The right answers are marked in green."
                : "The right answer is marked in green."
              : "Have another go, or see the answer."
          }
        >
          {!meta.answerShown ? (
            <Button
              type="button"
              variant="secondary"
              size="lg"
              onClick={() => onShowAnswer(index)}
            >
              See answer
            </Button>
          ) : null}
          <Button
            type="button"
            variant="warning"
            size="lg"
            onClick={() => {
              setWhyShown(false)
              onRetry(index)
            }}
          >
            Try again
          </Button>
          {meta.answerShown ? <ContinueButton onContinue={onContinue} /> : null}
        </FeedbackBar>
      )}

      {rendered.explanationHtml &&
      (answered || (correct && whyShown) || (wrong && meta.answerShown)) ? (
        <ExplanationBox html={rendered.explanationHtml} />
      ) : null}
    </LessonCardShell>
  )
})

const RevealCard = memo(function RevealCard({
  block,
  index,
  shown,
  onNext,
  onShowAll,
  onHide,
  onContinue,
}: {
  block: RevealLessonBlock
  index: number
  /** How many steps are visible (the answer counts as the last step). */
  shown: number
  onNext: (blockIndex: number) => void
  onShowAll: (blockIndex: number, total: number) => void
  onHide: (blockIndex: number) => void
  onContinue?: () => void
}) {
  const rendered = useMemo(() => renderLessonBlock(block), [block])
  const hasAnswer = rendered.answerHtml !== ""
  const total = rendered.stepHtml.length + (hasAnswer ? 1 : 0)
  const visibleSteps = rendered.stepHtml.slice(0, shown)
  const answerVisible = hasAnswer && shown >= total
  const done = shown >= total

  return (
    <LessonCardShell titleHtml={rendered.titleHtml} fallbackTitle="Question">
      <SafeHtml html={rendered.promptHtml} className={MD_PROMPT} />

      {shown > 0 ? (
        <ol className="space-y-3">
          {visibleSteps.map((stepHtml, i) => (
            <li
              key={i}
              className="flex animate-in gap-3 rounded-2xl bg-muted/50 px-4 py-3 duration-200 fade-in slide-in-from-top-1"
            >
              <span className="answer-key" aria-hidden>
                {i + 1}
              </span>
              <SafeHtml
                html={stepHtml}
                className="math-scroll-x min-w-0 flex-1 self-center"
              />
            </li>
          ))}
          {answerVisible ? (
            <li className="list-none">
              <AnswerBox html={rendered.answerHtml} />
            </li>
          ) : null}
        </ol>
      ) : null}

      <div className="flex flex-wrap items-center gap-2">
        {shown === 0 ? (
          <Button type="button" size="lg" onClick={() => onNext(index)}>
            Reveal answer
          </Button>
        ) : null}
        {shown > 0 && !done ? (
          <Button type="button" size="lg" onClick={() => onNext(index)}>
            {shown === total - 1 && hasAnswer ? "Show answer" : "Next step"}
          </Button>
        ) : null}
        {!done ? (
          <Button
            type="button"
            size="lg"
            variant="ghost"
            onClick={() => onShowAll(index, total)}
          >
            Show all
          </Button>
        ) : (
          <Button
            type="button"
            size="lg"
            variant="outline"
            onClick={() => onHide(index)}
          >
            Hide
          </Button>
        )}
        {shown > 0 ? (
          <span className="text-sm font-bold text-muted-foreground tabular-nums">
            {Math.min(shown, total)} of {total}
          </span>
        ) : null}
        {onContinue ? (
          <span className="ml-auto">
            <ContinueButton onContinue={onContinue} />
          </span>
        ) : null}
      </div>
    </LessonCardShell>
  )
})

const InputCard = memo(function InputCard({
  block,
  index,
  status,
  answered = false,
  meta,
  onSubmit,
  onRetry,
  onShowAnswer,
  onContinue,
}: {
  block: InputLessonBlock
  index: number
  status: InputStatus
  /** Show the question already solved: answer and Why open, no controls. */
  answered?: boolean
  meta: QuestionMeta
  onSubmit: (
    blockIndex: number,
    block: InputLessonBlock,
    responses: MathAnswer[]
  ) => void
  onRetry: (blockIndex: number) => void
  onShowAnswer: (blockIndex: number) => void
  onContinue?: () => void
}) {
  const rendered = useMemo(() => renderLessonBlock(block), [block])
  const [response, setResponse] = useState<MathAnswer[] | null>(null)
  const [whyShown, setWhyShown] = useState(false)

  const locked = answered || status !== "idle"
  const submitted = status === "correct" || status === "incorrect"
  const feedback: Feedback = answered
    ? null
    : status === "correct"
      ? "correct"
      : status === "incorrect"
        ? "incorrect"
        : null

  const submit = () => {
    if (response) onSubmit(index, block, response)
  }

  return (
    <LessonCardShell
      titleHtml={rendered.titleHtml}
      fallbackTitle="Question"
      feedback={feedback}
    >
      <SafeHtml html={rendered.promptHtml} className={MD_PROMPT} />

      <MathAnswerFields
        spec={block}
        onChange={setResponse}
        reveal={status === "incorrect" && meta.answerShown}
        disabled={locked}
      />

      {answered ? null : !submitted ? (
        <div className="flex justify-end">
          <Button
            type="button"
            size="lg"
            className="min-w-36"
            disabled={response == null || status === "checking"}
            onClick={submit}
          >
            {status === "checking" ? "Checking…" : "Check"}
          </Button>
        </div>
      ) : status === "correct" ? (
        <FeedbackBar
          tone="correct"
          title="Correct!"
          line={praiseFor(index, meta.misses)}
        >
          {rendered.explanationHtml ? (
            <Button
              type="button"
              variant="secondary"
              size="lg"
              aria-pressed={whyShown}
              onClick={() => setWhyShown((v) => !v)}
            >
              Why?
            </Button>
          ) : null}
          <ContinueButton onContinue={onContinue} />
        </FeedbackBar>
      ) : (
        <FeedbackBar
          tone="incorrect"
          title="Not quite"
          line={
            meta.answerShown
              ? "Compare your answer with the one below."
              : "Have another go, or see the answer."
          }
        >
          {!meta.answerShown ? (
            <Button
              type="button"
              variant="secondary"
              size="lg"
              onClick={() => onShowAnswer(index)}
            >
              See answer
            </Button>
          ) : null}
          <Button
            type="button"
            variant="warning"
            size="lg"
            onClick={() => {
              setWhyShown(false)
              onRetry(index)
            }}
          >
            Try again
          </Button>
          {meta.answerShown ? <ContinueButton onContinue={onContinue} /> : null}
        </FeedbackBar>
      )}

      {answered || (status === "incorrect" && meta.answerShown) ? (
        <AnswerBox html={rendered.answerHtml}>
          <KmapLoopsAnswer block={block} />
        </AnswerBox>
      ) : null}
      {rendered.explanationHtml &&
      (answered ||
        (status === "correct" && whyShown) ||
        (status === "incorrect" && meta.answerShown)) ? (
        <ExplanationBox html={rendered.explanationHtml} />
      ) : null}
    </LessonCardShell>
  )
})

/**
 * Answer state for every block in a lesson, kept above the cards so it
 * survives a card being hidden and shown again.
 */
export function useLessonBlockState({
  onResult,
}: {
  /** Called once per checked answer, e.g. to play a sound. */
  onResult?: (correct: boolean) => void
} = {}) {
  const [mcqMap, setMcqMap] = useState<Record<number, McqUiState>>({})
  const [revealMap, setRevealMap] = useState<Record<number, number>>({})
  const [inputMap, setInputMap] = useState<Record<number, InputStatus>>({})
  const [metaMap, setMetaMap] = useState<Record<number, QuestionMeta>>({})
  const onResultRef = useRef(onResult)
  useEffect(() => {
    onResultRef.current = onResult
  }, [onResult])

  const recordResult = useCallback((blockIndex: number, correct: boolean) => {
    onResultRef.current?.(correct)
    if (correct) return
    setMetaMap((prev) => {
      const base = prev[blockIndex] ?? EMPTY_META
      return { ...prev, [blockIndex]: { ...base, misses: base.misses + 1 } }
    })
  }, [])

  const handlers = useMemo(() => {
    const showAnswer = (blockIndex: number) => {
      setMetaMap((prev) => {
        const base = prev[blockIndex] ?? EMPTY_META
        if (base.answerShown) return prev
        return { ...prev, [blockIndex]: { ...base, answerShown: true } }
      })
    }
    const hideAnswer = (blockIndex: number) => {
      setMetaMap((prev) => {
        const base = prev[blockIndex]
        if (!base?.answerShown) return prev
        return { ...prev, [blockIndex]: { ...base, answerShown: false } }
      })
    }
    return {
      mcqSelect: (blockIndex: number, option: number, multi = false) => {
        setMcqMap((prev) => {
          const base = prev[blockIndex] ?? EMPTY_MCQ_STATE
          if (base.submitted) return prev
          // A multi-select toggles the option; a single pick replaces it.
          const selected = multi
            ? base.selected.includes(option)
              ? base.selected.filter((i) => i !== option)
              : [...base.selected, option]
            : [option]
          if (!multi && base.selected.length === 1 && base.selected[0] === option) {
            return prev
          }
          return { ...prev, [blockIndex]: { ...base, selected } }
        })
      },
      mcqSubmit: (blockIndex: number) => {
        setMcqMap((prev) => {
          const base = prev[blockIndex] ?? EMPTY_MCQ_STATE
          if (base.submitted || base.selected.length === 0) return prev
          return { ...prev, [blockIndex]: { ...base, submitted: true } }
        })
      },
      mcqRetry: (blockIndex: number) => {
        hideAnswer(blockIndex)
        setMcqMap((prev) => {
          const base = prev[blockIndex]
          if (!base || !base.submitted) return prev
          return { ...prev, [blockIndex]: EMPTY_MCQ_STATE }
        })
      },
      inputSubmit: (
        blockIndex: number,
        block: InputLessonBlock,
        responses: MathAnswer[]
      ) => {
        setInputMap((prev) => ({ ...prev, [blockIndex]: "checking" }))
        gradeInput(block, responses)
          .catch((): InputStatus => "incorrect")
          .then((result: InputStatus) => {
            let applied = false
            setInputMap((prev) => {
              if (prev[blockIndex] !== "checking") return prev
              applied = true
              return { ...prev, [blockIndex]: result }
            })
            if (applied) recordResult(blockIndex, result === "correct")
          })
      },
      inputRetry: (blockIndex: number) => {
        hideAnswer(blockIndex)
        setInputMap((prev) => {
          if (prev[blockIndex] == null) return prev
          const next = { ...prev }
          delete next[blockIndex]
          return next
        })
      },
      showAnswer,
      revealNext: (blockIndex: number) => {
        setRevealMap((prev) => ({
          ...prev,
          [blockIndex]: (prev[blockIndex] ?? 0) + 1,
        }))
      },
      revealAll: (blockIndex: number, count: number) => {
        setRevealMap((prev) =>
          prev[blockIndex] === count ? prev : { ...prev, [blockIndex]: count }
        )
      },
      revealHide: (blockIndex: number) => {
        setRevealMap((prev) => {
          if (!prev[blockIndex]) return prev
          const next = { ...prev }
          delete next[blockIndex]
          return next
        })
      },
    }
  }, [recordResult])

  const reset = useCallback(() => {
    setMcqMap({})
    setRevealMap({})
    setInputMap({})
    setMetaMap({})
  }, [])

  return { mcqMap, revealMap, inputMap, metaMap, handlers, recordResult, reset }
}

export type LessonBlockState = ReturnType<typeof useLessonBlockState>

/** Whether a student can move past this block in a step-by-step lesson. */
export function isBlockDone(
  block: LessonBlock,
  index: number,
  state: LessonBlockState
): boolean {
  if (block.type === "content" || block.type === "reveal") return true
  const meta = state.metaMap[index] ?? EMPTY_META
  if (block.type === "input") {
    const status = state.inputMap[index]
    return status === "correct" || (status === "incorrect" && meta.answerShown)
  }
  const mcq = state.mcqMap[index] ?? EMPTY_MCQ_STATE
  if (!mcq.submitted) return false
  return isMcqStateCorrect(block, mcq) || meta.answerShown
}

/** Whether this MCQ block has been checked and answered right. */
export function isMcqAnsweredCorrectly(
  block: McqLessonBlock,
  index: number,
  state: LessonBlockState
): boolean {
  return isMcqStateCorrect(block, state.mcqMap[index])
}

/** Questions answered correctly with no wrong attempt before. */
export function countFirstTryCorrect(
  blocks: LessonBlock[],
  state: LessonBlockState
): { firstTry: number; questions: number } {
  let firstTry = 0
  let questions = 0
  blocks.forEach((block, index) => {
    if (block.type !== "mcq" && block.type !== "input") return
    questions += 1
    const meta = state.metaMap[index] ?? EMPTY_META
    if (meta.misses > 0) return
    const correct =
      block.type === "input"
        ? state.inputMap[index] === "correct"
        : isMcqStateCorrect(block, state.mcqMap[index])
    if (correct) firstTry += 1
  })
  return { firstTry, questions }
}

/** One lesson block as a card, wired to the shared lesson state. */
export function LessonBlockCard({
  block,
  index,
  lessonId,
  state,
  answered = false,
  onContinue,
}: {
  block: LessonBlock
  index: number
  lessonId: string
  state: LessonBlockState
  /** Render questions already solved (authoring previews). */
  answered?: boolean
  onContinue?: () => void
}) {
  const { handlers, recordResult } = state
  const mcq = state.mcqMap[index] ?? EMPTY_MCQ_STATE
  const mcqBlock = block.type === "mcq" ? block : null

  const onMcqSubmit = useCallback(
    (blockIndex: number) => {
      if (!mcqBlock || mcq.submitted || mcq.selected.length === 0) return
      handlers.mcqSubmit(blockIndex)
      recordResult(blockIndex, isMcqPickCorrect(mcqAnswerKey(mcqBlock), mcq.selected))
    },
    [handlers, recordResult, mcq.submitted, mcq.selected, mcqBlock]
  )

  if (block.type === "content") {
    return <ContentCard block={block} onContinue={onContinue} />
  }
  if (block.type === "reveal") {
    return (
      <RevealCard
        block={block}
        index={index}
        shown={state.revealMap[index] ?? 0}
        onNext={handlers.revealNext}
        onShowAll={handlers.revealAll}
        onHide={handlers.revealHide}
        onContinue={onContinue}
      />
    )
  }
  if (block.type === "input") {
    return (
      <InputCard
        block={block}
        index={index}
        status={state.inputMap[index] ?? "idle"}
        answered={answered}
        meta={state.metaMap[index] ?? EMPTY_META}
        onSubmit={handlers.inputSubmit}
        onRetry={handlers.inputRetry}
        onShowAnswer={handlers.showAnswer}
        onContinue={isBlockDone(block, index, state) ? onContinue : undefined}
      />
    )
  }
  return (
    <McqCard
      block={block}
      index={index}
      name={`mcq-${lessonId}-${index}`}
      selected={mcq.selected}
      submitted={mcq.submitted}
      answered={answered}
      meta={state.metaMap[index] ?? EMPTY_META}
      onSelect={handlers.mcqSelect}
      onSubmit={onMcqSubmit}
      onRetry={handlers.mcqRetry}
      onShowAnswer={handlers.showAnswer}
      onContinue={isBlockDone(block, index, state) ? onContinue : undefined}
    />
  )
}

type Props = {
  blocks: LessonBlock[]
  lessonId: string
  className?: string
  /** Scroll container for lazy card mounting (defaults to the viewport). */
  scrollRoot?: Element | null
  /** Render questions already solved, for skimming (authoring previews). */
  answered?: boolean
}

const ESTIMATED_HEIGHT: Record<LessonBlock["type"], number> = {
  content: 280,
  reveal: 260,
  input: 320,
  mcq: 440,
}

/** Every block of a lesson stacked on one scrolling page (editor preview). */
export function LessonBlockRunner({
  blocks,
  lessonId,
  className,
  scrollRoot = null,
  answered = false,
}: Props) {
  const state = useLessonBlockState()
  const total = blocks.length

  if (total === 0) return null

  return (
    <div className={cn("space-y-6", className)}>
      <div className="space-y-5">
        {blocks.map((block, index) => (
          <LazyLessonCard
            key={`${block.type}-${index}`}
            root={scrollRoot}
            estimatedHeight={ESTIMATED_HEIGHT[block.type]}
          >
            <LessonBlockCard
              block={block}
              index={index}
              lessonId={lessonId}
              state={state}
              answered={answered}
            />
          </LazyLessonCard>
        ))}
      </div>

      <p className="text-center text-xs text-muted-foreground">
        {total} {total === 1 ? "section" : "sections"}
      </p>
    </div>
  )
}
