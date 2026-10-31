/**
 * Dojo topic Markdown parser (docs/dojo/content-format.md). Pure TS, shared by
 * the Studio preview (browser) and publish (Convex).
 *
 * A topic file is YAML front matter, then `# Lesson: <kind>` and `# Practice`
 * sections of `---`-separated blocks. Each block may start with a meta line
 * `:: key=value …` (after an optional `## Title`); the rest of the block is a
 * TakeAway block handed to `parseLessonMarkdownToBlocks`. Every error carries
 * the 1-based line it refers to.
 */

import { isMap, isSeq, LineCounter, parseDocument } from "yaml"

import type { MathAnswerSpec } from "@/features/math-input/answer"
import {
  mcqAnswerKey,
  parseLessonMarkdownToBlocks,
  type LessonBlock,
} from "@/features/takeaway/parse-lesson-blocks"

export type DojoIssue = { line: number; message: string }

export type LessonKind = "full" | "recap" | "alternative"
export type BlockRole = "tutorial" | "example" | "check"

export type ParsedKp = {
  key: string
  title: string
  /** As written: bare `kp` or `topic/kp`. Resolved by `compileCourse`. */
  prerequisites: string[]
  /**
   * Published KPs this one was split from (bare keys). A student's log on
   * them counts as this KP's log too, so their progress carries over.
   */
  from: string[]
  line: number
}

export type ParsedLessonBlock = {
  role: BlockRole
  kp?: string
  /** Check id, for exposure tracking. */
  checkId?: string
  /** Worked-example id: names its lesson section, which items point at with `section=`. */
  exampleId?: string
  block: LessonBlock
  /** A check's `**Solution:**` steps; also rendered into `block.explanation`. */
  solutionSteps?: string[]
  line: number
}

export type ParsedLesson = {
  id: string
  kind: LessonKind
  title: string
  minutes: number
  blocks: ParsedLessonBlock[]
  line: number
}

export type ItemOption = {
  markdown: string
  /** Mistake tag from `{mistake=tag}`. */
  mistake?: string
  /** The tag's message from the topic front matter, resolved at compile time. */
  mistakeMessage?: string
}

export type ParsedItem = {
  id: string
  kp: string
  difficulty: number
  status: "active" | "paused"
  /** The full lesson's section (worked example id) this item practises (`section=`). */
  section?: string
  format: "input" | "mcq"
  title?: string
  prompt: string
  /** mcq only, canonical order. */
  options?: ItemOption[]
  correctIndex?: number
  /** mcq only: every correct option of a "select all that apply" item (2+). */
  correctIndices?: number[]
  answerSpec?: MathAnswerSpec
  explanation: string
  solutionSteps?: string[]
  line: number
}

export type ParsedTopic = {
  /** For an extension, the extended parent topic's key. */
  key: string
  /**
   * Set on a fork's extension source (`extends: <parentTopicKey>`): items and
   * lessons for a parent topic's KPs, no KPs of its own. `kp=` refs are checked
   * against the parent by `compileCourse`.
   */
  extends?: string
  title: string
  order: number
  kps: ParsedKp[]
  mistakes: Record<string, string>
  lessons: ParsedLesson[]
  items: ParsedItem[]
}

export type ParseTopicResult = {
  /** Null only when the front matter itself is unusable. */
  topic: ParsedTopic | null
  errors: DojoIssue[]
  warnings: DojoIssue[]
}

export const KEY_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/
export const ID_RE = /^[A-Za-z0-9][A-Za-z0-9_.-]*$/

/** Publish warnings (content-format §4). */
export const MIN_ACTIVE_ITEMS_PER_KP = 15

const FENCE_RE = /^---\s*$/
const LESSON_HEADING_RE = /^#\s+Lesson:\s*(.*?)\s*$/
const PRACTICE_HEADING_RE = /^#\s+Practice\s*$/
const META_RE = /^::(?:\s|$)/
const META_TOKEN_RE = /([A-Za-z][\w-]*)=(?:"([^"]*)"|(\S+))/y
const SOLUTION_RE = /^\*\*Solution:\*\*\s*(.*)$/
const STEP_RE = /^\*\*Step:\*\*\s*(.*)$/
const EXPLAIN_RE = /^\*\*Explain:\*\*/
const MISTAKE_OPTION_RE = /^(\s*([1-5])\.\s+.*?)\s*\{mistake=([^}\s]*)\}\s*$/

type Meta = { values: Map<string, string>; line: number }

type Chunk = { lines: string[]; startLine: number }

export function parseTopic(markdown: string): ParseTopicResult {
  const errors: DojoIssue[] = []
  const warnings: DojoIssue[] = []
  const lines = markdown.replace(/\r\n?/g, "\n").split("\n")

  // ── Front matter ──
  let first = 0
  while (first < lines.length && lines[first].trim() === "") first++
  if (first >= lines.length || !FENCE_RE.test(lines[first])) {
    return {
      topic: null,
      errors: [{ line: first + 1, message: "A topic must start with `---` front matter." }],
      warnings,
    }
  }
  let close = first + 1
  while (close < lines.length && !FENCE_RE.test(lines[close])) close++
  if (close >= lines.length) {
    return {
      topic: null,
      errors: [{ line: first + 1, message: "Front matter is not closed with `---`." }],
      warnings,
    }
  }
  const header = parseFrontMatter(lines.slice(first + 1, close).join("\n"), first + 2, errors)
  if (!header) return { topic: null, errors, warnings }

  const topic: ParsedTopic = { ...header, lessons: [], items: [] }
  // An extension's KPs live in the parent: accept any key here, compile checks it.
  const kpKeys: KpKeys = topic.extends
    ? { has: (key) => KEY_RE.test(key) }
    : new Set(topic.kps.map((kp) => kp.key))
  const ids = new Map<string, number>()
  const claimId = (id: string, line: number) => {
    const prev = ids.get(id)
    if (prev != null) {
      errors.push({ line, message: `Duplicate id "${id}" (first used on line ${prev}).` })
      return false
    }
    ids.set(id, line)
    return true
  }

  // ── Body: sections of `---`-separated chunks ──
  type Section =
    | { kind: "lesson"; lesson: ParsedLesson | null }
    | { kind: "practice" }
    | null
  let section: Section = null
  let sawPractice = false
  let chunk: Chunk = { lines: [], startLine: close + 2 }

  const flush = () => {
    const current = chunk
    chunk = { lines: [], startLine: 0 }
    if (current.lines.every((l) => l.trim() === "")) return
    if (!section) {
      errors.push({
        line: current.startLine + firstNonBlank(current.lines),
        message: "Content must be inside a `# Lesson: <kind>` or `# Practice` section.",
      })
      return
    }
    if (section.kind === "lesson") {
      if (section.lesson) parseLessonChunk(current, section.lesson, kpKeys, claimId, errors)
    } else {
      const item = parseItemChunk(current, topic, kpKeys, errors)
      if (item && claimId(item.id, item.line)) topic.items.push(item)
    }
  }

  for (let i = close + 1; i < lines.length; i++) {
    const line = lines[i]
    const lineNo = i + 1
    if (FENCE_RE.test(line)) {
      flush()
      chunk.startLine = lineNo + 1
      continue
    }
    const lessonHeading = LESSON_HEADING_RE.exec(line)
    if (lessonHeading || PRACTICE_HEADING_RE.test(line)) {
      flush()
      if (lessonHeading) {
        const lesson = startLesson(lessonHeading[1], lines, i, topic, errors)
        section = { kind: "lesson", lesson: lesson?.lesson ?? null }
        if (lesson) {
          if (lesson.lesson.kind === "full" && topic.lessons.some((l) => l.kind === "full")) {
            errors.push({ line: lineNo, message: "A topic may have only one `# Lesson: full`." })
          }
          if (claimId(lesson.lesson.id, lineNo)) topic.lessons.push(lesson.lesson)
          i = lesson.nextIndex - 1
        }
      } else {
        if (sawPractice) {
          errors.push({ line: lineNo, message: "A topic may have only one `# Practice` section." })
        }
        sawPractice = true
        section = { kind: "practice" }
      }
      chunk.startLine = i + 2
      continue
    }
    chunk.lines.push(line)
  }
  flush()

  // ── Topic-level rules ──
  const full = topic.lessons.find((l) => l.kind === "full")
  if (topic.extends) {
    if (full) {
      errors.push({
        line: full.line,
        message: "An extension can't add a `# Lesson: full` (the parent topic has one). Use recap or alternative.",
      })
    }
  } else if (!full) {
    errors.push({ line: first + 1, message: "The topic needs a `# Lesson: full`." })
  }
  for (const lesson of topic.lessons) {
    if (lesson.blocks.length === 0) {
      errors.push({ line: lesson.line, message: `Lesson "${lesson.id}" has no blocks.` })
    }
  }
  // `section=` names a worked example of the same KP in the full lesson. An
  // extension's examples live in the parent; an unknown one just opens the KP.
  if (full && !topic.extends) {
    const exampleKp = new Map(
      full.blocks.flatMap((b) => (b.exampleId ? [[b.exampleId, b.kp] as const] : []))
    )
    for (const item of topic.items) {
      if (item.section == null) continue
      const kp = exampleKp.get(item.section)
      if (kp === undefined) {
        errors.push({
          line: item.line,
          message: `\`section=${item.section}\` isn't a worked example's id in the full lesson.`,
        })
      } else if (kp !== item.kp) {
        errors.push({
          line: item.line,
          message: `\`section=${item.section}\` is a section of KP "${kp}", not "${item.kp}".`,
        })
      }
    }
  }
  for (const kp of topic.kps) {
    if (full && !full.blocks.some((b) => b.role === "example" && b.kp === kp.key)) {
      errors.push({
        line: kp.line,
        message: `KP "${kp.key}" needs at least one \`role=example\` block in the full lesson.`,
      })
    }
    const active = topic.items.filter((it) => it.kp === kp.key && it.status === "active")
    if (active.length < MIN_ACTIVE_ITEMS_PER_KP) {
      warnings.push({
        line: kp.line,
        message: `KP "${kp.key}" has ${active.length} active items (aim for at least ${MIN_ACTIVE_ITEMS_PER_KP}).`,
      })
    }
    if (!active.some((it) => it.difficulty <= 2)) {
      warnings.push({ line: kp.line, message: `KP "${kp.key}" has no active item at d ≤ 2.` })
    }
    if (!active.some((it) => it.difficulty >= 4)) {
      warnings.push({ line: kp.line, message: `KP "${kp.key}" has no active item at d ≥ 4.` })
    }
  }

  errors.sort((a, b) => a.line - b.line)
  return { topic, errors, warnings }
}

// ── Front matter ──

type Header = Pick<ParsedTopic, "key" | "extends" | "title" | "order" | "kps" | "mistakes">

type KpKeys = { has(key: string): boolean }

const HEADER_KEYS = new Set(["topic", "title", "order", "kps", "mistakes"])
const EXTENSION_KEYS = new Set(["extends", "mistakes"])
const KP_KEYS = new Set(["key", "title", "prerequisites", "from"])

function parseFrontMatter(
  source: string,
  firstLine: number,
  errors: DojoIssue[]
): Header | null {
  const lineCounter = new LineCounter()
  const doc = parseDocument(source, { lineCounter, prettyErrors: false })
  const lineAt = (offset: number | undefined) =>
    offset == null ? firstLine - 1 : firstLine - 1 + lineCounter.linePos(offset).line
  if (doc.errors.length > 0) {
    for (const e of doc.errors) {
      errors.push({ line: lineAt(e.pos[0]), message: `Front matter: ${e.message.split("\n")[0]}` })
    }
    return null
  }
  const root = doc.contents
  if (!isMap(root)) {
    errors.push({ line: firstLine - 1, message: "Front matter must be a YAML mapping." })
    return null
  }
  const nodeLine = (path: (string | number)[]) => {
    const node = doc.getIn(path, true) as { range?: [number, number, number] } | undefined
    return lineAt(node?.range?.[0])
  }
  const startErrors = errors.length
  const data = doc.toJS() as Record<string, unknown>
  const isExtension = data.extends !== undefined

  for (const pair of root.items) {
    const k = String((pair.key as { value?: unknown })?.value ?? pair.key)
    if (!(isExtension ? EXTENSION_KEYS : HEADER_KEYS).has(k)) {
      errors.push({
        line: lineAt((pair.key as { range?: number[] })?.range?.[0]),
        message: isExtension
          ? `An extension's front matter has only \`extends\` and \`mistakes\` ("${k}" isn't allowed).`
          : `Unknown front-matter key "${k}".`,
      })
    }
  }

  const mistakes = parseMistakes(data, nodeLine, errors)
  if (isExtension) {
    const parent = data.extends
    if (typeof parent !== "string" || !KEY_RE.test(parent)) {
      errors.push({ line: nodeLine(["extends"]), message: "`extends` must be a parent topic key ([a-z0-9-])." })
    }
    if (errors.length > startErrors) return null
    return { key: parent as string, extends: parent as string, title: "", order: 0, kps: [], mistakes }
  }

  const key = data.topic
  if (typeof key !== "string" || !KEY_RE.test(key)) {
    errors.push({ line: nodeLine(["topic"]), message: "`topic` must be a key like `binomial` ([a-z0-9-])." })
  }
  const title = data.title
  if (typeof title !== "string" || !title.trim()) {
    errors.push({ line: nodeLine(["title"]), message: "`title` is required." })
  }
  const order = data.order
  if (typeof order !== "number" || !Number.isInteger(order)) {
    errors.push({ line: nodeLine(["order"]), message: "`order` must be an integer." })
  }

  const kps: ParsedKp[] = []
  const kpsNode = doc.get("kps", true)
  if (!isSeq(kpsNode) || kpsNode.items.length === 0) {
    errors.push({ line: nodeLine(["kps"]), message: "`kps` must be a non-empty list." })
  } else {
    const seen = new Set<string>()
    const rawKps = data.kps as unknown[]
    rawKps.forEach((raw, i) => {
      const line = nodeLine(["kps", i])
      if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
        errors.push({ line, message: "Each KP needs `key` and `title`." })
        return
      }
      const r = raw as Record<string, unknown>
      for (const field of Object.keys(r)) {
        if (!KP_KEYS.has(field)) errors.push({ line, message: `Unknown KP field "${field}".` })
      }
      if (typeof r.key !== "string" || !KEY_RE.test(r.key)) {
        errors.push({ line, message: "KP `key` must be [a-z0-9-]." })
        return
      }
      if (seen.has(r.key)) errors.push({ line, message: `Duplicate KP key "${r.key}".` })
      seen.add(r.key)
      if (typeof r.title !== "string" || !r.title.trim()) {
        errors.push({ line, message: `KP "${r.key}" needs a \`title\`.` })
      }
      const prereqs = r.prerequisites ?? []
      if (!Array.isArray(prereqs) || !prereqs.every((p) => typeof p === "string")) {
        errors.push({ line, message: `KP "${r.key}": \`prerequisites\` must be a list of keys.` })
        return
      }
      for (const p of prereqs as string[]) {
        const parts = p.split("/")
        if (parts.length > 2 || !parts.every((part) => KEY_RE.test(part))) {
          errors.push({ line, message: `KP "${r.key}": bad prerequisite "${p}" (use \`kp\` or \`topic/kp\`).` })
        }
      }
      const from = r.from ?? []
      if (!Array.isArray(from) || !from.every((f) => typeof f === "string" && KEY_RE.test(f))) {
        errors.push({ line, message: `KP "${r.key}": \`from\` must be a list of KP keys (no topic).` })
        return
      }
      if (from.includes(r.key)) errors.push({ line, message: `KP "${r.key}" can't be split from itself.` })
      kps.push({
        key: r.key,
        title: typeof r.title === "string" ? r.title.trim() : "",
        prerequisites: prereqs as string[],
        from: [...new Set(from as string[])],
        line,
      })
    })
  }

  if (errors.length > startErrors) return null
  return { key: key as string, title: (title as string).trim(), order: order as number, kps, mistakes }
}

function parseMistakes(
  data: Record<string, unknown>,
  nodeLine: (path: (string | number)[]) => number,
  errors: DojoIssue[]
): Record<string, string> {
  const mistakes: Record<string, string> = {}
  if (data.mistakes != null) {
    if (typeof data.mistakes !== "object" || Array.isArray(data.mistakes)) {
      errors.push({ line: nodeLine(["mistakes"]), message: "`mistakes` must map tags to messages." })
    } else {
      for (const [tag, message] of Object.entries(data.mistakes as Record<string, unknown>)) {
        const line = nodeLine(["mistakes", tag])
        if (!KEY_RE.test(tag)) errors.push({ line, message: `Mistake tag "${tag}" must be [a-z0-9-].` })
        if (typeof message !== "string" || !message.trim()) {
          errors.push({ line, message: `Mistake "${tag}" needs a message.` })
        } else mistakes[tag] = message.trim()
      }
    }
  }
  return mistakes
}

// ── Meta lines ──

function parseMetaLine(text: string, line: number, errors: DojoIssue[]): Meta | null {
  const body = text.trim().replace(/^::/, "")
  const values = new Map<string, string>()
  let pos = 0
  while (pos < body.length) {
    while (pos < body.length && /\s/.test(body[pos])) pos++
    if (pos >= body.length) break
    META_TOKEN_RE.lastIndex = pos
    const m = META_TOKEN_RE.exec(body)
    if (!m) {
      errors.push({ line, message: `Bad meta line: expected key=value at "${body.slice(pos).split(/\s/)[0]}".` })
      return null
    }
    if (values.has(m[1])) {
      errors.push({ line, message: `Meta key "${m[1]}" appears twice.` })
      return null
    }
    values.set(m[1], m[2] ?? m[3])
    pos = META_TOKEN_RE.lastIndex
  }
  return { values, line }
}

function checkMetaKeys(meta: Meta, allowed: string[], errors: DojoIssue[]): boolean {
  let ok = true
  for (const k of meta.values.keys()) {
    if (!allowed.includes(k)) {
      errors.push({ line: meta.line, message: `Unknown meta key "${k}" here (allowed: ${allowed.join(", ")}).` })
      ok = false
    }
  }
  return ok
}

/** Pull the meta line out of a chunk: first non-blank line, or right after a `## Title`. */
function extractMeta(
  chunk: Chunk,
  errors: DojoIssue[]
): { meta: Meta | null; body: string[]; bodyLines: number[] } {
  const lines = chunk.lines
  const i = firstNonBlank(lines)
  let metaIndex = -1
  if (i < lines.length && META_RE.test(lines[i].trim())) metaIndex = i
  else if (i < lines.length && /^##\s/.test(lines[i].trim())) {
    let j = i + 1
    while (j < lines.length && lines[j].trim() === "") j++
    if (j < lines.length && META_RE.test(lines[j].trim())) metaIndex = j
  }
  for (let k = 0; k < lines.length; k++) {
    if (k !== metaIndex && META_RE.test(lines[k].trim())) {
      errors.push({
        line: chunk.startLine + k,
        message: "A meta line must be the first line of a block (or follow its `## Title`).",
      })
    }
  }
  const keep = lines.map((_, k) => k).filter((k) => k !== metaIndex)
  const meta = metaIndex < 0 ? null : parseMetaLine(lines[metaIndex], chunk.startLine + metaIndex, errors)
  return {
    meta,
    body: keep.map((k) => lines[k]),
    bodyLines: keep.map((k) => chunk.startLine + k),
  }
}

// ── Lessons ──

const LESSON_KINDS: LessonKind[] = ["full", "recap", "alternative"]

function startLesson(
  kindText: string,
  lines: string[],
  headingIndex: number,
  topic: ParsedTopic,
  errors: DojoIssue[]
): { lesson: ParsedLesson; nextIndex: number } | null {
  const line = headingIndex + 1
  const kind = kindText as LessonKind
  if (!LESSON_KINDS.includes(kind)) {
    errors.push({ line, message: `Lesson kind must be full, recap or alternative (got "${kindText}").` })
    return null
  }
  let i = headingIndex + 1
  while (i < lines.length && lines[i].trim() === "") i++
  if (i >= lines.length || !META_RE.test(lines[i].trim())) {
    errors.push({ line, message: "A lesson heading must be followed by `:: id=… minutes=…`." })
    return null
  }
  const meta = parseMetaLine(lines[i], i + 1, errors)
  if (!meta || !checkMetaKeys(meta, ["id", "minutes", "title"], errors)) return null
  const id = meta.values.get("id")
  const minutesText = meta.values.get("minutes")
  let ok = true
  if (!id || !ID_RE.test(id)) {
    errors.push({ line: meta.line, message: "Lesson `id` is required ([A-Za-z0-9_.-])." })
    ok = false
  }
  const minutes = Number(minutesText)
  if (!minutesText || !Number.isInteger(minutes) || minutes < 1) {
    errors.push({ line: meta.line, message: "Lesson `minutes` must be a positive integer." })
    ok = false
  }
  const title = meta.values.get("title")?.trim() || topic.title
  if (!title) {
    errors.push({ line: meta.line, message: 'A lesson in an extension needs `title="…"`.' })
    ok = false
  }
  if (!ok) return null
  return {
    lesson: { id: id!, kind, title, minutes, blocks: [], line },
    nextIndex: i + 1,
  }
}

function parseLessonChunk(
  chunk: Chunk,
  lesson: ParsedLesson,
  kpKeys: KpKeys,
  claimId: (id: string, line: number) => boolean,
  errors: DojoIssue[]
) {
  const { meta, body, bodyLines } = extractMeta(chunk, errors)
  const line = meta?.line ?? chunk.startLine + firstNonBlank(chunk.lines)
  if (meta && !checkMetaKeys(meta, ["role", "kp", "id"], errors)) return
  const role = (meta?.values.get("role") ?? "tutorial") as BlockRole
  if (!["tutorial", "example", "check"].includes(role)) {
    errors.push({ line, message: `Block role must be tutorial, example or check (got "${role}").` })
    return
  }
  const kp = meta?.values.get("kp")
  const blockId = meta?.values.get("id")
  // A tutorial's `kp` is optional: tagged, it is served in that KP's slice;
  // untagged, it is general and shows once, on the lesson's first slice.
  if (role !== "tutorial" || kp) {
    if (!kp) {
      errors.push({ line, message: `A ${role} block needs \`kp=…\`.` })
      return
    }
    if (!kpKeys.has(kp)) {
      errors.push({ line, message: `Unknown KP "${kp}" (not in this topic's \`kps\`).` })
      return
    }
  }
  if (blockId != null) {
    if (role === "tutorial") {
      errors.push({ line, message: "Only check and example blocks take an `id`." })
      return
    }
    if (!ID_RE.test(blockId)) {
      errors.push({ line, message: `Bad ${role} id "${blockId}".` })
      return
    }
    if (!claimId(blockId, line)) return
  }
  // Older sources tag lesson-check options too; drop the tags so they never render.
  let lines = body.map((l) => MISTAKE_OPTION_RE.exec(l)?.[1] ?? l)
  const cut = role === "check" ? cutSolution(lines, bodyLines, errors) : null
  if (cut === false) return
  if (cut) lines = withStandInExplain(cut.blockLines)
  const block = parseSingleBlock(lines, line, errors)
  if (!block) return
  if (role === "check" && block.type === "content") {
    errors.push({ line, message: "A check block must be an MCQ, input or reveal block." })
    return
  }
  if (cut && block.type !== "content" && block.type !== "reveal") {
    block.explanation = cut.hadExplain ? block.explanation : stepsAsMarkdown(cut.steps)
  }
  lesson.blocks.push({
    role,
    ...(kp ? { kp } : {}),
    ...(blockId != null ? (role === "check" ? { checkId: blockId } : { exampleId: blockId }) : {}),
    block,
    ...(cut ? { solutionSteps: cut.steps } : {}),
    line,
  })
}

// ── Practice items ──

function parseItemChunk(
  chunk: Chunk,
  topic: ParsedTopic,
  kpKeys: KpKeys,
  errors: DojoIssue[]
): ParsedItem | null {
  const { meta, body, bodyLines } = extractMeta(chunk, errors)
  const blockLine = chunk.startLine + firstNonBlank(chunk.lines)
  if (!meta) {
    errors.push({ line: blockLine, message: "A practice item must start with `:: id=… kp=… d=…`." })
    return null
  }
  const line = meta.line
  if (!checkMetaKeys(meta, ["id", "kp", "d", "status", "section"], errors)) return null
  const id = meta.values.get("id")
  const kp = meta.values.get("kp")
  const dText = meta.values.get("d")
  const statusText = meta.values.get("status")
  const section = meta.values.get("section")
  let ok = true
  if (!id || !ID_RE.test(id)) {
    errors.push({ line, message: "Item `id` is required ([A-Za-z0-9_.-])." })
    ok = false
  }
  if (!kp) {
    errors.push({ line, message: "Item `kp` is required." })
    ok = false
  } else if (!kpKeys.has(kp)) {
    errors.push({ line, message: `Unknown KP "${kp}" (not in this topic's \`kps\`).` })
    ok = false
  }
  const difficulty = Number(dText)
  if (!dText || !Number.isInteger(difficulty) || difficulty < 1 || difficulty > 5) {
    errors.push({ line, message: "Item `d` must be an integer 1–5." })
    ok = false
  }
  if (statusText != null && statusText !== "paused") {
    errors.push({ line, message: "Item `status` may only be `paused`." })
    ok = false
  }
  if (section != null && !ID_RE.test(section)) {
    errors.push({ line, message: `Bad section id "${section}" in \`section=\`.` })
    ok = false
  }

  let blockLines = body
  let solutionSteps: string[] | undefined
  let hadExplain = true
  const cut = cutSolution(body, bodyLines, errors)
  if (cut === false) ok = false
  else if (cut) {
    solutionSteps = cut.steps
    hadExplain = cut.hadExplain
    blockLines = withStandInExplain(cut.blockLines)
  } else if (!body.some((l) => EXPLAIN_RE.test(l.trim()))) {
    // Neither: parse anyway so content and reveal blocks get their own message below.
    hadExplain = false
    blockLines = withStandInExplain(body)
  }

  // Strip `{mistake=tag}` from option lines, remembering the tag per option.
  const mistakesByOption = new Map<number, string>()
  blockLines = blockLines.map((l, k) => {
    const m = MISTAKE_OPTION_RE.exec(l)
    if (!m) {
      if (l.includes("{mistake=")) {
        errors.push({
          line: bodyLines[k],
          message: "`{mistake=…}` is only allowed at the end of an MCQ option line.",
        })
        ok = false
      }
      return l
    }
    const tag = m[3]
    if (!topic.mistakes[tag]) {
      errors.push({
        line: bodyLines[k],
        message: `Unknown mistake tag "${tag}" (add it to the front-matter \`mistakes\`).`,
      })
      ok = false
    }
    mistakesByOption.set(Number(m[2]) - 1, tag)
    return m[1]
  })

  const block = parseSingleBlock(blockLines, line, errors)
  if (!block || !ok) return null
  if (block.type === "content") {
    errors.push({ line, message: "A practice item must be an input or MCQ block (`?` prompt, answer, `**Solution:**`)." })
    return null
  }
  if (block.type === "reveal") {
    errors.push({ line, message: "Reveal blocks can't be graded, so they are not allowed in `# Practice`." })
    return null
  }
  if (!hadExplain && !solutionSteps) {
    errors.push({ line, message: "A practice item needs a `**Solution:**` with `**Step:**` lines." })
    return null
  }
  const base = {
    id: id!,
    kp: kp!,
    difficulty,
    status: statusText === "paused" ? ("paused" as const) : ("active" as const),
    ...(section != null ? { section } : {}),
    ...(block.title != null ? { title: block.title } : {}),
    prompt: block.prompt,
    explanation: hadExplain ? block.explanation : "",
    ...(solutionSteps ? { solutionSteps } : {}),
    line,
  }
  if (block.type === "input") {
    if (mistakesByOption.size > 0) {
      errors.push({ line, message: "`{mistake=…}` tags only apply to MCQ options." })
      return null
    }
    const answerSpec: MathAnswerSpec = {
      fields: block.fields,
      ...(block.tolerance != null ? { tolerance: block.tolerance } : {}),
      ...(block.anyOrder ? { anyOrder: block.anyOrder } : {}),
      ...(block.template != null ? { template: block.template } : {}),
      ...(block.boxplot != null ? { boxplot: block.boxplot } : {}),
      ...(block.plot != null ? { plot: block.plot } : {}),
      ...(block.venn != null ? { venn: block.venn } : {}),
      ...(block.tree != null ? { tree: block.tree } : {}),
      ...(block.choose != null ? { choose: block.choose } : {}),
      ...(block.logic != null ? { logic: block.logic } : {}),
    }
    return { ...base, format: "input", answerSpec }
  }
  if (mcqAnswerKey(block).some((n) => mistakesByOption.has(n))) {
    errors.push({ line, message: "The correct option can't carry a `{mistake=…}` tag." })
    return null
  }
  return {
    ...base,
    format: "mcq",
    options: block.options.map((markdown, n) => {
      const mistake = mistakesByOption.get(n)
      return mistake ? { markdown, mistake } : { markdown }
    }),
    correctIndex: block.correctIndex,
    ...(block.correctIndices ? { correctIndices: block.correctIndices } : {}),
  }
}

/**
 * Cut a block's trailing `**Solution:**` (the TakeAway parser would read `**Step:**` as a
 * reveal block). Null when there is none, false when it is malformed.
 */
function cutSolution(
  body: string[],
  bodyLines: number[],
  errors: DojoIssue[]
): { blockLines: string[]; steps: string[]; hadExplain: boolean } | null | false {
  const solIndex = body.findIndex((l) => SOLUTION_RE.test(l.trim()))
  if (solIndex < 0) return null
  const steps = parseSolution(body.slice(solIndex), bodyLines.slice(solIndex), errors)
  if (!steps) return false
  const blockLines = body.slice(0, solIndex)
  return { blockLines, steps, hadExplain: blockLines.some((l) => EXPLAIN_RE.test(l.trim())) }
}

/**
 * Dojo teaches through the Solution and has no `**Explain:**`, but the TakeAway parser
 * needs one to recognise the block, so stand one in. Callers replace the explanation.
 */
function withStandInExplain(lines: string[]): string[] {
  return lines.some((l) => EXPLAIN_RE.test(l.trim())) ? lines : [...lines, "", "**Explain:** -"]
}

/** Solution steps as one Markdown explanation, for players that show `block.explanation`. */
function stepsAsMarkdown(steps: string[]): string {
  return steps.map((s, i) => `**${i + 1}.** ${s}`).join("\n\n")
}

function parseSolution(lines: string[], lineNos: number[], errors: DojoIssue[]): string[] | null {
  const line = lineNos[0]
  const head = SOLUTION_RE.exec(lines[0].trim())
  if (head && head[1].trim()) {
    errors.push({ line, message: "Put solution text on `**Step:**` lines after `**Solution:**`." })
    return null
  }
  const steps: string[] = []
  let current: string[] | null = null
  for (let k = 1; k < lines.length; k++) {
    const tr = lines[k].trim()
    if (EXPLAIN_RE.test(tr) || SOLUTION_RE.test(tr)) {
      errors.push({ line: lineNos[k], message: "`**Solution:**` must be the last section of an item." })
      return null
    }
    const step = STEP_RE.exec(tr)
    if (step) {
      if (current) steps.push(current.join("\n").trim())
      current = [step[1]]
    } else if (current) current.push(lines[k])
    else if (tr) {
      errors.push({ line: lineNos[k], message: "Expected `**Step:**` after `**Solution:**`." })
      return null
    }
  }
  if (current) steps.push(current.join("\n").trim())
  if (steps.length === 0 || steps.some((s) => !s)) {
    errors.push({ line, message: "`**Solution:**` needs one or more non-empty `**Step:**` lines." })
    return null
  }
  return steps
}

// ── Shared ──

function parseSingleBlock(lines: string[], line: number, errors: DojoIssue[]): LessonBlock | null {
  const parsed = parseLessonMarkdownToBlocks(lines.join("\n"))
  if (!parsed.ok) {
    errors.push({ line, message: parsed.error.replace(/ \(segment \d+\)/, "") })
    return null
  }
  if (parsed.blocks.length === 0) {
    errors.push({ line, message: "Empty block." })
    return null
  }
  return parsed.blocks[0]
}

function firstNonBlank(lines: string[]): number {
  const i = lines.findIndex((l) => l.trim() !== "")
  return i < 0 ? 0 : i
}
