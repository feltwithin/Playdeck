"use client"

import { useMemo, useState } from "react"

import type { Id } from "@/convex/_generated/dataModel"
import type { ServedItemPayload } from "@/convex/dojo/student/practice"
import { Button, Textarea } from "@/design-system"
import { slideMarkdownToSafeHtml } from "@/features/decks/render-slide-markdown"
import { parseTopic, type ParsedItem } from "@/features/dojo/content/parse-topic"
import {
  EXERCISE_TYPES,
  SAMPLE_LINE_OFFSET,
  sampleTopicMarkdown,
} from "@/features/dojo/exercise-types"
import {
  gradeServedItem,
  responseLatex,
  responseRaw,
  servedItemToQuestionBlock,
  typedResultIndex,
  type DojoGrade,
  type DojoResponse,
} from "@/features/dojo/grade"
import { QuestionSlideCard } from "@/features/slides/question-slide-card"

import { SolutionSteps } from "../solution-steps"
import { StudioHeader } from "./studio-ui"

/**
 * /studio/dojo/preview: every exercise type with an editable sample, played
 * exactly as in practice and graded in the browser. Nothing is saved.
 */
export function ExercisePreviewPage() {
  const [typeId, setTypeId] = useState(EXERCISE_TYPES[0].id)
  const type = EXERCISE_TYPES.find((t) => t.id === typeId) ?? EXERCISE_TYPES[0]
  // Edits per type, so switching back keeps them.
  const [edits, setEdits] = useState<Record<string, string>>({})
  const source = edits[type.id] ?? type.sample

  const parsed = parseTopic(sampleTopicMarkdown(source))
  const item = parsed.topic?.items[0] ?? null
  // Warnings are about the KP's pool size, which means nothing for one sample.
  const issues = parsed.errors.map((issue) => ({
    ...issue,
    line: issue.line - SAMPLE_LINE_OFFSET,
  }))

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-8 sm:px-6">
      <StudioHeader
        back={{ href: "/studio/dojo", label: "Dojo Studio" }}
        title="Exercise types"
        subtitle="Try each type as a student sees it. Edit the sample to test syntax; nothing is saved."
      />
      <label className="block max-w-xs space-y-1.5 text-sm">
        <span className="font-medium">Type</span>
        <select
          className="block h-9 w-full rounded-sm border border-border bg-background px-2 text-sm"
          value={type.id}
          onChange={(e) => setTypeId(e.target.value)}
        >
          {EXERCISE_TYPES.map((t) => (
            <option key={t.id} value={t.id}>
              {t.label}
            </option>
          ))}
        </select>
      </label>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="min-w-0 space-y-3">
          <div
            className="lesson-md text-sm text-muted-foreground"
            dangerouslySetInnerHTML={{ __html: slideMarkdownToSafeHtml(type.syntax) }}
          />
          <Textarea
            aria-label="Sample item Markdown"
            className="min-h-80 font-mono text-xs"
            spellCheck={false}
            value={source}
            onChange={(e) => setEdits((prev) => ({ ...prev, [type.id]: e.target.value }))}
          />
          <div className="flex items-center justify-between gap-3">
            {issues.length > 0 ? (
              <ul className="space-y-1 text-xs text-destructive">
                {issues.map((issue, i) => (
                  <li key={i}>
                    Line {issue.line}: {issue.message}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-xs text-muted-foreground">Parses cleanly.</p>
            )}
            {edits[type.id] != null ? (
              <Button
                variant="outline"
                size="sm"
                onClick={() =>
                  setEdits((prev) => {
                    const next = { ...prev }
                    delete next[type.id]
                    return next
                  })
                }
              >
                Reset sample
              </Button>
            ) : null}
          </div>
        </section>

        <section className="min-w-0">
          {item ? (
            // Remount on every edit so a changed item starts unanswered.
            <PreviewPlayer key={source} item={item} />
          ) : (
            <p className="rounded-sm border border-dashed border-border p-6 text-sm text-muted-foreground">
              Fix the errors to see the item.
            </p>
          )}
        </section>
      </div>
    </div>
  )
}

/** A parsed item shaped as a served one, so it renders and grades as in practice. */
function toServed(item: ParsedItem): ServedItemPayload {
  return {
    itemId: item.id as Id<"dojoItems">,
    kpId: item.kp as Id<"dojoKps">,
    mode: "practice",
    servedAtMs: 0,
    difficulty: item.difficulty,
    format: item.format,
    ...(item.title != null ? { title: item.title } : {}),
    prompt: item.prompt,
    ...(item.options ? { options: item.options } : {}),
    ...(item.correctIndex != null ? { correctIndex: item.correctIndex } : {}),
    ...(item.correctIndices ? { correctIndices: item.correctIndices } : {}),
    ...(item.answerSpec ? { answerSpec: item.answerSpec } : {}),
    explanation: item.explanation,
    ...(item.solutionSteps ? { solutionSteps: item.solutionSteps } : {}),
    answerHash: "",
  }
}

function PreviewPlayer({ item }: { item: ParsedItem }) {
  const served = useMemo(() => toServed(item), [item])
  const [attempt, setAttempt] = useState(0)
  const [answered, setAnswered] = useState<{ response: DojoResponse; grade: DojoGrade } | null>(
    null
  )
  const [error, setError] = useState<string | null>(null)
  // A new attempt reshuffles the options, as a new serve would.
  const block = useMemo(
    () => servedItemToQuestionBlock({ ...served, servedAtMs: attempt }),
    [served, attempt]
  )
  const typed = served.format === "input"

  async function answer(response: DojoResponse) {
    setError(null)
    try {
      setAnswered({ response, grade: await gradeServedItem(served, response) })
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err))
    }
  }

  const myAnswer = !answered
    ? null
    : typed
      ? typedResultIndex(answered.grade.correct)
      : answered.response.kind === "option"
        ? answered.response.index
        : null
  const steps = served.solutionSteps ?? []

  return (
    <div className="space-y-4">
      <div className="rounded-sm border border-border p-4 [&_.mb-6:last-child]:mb-0">
        <QuestionSlideCard
          key={attempt}
          layout="overlay"
          variant="audience"
          block={block}
          state="open"
          instantFeedback
          showExplanation={steps.length === 0}
          selfResultFootnote={null}
          counts={block.options.map(() => 0)}
          answeredCount={0}
          myAnswer={myAnswer}
          myAnswers={answered?.response.kind === "options" ? answered.response.indices : null}
          myAnswerLatex={answered ? responseLatex(served, answered.response) : null}
          myAnswerRaw={answered ? responseRaw(answered.response) : null}
          audienceAccountId="preview"
          accountReady
          onSubmit={(index) => void answer({ kind: "option", index })}
          onSubmitMany={(indices) => void answer({ kind: "options", indices })}
          onSubmitInput={(value) => void answer({ kind: "math", value })}
        />
      </div>
      {error ? <p className="text-sm text-destructive">{error}</p> : null}
      {answered ? (
        <>
          <p className="text-sm font-medium">
            {answered.grade.correct ? "Graded correct." : "Graded incorrect."}
          </p>
          {steps.length > 0 ? <SolutionSteps steps={steps} /> : null}
          <Button
            variant="outline"
            onClick={() => {
              setAnswered(null)
              setAttempt((n) => n + 1)
            }}
          >
            Try again
          </Button>
        </>
      ) : null}
    </div>
  )
}
