import { readFileSync } from "node:fs"
import path from "node:path"

import { describe, expect, it } from "vitest"

import { compileCourse, percentile, type TopicSource } from "@/features/dojo/content/compile-course"
import { diffCourse, EMPTY_SNAPSHOT, type PublishedSnapshot } from "@/features/dojo/content/diff"
import { hashValue } from "@/features/dojo/content/hash"

const fixture = (name: string) =>
  readFileSync(path.join(__dirname, "fixtures", name), "utf8")

const SOURCES: TopicSource[] = [
  { topicKey: "combinations", markdown: fixture("combinations.md") },
  { topicKey: "binomial", markdown: fixture("binomial.md") },
]

function topic(key: string, kps: { key: string; prereqs?: string[] }[]): TopicSource {
  const kpYaml = kps
    .map((k) => `  - key: ${k.key}\n    title: ${k.key}\n    prerequisites: [${(k.prereqs ?? []).join(", ")}]`)
    .join("\n")
  const examples = kps.map((k) => `:: role=example kp=${k.key}\nEx.`).join("\n\n---\n\n")
  return {
    topicKey: key,
    markdown: `---\ntopic: ${key}\ntitle: ${key}\norder: 1\nkps:\n${kpYaml}\n---\n\n# Lesson: full\n:: id=${key}-L minutes=1\n\n${examples}\n`,
  }
}

/** Snapshot that matches a compiled course exactly (as if just published). */
function snapshotOf(course: NonNullable<ReturnType<typeof compileCourse>["course"]>): PublishedSnapshot {
  return {
    topics: course.topics.map((t) => ({ key: t.key, contentHash: t.contentHash, retired: false })),
    kps: course.kps.map((k) => ({
      key: k.key,
      contentHash: k.contentHash,
      retired: false,
      prerequisiteKeys: k.prerequisiteKeys,
    })),
    lessons: course.lessons.map((l) => ({ key: l.key, contentHash: l.contentHash, retired: false })),
    items: course.items.map((i) => ({
      key: i.key,
      contentHash: i.contentHash,
      answerHash: i.answerHash,
      retired: false,
    })),
  }
}

describe("compileCourse: binomial + combinations fixtures", () => {
  const result = compileCourse(SOURCES)

  it("compiles cleanly", () => {
    expect(result.errors).toEqual([])
    // The combinations stub is deliberately thin.
    expect(result.warnings.every((w) => w.topicKey === "combinations")).toBe(true)
    expect(result.course).not.toBeNull()
  })

  it("resolves prerequisites across topics", () => {
    const kps = new Map(result.course!.kps.map((k) => [k.key, k]))
    expect(kps.get("binom-point")!.prerequisiteKeys).toEqual(["comb-formula"])
    expect(kps.get("binom-complement")!.prerequisiteKeys).toEqual(["binom-upper"])
    expect(kps.get("binom-interval")).toMatchObject({ topicKey: "binomial", order: 2 })
  })

  it("derives b, passB and entryB from active items", () => {
    const course = result.course!
    const bc1 = course.items.find((i) => i.key === "bc-001")!
    expect(bc1.b).toBe(-2)
    const point = course.kps.find((k) => k.key === "binom-point")!
    // d: 1,1,1,2,2,2,3,3,3,3,4,4,4,5,5 → b sorted; p25 = -1, p50 = 0.
    expect(point.entryB).toBe(-1)
    expect(point.passB).toBe(0)
  })

  it("compiles lesson blocks with kp keys and check keys", () => {
    const full = result.course!.lessons.find((l) => l.key === "binom-L1")!
    expect(full.kind).toBe("full")
    expect(full.estMinutes).toBe(12)
    expect(full.blocks[2]).toMatchObject({ role: "check", kpKey: "binom-point", checkKey: "binom-L1-c1" })
  })

  it("is deterministic", () => {
    expect(compileCourse(SOURCES).course).toEqual(result.course)
  })
})

describe("compileCourse: errors", () => {
  it("rejects unknown prerequisites and wrong topic qualifiers", () => {
    const r = compileCourse([topic("a", [{ key: "x", prereqs: ["nope", "b/y"] }]), topic("c", [{ key: "y" }])])
    expect(r.course).toBeNull()
    expect(r.errors.map((e) => e.message)).toEqual([
      'KP "x": unknown prerequisite "nope".',
      'KP "x": unknown prerequisite "b/y".',
    ])
  })

  it("rejects self-prerequisites and cycles across topics", () => {
    const self = compileCourse([topic("a", [{ key: "x", prereqs: ["x"] }])])
    expect(self.errors.map((e) => e.message)).toEqual(['KP "x" can\'t be its own prerequisite.'])

    const cyc = compileCourse([
      topic("a", [{ key: "x", prereqs: ["b/y"] }]),
      topic("b", [{ key: "y", prereqs: ["z"] }, { key: "z", prereqs: ["a/x"] }]),
    ])
    expect(cyc.errors).toHaveLength(1)
    expect(cyc.errors[0]).toMatchObject({ topicKey: "a", message: "Prerequisite cycle: x → y → z → x." })
  })

  it("rejects duplicate KP keys and ids across topics", () => {
    const a = topic("a", [{ key: "x" }])
    const b = topic("b", [{ key: "x" }])
    b.markdown = b.markdown.replace("id=b-L", "id=a-L")
    const msgs = compileCourse([a, b]).errors.map((e) => e.message)
    expect(msgs).toContain('KP key "x" is already used in topic "a".')
    expect(msgs).toContain('Id "a-L" is already used in topic "a".')
  })

  it("rejects a source whose front matter names another topic", () => {
    const r = compileCourse([{ ...topic("a", [{ key: "x" }]), topicKey: "other" }])
    expect(r.errors[0].message).toBe('Front matter says `topic: a`, but this source is "other".')
  })

  it("passes parse errors through with their topic", () => {
    const r = compileCourse([{ topicKey: "a", markdown: "nope" }])
    expect(r.errors).toEqual([{ topicKey: "a", line: 1, message: "A topic must start with `---` front matter." }])
  })
})

describe("percentile", () => {
  it("interpolates", () => {
    expect(percentile([], 0.5)).toBe(0)
    expect(percentile([1], 0.25)).toBe(1)
    expect(percentile([-2, -1, 0, 1], 0.5)).toBe(-0.5)
    expect(percentile([-2, -1, 0, 1, 2], 0.25)).toBe(-1)
  })
})

describe("diffCourse", () => {
  const course = compileCourse(SOURCES).course!

  it("first publish adds everything", () => {
    const d = diffCourse(course, EMPTY_SNAPSHOT)
    expect(d.topics.added).toEqual(["combinations", "binomial"])
    expect(d.items.added).toHaveLength(course.items.length)
    expect(d.isEmpty).toBe(false)
  })

  it("republishing unchanged content is empty", () => {
    const d = diffCourse(course, snapshotOf(course))
    expect(d.isEmpty).toBe(true)
    expect(d.items.unchanged).toBe(course.items.length)
    expect(d.answerKeyChanges).toEqual([])
  })

  it("an edited explanation changes one item but not its answer key", () => {
    const edited = SOURCES.map((s) => ({
      ...s,
      markdown: s.markdown.replace("$P(X=1) = \\binom{3}{1}", "$P(X=1) = \\binom{3}{1} "),
    }))
    const next = compileCourse(edited).course!
    const d = diffCourse(next, snapshotOf(course))
    expect(d.items.changed).toEqual(["bp-001"])
    expect(d.answerKeyChanges).toEqual([])
    expect(d.kps.changed).toEqual([])
  })

  it("an answer change is an answer-key change", () => {
    const edited = SOURCES.map((s) => ({
      ...s,
      markdown: s.markdown.replace("**Answer:** \\frac{3}{8}", "**Answer:** \\frac{3}{4}"),
    }))
    const d = diffCourse(compileCourse(edited).course!, snapshotOf(course))
    expect(d.items.changed).toEqual(["bp-001"])
    expect(d.answerKeyChanges).toEqual(["bp-001"])
  })

  it("a removed item is retired, and a retired row coming back is changed", () => {
    const snap = snapshotOf(course)
    const without = { ...course, items: course.items.filter((i) => i.key !== "bp-001") }
    expect(diffCourse(without, snap).items.retired).toEqual(["bp-001"])
    const retiredSnap = {
      ...snap,
      items: snap.items.map((i) => (i.key === "bp-001" ? { ...i, retired: true } : i)),
    }
    expect(diffCourse(course, retiredSnap).items.changed).toEqual(["bp-001"])
    expect(diffCourse(without, retiredSnap).isEmpty).toBe(true)
  })

  it("reports prerequisite changes", () => {
    const snap = snapshotOf(course)
    snap.kps = snap.kps.map((k) => (k.key === "binom-upper" ? { ...k, prerequisiteKeys: [] } : k))
    expect(diffCourse(course, snap).prerequisiteChanges).toEqual(["binom-upper"])
  })
})

describe("hashValue", () => {
  it("ignores key order and undefined fields", () => {
    expect(hashValue({ a: 1, b: [1, { c: 2 }] })).toBe(hashValue({ b: [1, { c: 2 }], a: 1, z: undefined }))
    expect(hashValue({ a: 1 })).not.toBe(hashValue({ a: 2 }))
  })
})
