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
  notes: string[]
  counts: Record<string, number>
  kps: { key: string; title: string; prerequisites: string[]; items: number; low: number; high: number }[]
}

const file = process.env.DOJO_VALIDATE_FILE ?? ""
const outlinePath = process.env.DOJO_VALIDATE_OUTLINE ?? ""
const out = process.env.DOJO_VALIDATE_OUT ?? ""
/** Pool floor per KP; a course may lower it in `dojo/<course>/dojo.json` (`dojo.mjs check` passes it). */
const pool = {
  items: Number(process.env.DOJO_VALIDATE_MIN_ITEMS) || MIN_ACTIVE_ITEMS_PER_KP,
  easy: Number(process.env.DOJO_VALIDATE_MIN_EASY) || 3,
  hard: Number(process.env.DOJO_VALIDATE_MIN_HARD) || 3,
}
/** The split's other topics: they replace their committed sources and drafts. */
const withSources = (JSON.parse(process.env.DOJO_VALIDATE_WITH || "[]") as string[]).flatMap((f) => {
  const markdown = fs.readFileSync(f, "utf8")
  const key = parseTopic(markdown).topic?.key
  return key ? [{ topicKey: key, markdown }] : []
})

/** Every string in a parsed block, so math is rendered as written (JSON.stringify doubles every backslash). */
function blockStrings(v: unknown): string[] {
  if (typeof v === "string") return [v]
  if (Array.isArray(v)) return v.flatMap(blockStrings)
  if (v && typeof v === "object") return Object.values(v).flatMap(blockStrings)
  return []
}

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

/**
 * Studio checks a draft against the COMMITTED topics only, so a prerequisite into another
 * draft resolves only once that draft is committed. Drafts that need each other can never
 * be committed, and a prerequisite into a later topic (higher `order`) is how that starts.
 */
function checkCommitOrder(topicKey: string, markdown: string, outline: Outline, r: Report) {
  const parse = (md: string) => parseTopic(md).topic
  const committed = new Map(outline.sources.map((s) => [s.topicKey, parse(s.markdown)]))
  const committedKps = new Set([
    ...[...committed.values()].flatMap((t) => t?.kps.map((k) => k.key) ?? []),
    ...(outline.parent?.published.kps.map((k) => k.key) ?? []),
  ])
  const pending = new Map<string, ReturnType<typeof parse>>([[topicKey, parse(markdown)]])
  for (const d of outline.pendingDrafts) if (!pending.has(d.topicKey)) pending.set(d.topicKey, parse(d.markdown))

  const owner = new Map<string, string>()
  const order = new Map<string, number>()
  for (const [key, t] of [...committed, ...pending]) {
    if (t) order.set(key, t.order)
  }
  for (const [key, t] of pending) for (const kp of t?.kps ?? []) owner.set(kp.key, key)
  for (const [key, t] of committed) for (const kp of t?.kps ?? []) if (!owner.has(kp.key)) owner.set(kp.key, key)

  // Draft → the other drafts it needs committed first.
  const needs = new Map<string, Set<string>>()
  for (const [key, t] of pending) {
    const set = new Set<string>()
    for (const kp of t?.kps ?? []) {
      for (const ref of kp.prerequisites) {
        const kpKey = ref.split("/").pop()!
        const from = owner.get(kpKey)
        if (from && from !== key && pending.has(from) && !committedKps.has(kpKey)) set.add(from)
      }
    }
    needs.set(key, set)
  }

  // Forward references from this topic.
  const mine = pending.get(topicKey)
  for (const kp of mine?.kps ?? []) {
    for (const ref of kp.prerequisites) {
      const from = owner.get(ref.split("/").pop()!)
      if (from && from !== topicKey && (order.get(from) ?? 0) > (mine?.order ?? 0)) {
        r.warnings.push(
          `KP ${kp.key} requires ${ref}, in topic ${from} (order ${order.get(from)}), which comes after this one (order ${mine?.order}). Move the KP to a later topic.`
        )
      }
    }
  }

  // Depth-first from this draft: a loop anywhere it leads blocks it; otherwise the
  // finishing order is the commit order.
  const path: string[] = []
  const done: string[] = []
  const loops: string[][] = []
  const walk = (key: string) => {
    const at = path.indexOf(key)
    if (at >= 0) return void loops.push([...path.slice(at), key])
    if (done.includes(key)) return
    path.push(key)
    for (const next of needs.get(key) ?? []) walk(next)
    path.pop()
    done.push(key)
  }
  walk(topicKey)
  for (const loop of loops) {
    r.errors.push(`Drafts ${loop.join(" → ")} require each other's KPs, so none of them can be committed first. Move a KP so prerequisites only point to earlier topics.`)
  }
  if (loops.length) return

  const first = done.filter((key) => key !== topicKey)
  if (first.length) r.notes.push(`Commit order in Studio: ${[...first, topicKey].join(" → ")} (this draft's prerequisites resolve only once those drafts are committed).`)
}

// Layout (format.md): statements on their own lines.
const STATEMENTS_ON_ONE_LINE = /(^|[?:.]\s+)(\*\*)?I\.(\*\*)?\s.*\s(\*\*)?II\.(\*\*)?\s/

function checkLayout(markdown: string, r: Report) {
  markdown.split("\n").forEach((l, i) => {
    if (STATEMENTS_ON_ONE_LINE.test(l)) {
      r.errors.push(`line ${i + 1}: statements I, II, III share one line. Put each on its own line, with a blank line between.`)
    }
    if (/^\*\*Explain:\*\*/.test(l.trim())) {
      r.errors.push(`line ${i + 1}: **Explain:** is retired. The **Solution:** is the one walkthrough; fold anything this adds into its steps and delete it.`)
    }
  })
}

// Instructional floor (references/instruction.md): solutions teach, they do not just state.
function checkSteps(where: string, steps: string[], minSteps: number, minAvg: number, r: Report) {
  if (steps.length === 0) {
    r.errors.push(`${where}: no **Solution:**. Every item and lesson check needs a narrated, step-by-step solution (instruction.md).`)
    return
  }
  if (steps.length < minSteps) {
    r.errors.push(`${where}: ${steps.length} solution steps; it needs at least ${minSteps}. Explain each move separately.`)
  }
  const short = steps.filter((s) => s.replace(/\s+/g, " ").length < 25).length
  if (short > 0) r.errors.push(`${where}: ${short} solution step(s) under 25 characters. A step explains a move and why; it is not a bare formula.`)
  const avg = steps.reduce((n, s) => n + s.replace(/\s+/g, " ").length, 0) / steps.length
  if (avg < minAvg) r.errors.push(`${where}: solution steps average ${Math.round(avg)} characters; write at least ${minAvg} (say what you do and why).`)
}

it("validates the topic", async () => {
  const markdown = fs.readFileSync(file, "utf8")
  const outline: Outline | null = outlinePath ? JSON.parse(fs.readFileSync(outlinePath, "utf8")) : null
  const r: Report = { topicKey: null, errors: [], warnings: [], notes: [], counts: {}, kps: [] }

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
        const where = `lesson ${lesson.id} check (line ${b.line})`
        checkMath(where, blockStrings(b.block).join("\n\n"), r)
        if (b.role === "check" && (b.block.type === "mcq" || b.block.type === "input")) {
          checkSteps(where, b.solutionSteps ?? [], 1, 50, r)
        }
      }
    }
    for (const item of topic.items) {
      const where = `item ${item.id} (line ${item.line})`
      checkMath(where, item.prompt, r)
      for (const step of item.solutionSteps ?? []) checkMath(`${where} step`, step, r)
      checkSteps(where, item.solutionSteps ?? [], item.difficulty >= 5 ? 5 : item.difficulty >= 3 ? 4 : 3, 70, r)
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
      // The card already says "Select all that apply" on a multi-select.
      if (item.correctIndices && /(select|check|choose|pick) all/i.test(item.prompt)) {
        r.warnings.push(`${where}: a multi-select shows "Select all that apply" itself; drop it from the prompt.`)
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
      if (items.length < pool.items) {
        r.errors.push(`KP ${kp.key}: ${items.length} active items; the skill writes at least ${pool.items}.`)
      }
      if (items.filter((i) => i.difficulty <= 2).length < pool.easy) {
        r.errors.push(`KP ${kp.key}: fewer than ${pool.easy} items at d ≤ 2.`)
      }
      if (items.filter((i) => i.difficulty >= 4).length < pool.hard) {
        r.errors.push(`KP ${kp.key}: fewer than ${pool.hard} items at d ≥ 4.`)
      }
    }

    // Compile with the course's other sources: prerequisites, cycles, id clashes.
    if (outline) {
      // Drafts still in review count as present: a series of topics is uploaded in
      // dependency order and each one must resolve prerequisites into the others.
      const split = new Set(withSources.map((s) => s.topicKey))
      const others = [
        ...outline.sources.filter((s) => s.topicKey !== topic.key && !split.has(s.topicKey)),
        ...withSources.filter((s) => s.topicKey !== topic.key),
      ]
      const have = new Set(others.map((s) => s.topicKey))
      // `from:` must name a published KP, or publish refuses (retired ones aren't in the outline).
      const publishedKps = new Set(outline.published.kps.map((k) => k.key))
      for (const kp of topic.kps) {
        for (const from of kp.from) {
          if (!publishedKps.has(from)) {
            r.warnings.push(`KP ${kp.key}: \`from\` names ${from}, which isn't a live published KP (fine only if it was retired).`)
          }
        }
      }
      for (const draft of outline.pendingDrafts) {
        if (split.has(draft.topicKey)) continue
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
        if (draft.topicKey === topic.key || split.has(draft.topicKey)) continue
        const other = parseTopic(draft.markdown).topic
        const clash = [...(other?.items ?? []), ...(other?.lessons ?? [])]
          .map((x) => x.id)
          .filter((id) => myIds.has(id))
        if (clash.length) r.errors.push(`ids ${clash.slice(0, 5).join(", ")} clash with draft ${draft.id} (${draft.topicKey}).`)
      }
      checkCommitOrder(topic.key, markdown, outline, r)
    } else {
      r.warnings.push("No course outline: prerequisites into other topics were not checked (pass --course).")
    }
  }

  fs.writeFileSync(out, JSON.stringify(r))
})
