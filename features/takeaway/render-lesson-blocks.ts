import { slideMarkdownToSafeHtml } from "@/features/decks/render-slide-markdown"
import { expectedAnswerLatex } from "@/features/math-input/answer"
import {
  mcqAnswerKey,
  type ContentBlock,
  type InputBlock,
  type LessonBlock,
  type McqBlock,
  type RevealBlock,
} from "@/features/takeaway/parse-lesson-blocks"

export type RenderedContentBlock = {
  type: "content"
  titleHtml: string
  bodyHtml: string
}

export type RenderedMcqBlock = {
  type: "mcq"
  titleHtml: string
  promptHtml: string
  optionHtml: [string, string, string, string, string]
  explanationHtml: string
  /** Every correct option, ascending: one, or several for a multi-select. */
  answerKey: number[]
  multi: boolean
}

export type RenderedRevealBlock = {
  type: "reveal"
  titleHtml: string
  promptHtml: string
  stepHtml: string[]
  answerHtml: string
}

export type RenderedInputBlock = {
  type: "input"
  titleHtml: string
  promptHtml: string
  explanationHtml: string
  /** The first accepted answer, typeset; shown on request after a miss. */
  answerHtml: string
}

export type RenderedLessonBlock =
  | RenderedContentBlock
  | RenderedMcqBlock
  | RenderedRevealBlock
  | RenderedInputBlock

/** Render one markdown fragment, skipping blank strings (avoids cache churn). */
function htmlFor(markdown: string): string {
  return markdown.trim() === "" ? "" : slideMarkdownToSafeHtml(markdown)
}

/**
 * Convert a parsed lesson block to safe HTML once, so interaction re-renders
 * never re-run marked/KaTeX/DOMPurify for unchanged content.
 */
export function renderLessonBlock(block: ContentBlock): RenderedContentBlock
export function renderLessonBlock(block: McqBlock): RenderedMcqBlock
export function renderLessonBlock(block: RevealBlock): RenderedRevealBlock
export function renderLessonBlock(block: InputBlock): RenderedInputBlock
export function renderLessonBlock(block: LessonBlock): RenderedLessonBlock
export function renderLessonBlock(block: LessonBlock): RenderedLessonBlock {
  if (block.type === "content") {
    return {
      type: "content",
      titleHtml: htmlFor(block.title ?? ""),
      bodyHtml: htmlFor(block.markdown),
    }
  }
  if (block.type === "input") {
    return {
      type: "input",
      titleHtml: htmlFor(block.title ?? ""),
      promptHtml: htmlFor(block.prompt),
      explanationHtml: htmlFor(block.explanation),
      answerHtml: htmlFor(`$$${expectedAnswerLatex(block)}$$`),
    }
  }
  if (block.type === "reveal") {
    return {
      type: "reveal",
      titleHtml: htmlFor(block.title ?? ""),
      promptHtml: htmlFor(block.prompt),
      stepHtml: block.steps.map(htmlFor),
      answerHtml: htmlFor(block.answer ?? ""),
    }
  }
  return {
    type: "mcq",
    titleHtml: htmlFor(block.title ?? ""),
    promptHtml: htmlFor(block.prompt),
    optionHtml: block.options.map(htmlFor) as [
      string,
      string,
      string,
      string,
      string,
    ],
    explanationHtml: htmlFor(block.explanation),
    answerKey: mcqAnswerKey(block),
    multi: (block.correctIndices?.length ?? 0) > 1,
  }
}
