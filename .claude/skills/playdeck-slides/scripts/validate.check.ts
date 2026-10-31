/**
 * Runs the app's REAL parsers over a PlayDeck markdown file and writes a JSON
 * report. Driven by validate.mjs (env: PLAYDECK_VALIDATE_FILE / _MODE / _OUT).
 * Not a unit test — deliberately not matched by the repo's normal test glob.
 */
import fs from "node:fs"
import { it } from "vitest"

import {
  deckSlidesToRevealModels,
  parseMarkdownDocumentToSlides,
} from "@/features/decks/slide-markdown-document"
import { slideMarkdownToSafeHtml } from "@/features/decks/render-slide-markdown"
import { answerToMarkdown, type MathAnswer } from "@/features/math-input/answer"
import { answerParses } from "@/features/math-input/math-equivalence"
import { parseLessonMarkdownToBlocks } from "@/features/takeaway/parse-lesson-blocks"

type Report = {
  mode: "deck" | "lesson"
  errors: string[]
  warnings: string[]
  counts: Record<string, number>
}

const file = process.env.PLAYDECK_VALIDATE_FILE ?? ""
const out = process.env.PLAYDECK_VALIDATE_OUT ?? ""
const requested = process.env.PLAYDECK_VALIDATE_MODE ?? ""

function detectMode(md: string): "deck" | "lesson" {
  if (requested === "deck" || requested === "lesson") return requested
  if (/^\*\*(Correct|Step):\*\*/m.test(md)) return "lesson"
  // Both formats use **Answer:**; only decks have `# Slide title` lines.
  if (/^\*\*Answer:\*\*/m.test(md) && !/^#\s/m.test(md)) return "lesson"
  return "deck"
}

/** KaTeX runs with throwOnError:false, so bad TeX only shows as a red span. */
function checkMath(where: string, markdown: string, r: Report) {
  if (!markdown.trim()) return
  const html = slideMarkdownToSafeHtml(markdown)
  if (html.includes("katex-error")) {
    r.errors.push(`${where}: KaTeX could not render some math (bad TeX).`)
  }
  if (/PLAYDECKMATH\d+END/.test(html)) {
    r.errors.push(`${where}: unrendered math placeholder leaked into HTML.`)
  }
}

/** Deck answers collected synchronously, parse-checked after the walk. */
const pendingAnswerChecks: { where: string; answer: MathAnswer }[] = []

async function flushAnswerChecks(r: Report) {
  for (const { where, answer } of pendingAnswerChecks) {
    if (!(await answerParses(answer))) {
      r.errors.push(`${where}: the grader cannot parse this answer as math.`)
    }
  }
}

function bump(r: Report, key: string) {
  r.counts[key] = (r.counts[key] ?? 0) + 1
}

function validateDeck(md: string, r: Report) {
  const slides = parseMarkdownDocumentToSlides(md)
  const models = deckSlidesToRevealModels(slides)
  const seenKeys = new Map<string, number>()
  models.forEach((m, i) => {
    const at = `Slide ${i + 1}${m.title ? ` "${m.title}"` : ""}`
    const body = slides[i]!.body
    if (m.interactiveError) {
      r.errors.push(`${at}: ${m.interactiveError.message}`)
      bump(r, "invalid")
      return
    }
    if (m.question) {
      bump(r, "question")
      const q = m.question
      const prior = seenKeys.get(q.questionKey)
      if (prior !== undefined) {
        r.errors.push(
          `${at}: identical to slide ${prior} (same questionKey) — live state would collide.`
        )
      } else seenKeys.set(q.questionKey, i + 1)
      if (!q.explanation) r.warnings.push(`${at}: question has no **Explain:**.`)
      checkMath(`${at} prompt`, q.prompt, r)
      if (q.explanation) checkMath(`${at} explanation`, q.explanation, r)
      if (q.input) {
        const { input } = q
        const widget = input.logic
          ? `logic-${input.logic.mode}`
          : input.choose
          ? "choose"
          : input.boxplot
          ? "boxplot"
          : input.plot
            ? "plot"
            : input.venn
              ? "venn"
              : input.tree
                ? "tree"
                : input.template
                  ? "template"
                  : input.fields.length > 1
                    ? "multi-input"
                    : input.fields[0]?.answers[0]?.kind === "matrix"
                      ? "matrix"
                      : "typed"
        bump(r, widget)
        // Widget answers are encodings checked by their own parsers, not math.
        if (input.choose) {
          checkMath(`${at} choose body`, input.choose.body, r)
          input.choose.options.forEach((opts, n) =>
            opts.forEach((o) => checkMath(`${at} blank ${n + 1} option`, o, r))
          )
          return
        }
        // Logic keys (incl. "minimal" ones) are checked by parseLogicAnswers when parsed.
        if (input.boxplot || input.plot || input.venn || input.logic) return
        if (input.template) checkMath(`${at} template`, `$$${input.template}$$`, r)
        input.fields.forEach((f, n) => {
          if (f.label) checkMath(`${at} input ${n + 1} label`, f.label, r)
        })
        for (const [n, a] of input.fields.flatMap((f) => f.answers).entries()) {
          checkMath(`${at} answer ${n + 1}`, answerToMarkdown(a), r)
          pendingAnswerChecks.push({ where: `${at} answer ${n + 1}`, answer: a })
        }
      } else {
        bump(r, "mcq")
        q.options.forEach((o, n) => checkMath(`${at} answer ${n + 1}`, o.text, r))
      }
      return
    }
    if (/\{correct\}/i.test(body)) {
      r.errors.push(`${at}: has {correct} but did not parse as a question.`)
    }
    if (m.poll) {
      bump(r, "poll")
      checkMath(`${at} prompt`, m.poll.prompt, r)
      m.poll.options.forEach((o, n) => checkMath(`${at} option ${n + 1}`, o, r))
      return
    }
    if (m.code) return bump(r, "code")
    if (m.importedImage) return bump(r, "image")
    bump(r, "content")
    if (!m.title) r.warnings.push(`${at}: no title.`)
    checkMath(at, body, r)
  })
  if (models.length === 0) r.errors.push("No slides found.")
}

async function validateLesson(md: string, r: Report) {
  const parsed = parseLessonMarkdownToBlocks(md)
  if (!parsed.ok) {
    r.errors.push(parsed.error)
    return
  }
  for (const [i, b] of parsed.blocks.entries()) {
    const at = `Card ${i + 1}${b.title ? ` "${b.title}"` : ""}`
    bump(r, b.type)
    if (b.type === "content") {
      if (!b.title && i > 0) r.warnings.push(`${at}: no ## title.`)
      if (
        /^\s*[1-5]\.\s/m.test(b.markdown) &&
        /\*\*Explain:\*\*/i.test(b.markdown)
      ) {
        r.errors.push(`${at}: looks like a question but parsed as content.`)
      }
      checkMath(at, b.markdown, r)
    } else if (b.type === "mcq") {
      checkMath(`${at} prompt`, b.prompt, r)
      b.options.forEach((o, n) => checkMath(`${at} option ${n + 1}`, o, r))
      checkMath(`${at} explanation`, b.explanation, r)
    } else if (b.type === "input") {
      checkMath(`${at} prompt`, b.prompt, r)
      checkMath(`${at} explanation`, b.explanation, r)
      for (const [n, a] of b.fields.flatMap((f) => f.answers).entries()) {
        checkMath(`${at} answer ${n + 1}`, answerToMarkdown(a), r)
        if (!(await answerParses(a))) {
          r.errors.push(
            `${at} answer ${n + 1}: the grader cannot parse this answer as math.`
          )
        }
      }
    } else {
      checkMath(`${at} prompt`, b.prompt, r)
      b.steps.forEach((s, n) => checkMath(`${at} step ${n + 1}`, s, r))
      if (b.answer) checkMath(`${at} answer`, b.answer, r)
    }
  }
  if (parsed.blocks.length === 0) r.errors.push("No cards found.")
}

it("validates the PlayDeck markdown file", async () => {
  const md = fs.readFileSync(file, "utf8")
  const r: Report = { mode: detectMode(md), errors: [], warnings: [], counts: {} }
  try {
    if (r.mode === "deck") {
      validateDeck(md, r)
      await flushAnswerChecks(r)
    } else await validateLesson(md, r)
  } catch (e) {
    r.errors.push(`Validator crashed: ${(e as Error).message}`)
  }
  fs.writeFileSync(out, JSON.stringify(r))
})
