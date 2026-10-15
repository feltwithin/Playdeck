import type { ParsedItem } from "@/features/dojo/content/parse-topic"
import type { LessonBlock } from "@/features/takeaway/parse-lesson-blocks"

/** A practice item as a TakeAway block, so the preview renders it like a student sees it. */
export function itemToLessonBlock(item: ParsedItem): LessonBlock {
  if (item.format === "mcq") {
    return {
      type: "mcq",
      ...(item.title != null ? { title: item.title } : {}),
      prompt: item.prompt,
      options: item.options!.map((o) => o.markdown) as [string, string, string, string, string],
      correctIndex: item.correctIndex!,
      ...(item.correctIndices ? { correctIndices: item.correctIndices } : {}),
      explanation: item.explanation,
    }
  }
  return {
    type: "input",
    ...(item.title != null ? { title: item.title } : {}),
    prompt: item.prompt,
    ...item.answerSpec!,
    explanation: item.explanation,
  }
}
