import type { QuestionBlock } from "@/features/decks/parse-slide-question"
import type { RevealSlideModel } from "@/features/decks/slide-timeline"
import type { QuestionStateDoc } from "@/features/live/types"

/** A deck question as the game sees it: content slides are skipped. */
export type GameQuestion = {
  slideIndex: number
  /** 1-based position among the deck's questions. */
  number: number
  question: QuestionBlock
}

export function gameQuestionsFromSlides(
  slides: readonly Pick<RevealSlideModel, "question">[]
): GameQuestion[] {
  const out: GameQuestion[] = []
  slides.forEach((slide, slideIndex) => {
    if (slide.question) {
      out.push({ slideIndex, number: out.length + 1, question: slide.question })
    }
  })
  return out
}

export function findGameQuestion(
  questions: readonly GameQuestion[],
  questionKey: string | null | undefined
): GameQuestion | null {
  if (!questionKey) return null
  return questions.find((q) => q.question.questionKey === questionKey) ?? null
}

/** Keys of questions that have been opened (open or revealed) this game. */
export function playedQuestionKeys(
  states: readonly Pick<QuestionStateDoc, "questionKey" | "status">[]
): Set<string> {
  const keys = new Set<string>()
  for (const state of states) {
    if (state.status !== "idle") keys.add(state.questionKey)
  }
  return keys
}

/**
 * The host's "Next question": the first unplayed question after the current
 * one in deck order, wrapping to any earlier unplayed question. null = done.
 */
export function nextUnplayedQuestion(
  questions: readonly GameQuestion[],
  played: ReadonlySet<string>,
  currentKey: string | null
): GameQuestion | null {
  const unplayed = (q: GameQuestion) => !played.has(q.question.questionKey)
  const current = findGameQuestion(questions, currentKey)
  if (current) {
    const after = questions.find(
      (q) => q.slideIndex > current.slideIndex && unplayed(q)
    )
    if (after) return after
  }
  return questions.find(unplayed) ?? null
}
