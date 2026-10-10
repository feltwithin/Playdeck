/**
 * Course compile: parse every topic source, then resolve what spans topics
 * (prerequisites, id uniqueness, cycles) and derive the published fields
 * (`b`, `passB`, `entryB`, hashes). Pure TS, shared by the Studio preview and
 * publish.
 */

import type { MathAnswerSpec } from "@/features/math-input/answer"
import type { LessonBlock } from "@/features/takeaway/parse-lesson-blocks"

import { hashString, hashValue } from "./hash"
import {
  parseTopic,
  type BlockRole,
  type DojoIssue,
  type ItemOption,
  type LessonKind,
  type ParsedTopic,
} from "./parse-topic"
import { difficultyToB } from "./settings"

export type TopicSource = { topicKey: string; markdown: string }

export type CourseIssue = DojoIssue & { topicKey: string }

export type CompiledTopic = { key: string; title: string; order: number; contentHash: string }

export type CompiledKp = {
  key: string
  topicKey: string
  title: string
  /** Position within the topic. */
  order: number
  prerequisiteKeys: string[]
  entryB: number
  passB: number
  contentHash: string
}

export type CompiledLessonBlock = {
  role: BlockRole
  kpKey?: string
  checkKey?: string
  block: LessonBlock
}

export type CompiledLesson = {
  key: string
  topicKey: string
  kind: LessonKind
  title: string
  estMinutes: number
  blocks: CompiledLessonBlock[]
  contentHash: string
}

export type CompiledItem = {
  key: string
  topicKey: string
  kpKey: string
  difficulty: number
  b: number
  format: "input" | "mcq"
  title?: string
  prompt: string
  options?: ItemOption[]
  correctIndex?: number
  answerSpec?: MathAnswerSpec
  explanation: string
  solutionSteps?: string[]
  status: "active" | "paused"
  contentHash: string
  answerHash: string
}

export type CompiledCourse = {
  topics: CompiledTopic[]
  kps: CompiledKp[]
  lessons: CompiledLesson[]
  items: CompiledItem[]
}

export type CompileResult = {
  /** Null when there are errors. */
  course: CompiledCourse | null
  /** Parsed topics (best effort), keyed by source topicKey, for previews. */
  topics: Record<string, ParsedTopic | null>
  errors: CourseIssue[]
  warnings: CourseIssue[]
  /** Hash of each source's markdown, to detect edits between preview and publish. */
  sourceHashes: Record<string, string>
}

export function hashSource(markdown: string): string {
  return hashString(markdown)
}

export function compileCourse(sources: TopicSource[]): CompileResult {
  const errors: CourseIssue[] = []
  const warnings: CourseIssue[] = []
  const topics: Record<string, ParsedTopic | null> = {}
  const sourceHashes: Record<string, string> = {}

  for (const source of sources) {
    sourceHashes[source.topicKey] = hashSource(source.markdown)
    const result = parseTopic(source.markdown)
    topics[source.topicKey] = result.topic
    errors.push(...result.errors.map((e) => ({ ...e, topicKey: source.topicKey })))
    warnings.push(...result.warnings.map((w) => ({ ...w, topicKey: source.topicKey })))
    if (result.topic && result.topic.key !== source.topicKey) {
      errors.push({
        topicKey: source.topicKey,
        line: 2,
        message: `Front matter says \`topic: ${result.topic.key}\`, but this source is "${source.topicKey}".`,
      })
    }
  }
  const parsed = Object.entries(topics).filter((e): e is [string, ParsedTopic] => e[1] != null)

  // ── Course-wide uniqueness ──
  const kpOwner = new Map<string, { topicKey: string; line: number }>()
  const idOwner = new Map<string, string>()
  for (const [topicKey, topic] of parsed) {
    for (const kp of topic.kps) {
      const prev = kpOwner.get(kp.key)
      if (prev) {
        errors.push({ topicKey, line: kp.line, message: `KP key "${kp.key}" is already used in topic "${prev.topicKey}".` })
      } else kpOwner.set(kp.key, { topicKey, line: kp.line })
    }
    const ids: [string, number][] = [
      ...topic.lessons.map((l): [string, number] => [l.id, l.line]),
      ...topic.lessons.flatMap((l) =>
        l.blocks.filter((b) => b.checkId).map((b): [string, number] => [b.checkId!, b.line])
      ),
      ...topic.items.map((i): [string, number] => [i.id, i.line]),
    ]
    for (const [id, line] of ids) {
      const prev = idOwner.get(id)
      if (prev != null && prev !== topicKey) {
        errors.push({ topicKey, line, message: `Id "${id}" is already used in topic "${prev}".` })
      } else idOwner.set(id, topicKey)
    }
  }

  // ── Prerequisites: resolve, then detect cycles ──
  const prereqs = new Map<string, string[]>()
  for (const [topicKey, topic] of parsed) {
    for (const kp of topic.kps) {
      const resolved: string[] = []
      for (const ref of kp.prerequisites) {
        const [a, b] = ref.split("/")
        const kpKey = b ?? a
        const owner = kpOwner.get(kpKey)
        if (!owner || (b != null && owner.topicKey !== a)) {
          errors.push({ topicKey, line: kp.line, message: `KP "${kp.key}": unknown prerequisite "${ref}".` })
        } else if (kpKey === kp.key) {
          errors.push({ topicKey, line: kp.line, message: `KP "${kp.key}" can't be its own prerequisite.` })
        } else if (!resolved.includes(kpKey)) resolved.push(kpKey)
      }
      prereqs.set(kp.key, resolved)
    }
  }
  for (const cycle of findCycles(prereqs)) {
    const owner = kpOwner.get(cycle[0])!
    errors.push({
      topicKey: owner.topicKey,
      line: owner.line,
      message: `Prerequisite cycle: ${[...cycle, cycle[0]].join(" → ")}.`,
    })
  }

  errors.sort((x, y) => (x.topicKey === y.topicKey ? x.line - y.line : x.topicKey < y.topicKey ? -1 : 1))
  if (errors.length > 0) return { course: null, topics, errors, warnings, sourceHashes }

  // ── Build the compiled rows ──
  const course: CompiledCourse = { topics: [], kps: [], lessons: [], items: [] }
  for (const [topicKey, topic] of parsed) {
    course.topics.push({
      key: topic.key,
      title: topic.title,
      order: topic.order,
      contentHash: hashValue({ title: topic.title, order: topic.order }),
    })
    const items = topic.items.map((it): CompiledItem => {
      const content = {
        kpKey: it.kp,
        difficulty: it.difficulty,
        format: it.format,
        title: it.title,
        prompt: it.prompt,
        options: it.options?.map((o) => {
          const message = o.mistake ? topic.mistakes[o.mistake] : undefined
          return message ? { ...o, mistakeMessage: message } : o
        }),
        correctIndex: it.correctIndex,
        answerSpec: it.answerSpec,
        explanation: it.explanation,
        solutionSteps: it.solutionSteps,
        status: it.status,
      }
      return {
        key: it.id,
        topicKey,
        ...content,
        b: difficultyToB(it.difficulty),
        contentHash: hashValue(content),
        answerHash: hashValue({ correctIndex: it.correctIndex, answerSpec: it.answerSpec }),
      }
    })
    course.items.push(...items)
    topic.kps.forEach((kp, order) => {
      const bs = items
        .filter((it) => it.kpKey === kp.key && it.status === "active")
        .map((it) => it.b)
        .sort((x, y) => x - y)
      const fields = {
        title: kp.title,
        order,
        prerequisiteKeys: prereqs.get(kp.key) ?? [],
        entryB: percentile(bs, 0.25),
        passB: percentile(bs, 0.5),
      }
      course.kps.push({ key: kp.key, topicKey, ...fields, contentHash: hashValue({ topicKey, ...fields }) })
    })
    for (const lesson of topic.lessons) {
      const fields = {
        kind: lesson.kind,
        title: lesson.title,
        estMinutes: lesson.minutes,
        blocks: lesson.blocks.map(
          (b): CompiledLessonBlock => ({
            role: b.role,
            ...(b.kp ? { kpKey: b.kp } : {}),
            ...(b.checkId ? { checkKey: b.checkId } : {}),
            block: b.block,
          })
        ),
      }
      course.lessons.push({ key: lesson.id, topicKey, ...fields, contentHash: hashValue({ topicKey, ...fields }) })
    }
  }
  return { course, topics, errors, warnings, sourceHashes }
}

/** Linear-interpolated percentile of sorted values; 0 when empty. */
export function percentile(sorted: number[], q: number): number {
  if (sorted.length === 0) return 0
  const pos = (sorted.length - 1) * q
  const lo = Math.floor(pos)
  const hi = Math.ceil(pos)
  return sorted[lo] + (sorted[hi] - sorted[lo]) * (pos - lo)
}

/** One representative cycle per strongly-connected loop, as KP keys in edge order. */
function findCycles(edges: Map<string, string[]>): string[][] {
  const state = new Map<string, "visiting" | "done">()
  const stack: string[] = []
  const cycles: string[][] = []
  const visit = (node: string) => {
    state.set(node, "visiting")
    stack.push(node)
    for (const next of edges.get(node) ?? []) {
      const s = state.get(next)
      if (s === "visiting") cycles.push(stack.slice(stack.indexOf(next)))
      else if (s == null) visit(next)
    }
    stack.pop()
    state.set(node, "done")
  }
  for (const node of edges.keys()) if (!state.has(node)) visit(node)
  return cycles
}
