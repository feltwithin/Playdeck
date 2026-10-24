import { parseQuestionSlideBody } from "@/features/decks/parse-slide-question"
import type { LessonBlock } from "@/features/takeaway/parse-lesson-blocks"

/** A question slide saved from a live deck: its Markdown as the teacher wrote it. */
export type SavedQuestionSlide = {
  slideIndex: number
  title: string
  body: string
}

/**
 * Saved deck questions as TakeAway cards, in deck order. MCQs keep their
 * 2–6 options and typed questions their answer spec; the explanation is
 * the deck's own `**Explain:**`. Slides that no longer parse are skipped.
 */
export function savedQuestionsToLessonBlocks(
  slides: readonly SavedQuestionSlide[]
): LessonBlock[] {
  const blocks: LessonBlock[] = []
  for (const slide of [...slides].sort((a, b) => a.slideIndex - b.slideIndex)) {
    const parsed = parseQuestionSlideBody({
      slideTitle: slide.title,
      body: slide.body,
    })
    if (parsed.kind !== "question") continue
    const question = parsed.block
    const title = question.kicker ?? (slide.title.trim() || undefined)
    const explanation = question.explanation ?? ""
    if (question.input) {
      blocks.push({
        ...question.input,
        type: "input",
        ...(title != null ? { title } : {}),
        prompt: question.prompt,
        explanation,
      })
      continue
    }
    blocks.push({
      type: "mcq",
      ...(title != null ? { title } : {}),
      prompt: question.prompt,
      options: question.options.map((o) => o.text),
      correctIndex: question.correctOptionIndex,
      explanation,
    })
  }
  return blocks
}
