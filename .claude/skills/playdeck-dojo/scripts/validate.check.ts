/**
 * Runs the app's REAL Dojo parser and course compiler over a topic file, with
 * the target course's other sources, and writes a JSON report. Driven by
 * validate.mjs (env: DOJO_VALIDATE_FILE / _OUTLINE / _OUT). Not a unit test:
 * the repo's normal test glob doesn't match it.
 */
import fs from "node:fs"
import { it } from "vitest"

import { slideMarkdownToSafeHtml } from "@/features/decks/render-slide-markdown"
import {
  compileCourse,
  type InheritedContent,
} from "@/features/dojo/content/compile-course"
import {
  MIN_ACTIVE_ITEMS_PER_KP,
  parseTopic,
} from "@/features/dojo/content/parse-topic"
import { answerParses, gradeInput } from "@/features/math-input/math-equivalence"

type Outline = {
  sources: { topicKey: string; markdown: string }[]
  published: { kps: { key: string; topicKey: string }[] }
  parent: null | {
    published: { topics: { key: string }[]; kps: { key: string; topicKey: string }[] }
  }
  pendingDrafts: { id: string; topicKey: string; markdown: string }[]
}

type Report = {
  topicKey: string | null
  errors: string[]
  warnings: string[]
  counts: Record<string, number>
  kps: { key: string; title: string; prerequisites: string[]; items: number; low: number; high: number }[]
}

const file = process.env.DOJO_VALIDATE_FILE ?? ""
const outlinePath = process.env.DOJO_VALIDATE_OUTLINE ?? ""
const out = process.env.DOJO_VALIDATE_OUT ?? ""

function checkMath(where: string, markdown: string, r: Report) {
  if (!markdown.trim()) return
  const html = slideMarkdownToSafeHtml(markdown)
  if (html.includes("katex-error")) r.errors.push(`${where}: KaTeX could not render some math (bad TeX).`)
}

/** Images must be figures uploaded with `dojo.mjs figure`, with alt text. */
function checkFigures(markdown: string, r: Report) {
  markdown.split("\n").forEach((text, i) => {
    for (const m of text.matchAll(/!\[([^\]]*)\]\(([^)\s]*)[^)]*\)/g)) {
      const [, alt, url] = m
      if (!alt.trim()) r.warnings.push(`line ${i + 1}: figure has no alt text (describe what it shows).`)
      if (!/^https:\/\/[\w-]+\.convex\.site\/dojo\/figures\/[0-9a-f]{16}\.svg$/.test(url)) {
        r.warnings.push(`line ${i + 1}: image ${url || "(empty)"} is not an uploaded figure; use dojo.mjs figure.`)
      }
    }
  })
}

// Layout (format.md): statements on their own lines, explanations in short paragraphs.
const STATEMENTS_ON_ONE_LINE = /(^|[?:.]\s+)(\*\*)?I\.(\*\*)?\s.*\s(\*\*)?II\.(\*\*)?\s/
const EXPLAIN_PARAGRAPH_CHARS = 280

function checkLayout(markdown: string, r: Report) {
  markdown.split("\n").forEach((l, i) => {
    if (STATEMENTS_ON_ONE_LINE.test(l)) {
      r.errors.push(`line ${i + 1}: statements I, II, III share one line. Put each on its own line, with a blank line between.`)
    }
  })
}

function checkExplainParagraphs(where: string, explanation: string, r: Report) {
  if (explanation.trim().length > EXPLAIN_PARAGRAPH_CHARS && !/\n\s*\n/.test(explanation.trim())) {
    r.errors.push(`${where}: **Explain:** is one long paragraph. Split it into short paragraphs (one move each, blank line between), with key equations as $$…$$ on their own lines.`)
  }
}

// Instructional floor (references/instruction.md): solutions teach, they do not just state.
function checkInstructional(
  where: string,
  item: { difficulty: number; explanation: string; solutionSteps?: string[] },
  r: Report,
) {
  const steps = item.solutionSteps ?? []
  const minSteps = item.difficulty >= 5 ? 5 : item.difficulty >= 3 ? 4 : 3
  if (steps.length === 0) {
    r.errors.push(`${where}: no **Solution:**. Every item needs a narrated, step-by-step solution (instruction.md).`)
  } else {
    if (steps.length < minSteps) {
      r.errors.push(`${where}: ${steps.length} solution steps; d=${item.difficulty} needs at least ${minSteps}. Explain each move separately.`)
    }
    const short = steps.filter((s) => s.replace(/\s+/g, " ").length < 25).length
    if (short > 0) r.errors.push(`${where}: ${short} solution step(s) under 25 characters. A step explains a move and why; it is not a bare formula.`)
    const avg = steps.reduce((n, s) => n + s.replace(/\s+/g, " ").length, 0) / steps.length
    if (avg < 70) r.errors.push(`${where}: solution steps average ${Math.round(avg)} characters; write at least 70 (say what you do and why).`)
  }
  if (item.explanation.replace(/\s+/g, " ").trim().length < 100) {
    r.errors.push(`${where}: **Explain:** is under 100 characters. Say which method, why it applies, the key move and the result.`)
  }
}

it("validates the topic", async () => {
  const markdown = fs.readFileSync(file, "utf8")
  const outline: Outline | null = outlinePath ? JSON.parse(fs.readFileSync(outlinePath, "utf8")) : null
  const r: Report = { topicKey: null, errors: [], warnings: [], counts: {}, kps: [] }

  const parsed = parseTopic(markdown)
  for (const e of parsed.errors) r.errors.push(`line ${e.line}: ${e.message}`)
  for (const w of parsed.warnings) r.warnings.push(`line ${w.line}: ${w.message}`)
  checkFigures(markdown, r)
  checkLayout(markdown, r)
  const topic = parsed.topic

  if (topic) {
    r.topicKey = topic.key
    r.counts = {
      KPs: topic.kps.length,
      lessons: topic.lessons.length,
      items: topic.items.length,
    }

    // Math renders, and every typed answer parses and grades itself correct.
    for (const lesson of topic.lessons) {
      for (const b of lesson.blocks) {
        checkMath(`lesson ${lesson.id} line ${b.line}`, JSON.stringify(b.block), r)
        if (b.block.type === "mcq" || b.block.type === "input") {
          checkExplainParagraphs(`lesson ${lesson.id} line ${b.line}`, b.block.explanation, r)
        }
      }
    }
    for (const item of topic.items) {
      const where = `item ${item.id} (line ${item.line})`
      checkMath(where, item.prompt, r)
      checkMath(`${where} explain`, item.explanation, r)
      for (const step of item.solutionSteps ?? []) checkMath(`${where} step`, step, r)
      checkInstructional(where, item, r)
      checkExplainParagraphs(where, item.explanation, r)
      for (const option of item.options ?? []) checkMath(`${where} option`, option.markdown, r)
      if (item.answerSpec) {
        for (const field of item.answerSpec.fields) {
          for (const answer of field.answers) {
            if (!(await answerParses(answer))) r.errors.push(`${where}: the grader cannot parse an answer as math.`)
          }
        }
        const self = item.answerSpec.fields.map((f) => f.answers[0])
        if ((await gradeInput(item.answerSpec, self)) !== "correct") {
          r.errors.push(`${where}: the grader does not accept the item's own answer.`)
        }
      }
      if (item.options) {
        const seen = new Set<string>()
        for (const o of item.options) {
          const norm = o.markdown.replace(/\s+/g, "")
          if (seen.has(norm)) r.errors.push(`${where}: two options are identical.`)
          seen.add(norm)
        }
      }
    }

    // Pool shape per KP (content-format §4), counted here so the summary shows it.
    const kpsInScope = topic.extends ? [] : topic.kps
    for (const kp of kpsInScope) {
      const items = topic.items.filter((i) => i.kp === kp.key && i.status === "active")
      r.kps.push({
        key: kp.key,
        title: kp.title,
        prerequisites: kp.prerequisites,
        items: items.length,
        low: items.filter((i) => i.difficulty <= 2).length,
        high: items.filter((i) => i.difficulty >= 4).length,
      })
      if (items.length < MIN_ACTIVE_ITEMS_PER_KP) {
        r.errors.push(`KP ${kp.key}: ${items.length} active items; the skill writes at least ${MIN_ACTIVE_ITEMS_PER_KP}.`)
      }
      if (items.filter((i) => i.difficulty <= 2).length < 3) r.errors.push(`KP ${kp.key}: fewer than 3 items at d ≤ 2.`)
      if (items.filter((i) => i.difficulty >= 4).length < 3) r.errors.push(`KP ${kp.key}: fewer than 3 items at d ≥ 4.`)
    }

    // Compile with the course's other sources: prerequisites, cycles, id clashes.
    if (outline) {
      // Drafts still in review count as present: a series of topics is uploaded in
      // dependency order and each one must resolve prerequisites into the others.
      const others = outline.sources.filter((s) => s.topicKey !== topic.key)
      const have = new Set(others.map((s) => s.topicKey))
      for (const draft of outline.pendingDrafts) {
        if (draft.topicKey === topic.key || have.has(draft.topicKey)) continue
        have.add(draft.topicKey)
        others.push({ topicKey: draft.topicKey, markdown: draft.markdown })
      }
      const inherited: InheritedContent | undefined = outline.parent
        ? {
            topicKeys: new Set(outline.parent.published.topics.map((t) => t.key)),
            kps: new Map(outline.parent.published.kps.map((k) => [k.key, k.topicKey])),
            kpKeys: new Set(outline.parent.published.kps.map((k) => k.key)),
            ids: new Set(),
          }
        : undefined
      const compiled = compileCourse([...others, { topicKey: topic.key, markdown }], inherited)
      for (const e of compiled.errors) {
        r.errors.push(`${e.topicKey === topic.key ? "" : `[${e.topicKey || "course"}] `}line ${e.line}: ${e.message}`)
      }
      // Ids in other drafts still in review would clash at commit time.
      const myIds = new Set([
        ...topic.items.map((i) => i.id),
        ...topic.lessons.map((l) => l.id),
      ])
      for (const draft of outline.pendingDrafts) {
        if (draft.topicKey === topic.key) continue
        const other = parseTopic(draft.markdown).topic
        const clash = [...(other?.items ?? []), ...(other?.lessons ?? [])]
          .map((x) => x.id)
          .filter((id) => myIds.has(id))
        if (clash.length) r.errors.push(`ids ${clash.slice(0, 5).join(", ")} clash with draft ${draft.id} (${draft.topicKey}).`)
      }
    } else {
      r.warnings.push("No course outline: prerequisites into other topics were not checked (pass --course).")
    }
  }

  fs.writeFileSync(out, JSON.stringify(r))
})
