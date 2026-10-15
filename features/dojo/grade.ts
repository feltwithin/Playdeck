import type { ServedItemPayload } from "@/convex/dojo/student/practice"
import {
  INPUT_CORRECT_INDEX,
  INPUT_INCORRECT_INDEX,
  INPUT_OPTIONS,
  type QuestionBlock,
} from "@/features/decks/parse-slide-question"
import { fieldsToLatex } from "@/features/math-input/answer"
import { isMcqPickCorrect } from "@/features/takeaway/parse-lesson-blocks"
import {
  gradeInput,
  type InputResponse,
} from "@/features/math-input/math-equivalence"

/**
 * The client grader for Dojo practice (SPEC decision 6): the browser grades
 * against the key that shipped with the served item, so feedback is instant.
 * `submitAttempt` stores the raw response and this result.
 */

export type DojoResponse =
  | { kind: "option"; index: number }
  /** A multi-select: every option ticked (canonical indices). */
  | { kind: "options"; indices: number[] }
  | { kind: "math"; value: InputResponse[] }

export type DojoGrade = {
  correct: boolean
  /** The tagged mistake of a wrong MCQ option (tag + message from the topic). */
  mistake?: string
  mistakeMessage?: string
}

export async function gradeServedItem(
  item: Pick<
    ServedItemPayload,
    "format" | "correctIndex" | "correctIndices" | "options" | "answerSpec"
  >,
  response: DojoResponse
): Promise<DojoGrade> {
  if (response.kind === "option") {
    if (item.format !== "mcq" || item.correctIndex === undefined) {
      throw new Error("This question takes a typed answer.")
    }
    if (item.correctIndices) {
      throw new Error("This question takes every option that applies.")
    }
    return savedGrade(item, response, response.index === item.correctIndex)
  }
  if (response.kind === "options") {
    if (item.format !== "mcq" || !item.correctIndices) {
      throw new Error("This question takes a single answer.")
    }
    // All or nothing: exactly the correct options, no more and no fewer.
    return {
      correct: isMcqPickCorrect(item.correctIndices, response.indices),
    }
  }
  if (item.format !== "input" || !item.answerSpec) {
    throw new Error("This question takes a multiple-choice answer.")
  }
  const result = await gradeInput(item.answerSpec, response.value)
  return { correct: result === "correct" }
}

/**
 * The grade of an answer saved earlier (the page reloaded since): the stored
 * result, with the chosen option's mistake message.
 */
export function savedGrade(
  item: Pick<ServedItemPayload, "options">,
  response: DojoResponse,
  correct: boolean
): DojoGrade {
  const option =
    response.kind === "option" ? item.options?.[response.index] : undefined
  return correct || !option?.mistake
    ? { correct }
    : {
        correct,
        mistake: option.mistake,
        mistakeMessage: option.mistakeMessage,
      }
}

/** The student's typed answer as one LaTeX string (for their result tile). */
export function responseLatex(
  item: Pick<ServedItemPayload, "answerSpec">,
  response: DojoResponse
): string | null {
  if (response.kind !== "math" || !item.answerSpec) return null
  return fieldsToLatex(item.answerSpec, response.value)
}

/** The student's encoded drawing answer (plot, box plot, Venn), for the result picture. */
export function responseRaw(response: DojoResponse): InputResponse[] | null {
  return response.kind === "math" ? response.value : null
}

/**
 * Shapes a served item as the live-deck `QuestionBlock`, so Dojo renders
 * through the same `QuestionSlideCard` (tiles, KaTeX, typed input, result).
 * The key includes `servedAtMs`, so each serve reshuffles the options.
 */
export function servedItemToQuestionBlock(
  item: ServedItemPayload
): QuestionBlock {
  const typed = item.format === "input" && item.answerSpec
  return {
    type: "question",
    questionKey: `${item.itemId}:${item.servedAtMs}`,
    kicker: item.title,
    prompt: item.prompt,
    options: typed
      ? INPUT_OPTIONS
      : (item.options ?? []).map((o, i) => ({
          text: o.markdown,
          isCorrect: item.correctIndices
            ? item.correctIndices.includes(i)
            : i === item.correctIndex,
        })),
    correctOptionIndex: typed ? INPUT_CORRECT_INDEX : (item.correctIndex ?? 0),
    explanation: item.explanation || undefined,
    ...(typed ? { input: item.answerSpec } : {}),
  }
}

/** The question card's own-result index for a typed answer. */
export function typedResultIndex(correct: boolean): number {
  return correct ? INPUT_CORRECT_INDEX : INPUT_INCORRECT_INDEX
}
