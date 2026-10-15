import { readFileSync } from "node:fs"
import path from "node:path"

import { describe, expect, it } from "vitest"

import { parseTopic } from "@/features/dojo/content/parse-topic"

const fixture = (name: string) =>
  readFileSync(path.join(__dirname, "fixtures", name), "utf8")

const HEADER = `---
topic: t
title: Topic
order: 1
kps:
  - key: a
    title: KP A
mistakes:
  oops: "Oops."
---
`

/** Header (10 lines) + a full lesson with one example for `a` (body starts line 11). */
const LESSON = `
# Lesson: full
:: id=L1 minutes=5

:: role=example kp=a
Worked example.
`

function parse(body: string, header = HEADER) {
  return parseTopic(header + LESSON + body)
}

/** Line number of the first line containing `needle` in the parsed source. */
function lineOf(source: string, needle: string) {
  return source.split("\n").findIndex((l) => l.includes(needle)) + 1
}

describe("parseTopic: binomial fixture", () => {
  const result = parseTopic(fixture("binomial.md"))

  it("parses with no errors or warnings", () => {
    expect(result.errors).toEqual([])
    expect(result.warnings).toEqual([])
  })

  it("reads the front matter", () => {
    const topic = result.topic!
    expect(topic).toMatchObject({ key: "binomial", title: "The Binomial Distribution", order: 7 })
    expect(topic.kps.map((k) => k.key)).toEqual([
      "binom-point",
      "binom-upper",
      "binom-interval",
      "binom-complement",
    ])
    expect(topic.kps[0].prerequisites).toEqual(["combinations/comb-formula"])
    expect(topic.mistakes["off-by-one"]).toBe("Watch the endpoint: $>$ and $\\ge$ include different terms.")
  })

  it("reads three lessons with roles, kps and check ids", () => {
    const { lessons } = result.topic!
    expect(lessons.map((l) => [l.id, l.kind, l.minutes, l.title])).toEqual([
      ["binom-L1", "full", 12, "The binomial distribution"],
      ["binom-R1", "recap", 4, "The Binomial Distribution"],
      ["binom-A1", "alternative", 10, "Counting paths"],
    ])
    const full = lessons[0]
    expect(full.blocks[0]).toMatchObject({ role: "tutorial", block: { type: "content", title: "What is a binomial random variable?" } })
    expect(full.blocks[0].kp).toBeUndefined()
    expect(full.blocks[1]).toMatchObject({ role: "example", kp: "binom-point" })
    expect(full.blocks[2]).toMatchObject({ role: "check", kp: "binom-point", checkId: "binom-L1-c1", block: { type: "input" } })
    expect(full.blocks.filter((b) => b.role === "check")).toHaveLength(4)
  })

  it("reads items: input and mcq, difficulty, mistakes, solutions", () => {
    const { items } = result.topic!
    expect(items).toHaveLength(63)
    const bp1 = items.find((i) => i.id === "bp-001")!
    expect(bp1).toMatchObject({ kp: "binom-point", difficulty: 1, format: "input", status: "active" })
    expect(bp1.answerSpec?.fields[0].answers[0]).toEqual({ kind: "expression", latex: "\\frac{3}{8}" })
    expect(bp1.solutionSteps).toBeUndefined()

    const mcq = items.find((i) => i.id === "bc-016")!
    expect(mcq.format).toBe("mcq")
    expect(mcq.correctIndex).toBe(1)
    expect(mcq.options).toEqual([
      { markdown: "$0.1493$", mistake: "no-complement" },
      { markdown: "$0.8507$" },
      { markdown: "$0.9999$", mistake: "swapped-p" },
      { markdown: "$0.6172$", mistake: "off-by-one" },
      { markdown: "$0.2335$" },
    ])
    expect(mcq.solutionSteps).toHaveLength(3)
    expect(mcq.explanation).not.toContain("Solution")
    expect(mcq.explanation).not.toContain("Step")

    const withSteps = items.find((i) => i.id === "bp-012")!
    expect(withSteps.answerSpec?.tolerance).toBe(0.00005)
    expect(withSteps.solutionSteps?.[0]).toContain("B(15, 0.4)")
  })
})

describe("parseTopic: front matter", () => {
  it("requires front matter", () => {
    expect(parseTopic("# Practice").errors).toEqual([
      { line: 1, message: "A topic must start with `---` front matter." },
    ])
  })

  it("requires the closing fence", () => {
    expect(parseTopic("---\ntopic: a\n").errors[0].message).toMatch(/not closed/)
  })

  it("reports YAML syntax errors with lines", () => {
    const r = parseTopic("---\ntopic: a\ntitle: [unclosed\n---\n")
    expect(r.topic).toBeNull()
    expect(r.errors[0].message).toMatch(/^Front matter:/)
    expect(r.errors[0].line).toBeGreaterThanOrEqual(3)
  })

  it("validates keys, title, order and kps with line numbers", () => {
    const src = `---
topic: Bad Key
order: 1.5
extra: 1
kps:
  - key: ok
    title: OK
  - key: ok
    title: Dup
  - key: x
    weird: 1
---
`
    const r = parseTopic(src)
    expect(r.topic).toBeNull()
    const msgs = r.errors.map((e) => `${e.line}: ${e.message}`)
    expect(msgs).toContain("4: Unknown front-matter key \"extra\".")
    expect(msgs).toContain("2: `topic` must be a key like `binomial` ([a-z0-9-]).")
    expect(msgs).toContain("1: `title` is required.")
    expect(msgs).toContain("3: `order` must be an integer.")
    expect(msgs).toContain("8: Duplicate KP key \"ok\".")
    expect(msgs).toContain("10: Unknown KP field \"weird\".")
    expect(msgs).toContain("10: KP \"x\" needs a `title`.")
  })

  it("rejects bad prerequisites and mistake tags", () => {
    const src = `---
topic: t
title: T
order: 1
kps:
  - key: a
    title: A
    prerequisites: [a/b/c, Bad]
mistakes:
  Bad_Tag: ""
---
`
    const msgs = parseTopic(src).errors.map((e) => e.message)
    expect(msgs).toContain('KP "a": bad prerequisite "a/b/c" (use `kp` or `topic/kp`).')
    expect(msgs).toContain('KP "a": bad prerequisite "Bad" (use `kp` or `topic/kp`).')
    expect(msgs).toContain('Mistake tag "Bad_Tag" must be [a-z0-9-].')
    expect(msgs).toContain('Mistake "Bad_Tag" needs a message.')
  })

  it("requires a non-empty kps list", () => {
    const r = parseTopic("---\ntopic: t\ntitle: T\norder: 1\nkps: []\n---\n")
    expect(r.errors.map((e) => e.message)).toContain("`kps` must be a non-empty list.")
  })
})

describe("parseTopic: lessons", () => {
  it("requires a full lesson and an example per KP", () => {
    const r = parseTopic(`${HEADER}
# Lesson: recap
:: id=R1 minutes=2

:: role=tutorial
Hi.
`)
    const msgs = r.errors.map((e) => e.message)
    expect(msgs).toContain("The topic needs a `# Lesson: full`.")
    expect(parseTopic(`${HEADER}
# Lesson: full
:: id=L1 minutes=2

Just a tutorial.
`).errors).toEqual([
      { line: 6, message: 'KP "a" needs at least one `role=example` block in the full lesson.' },
    ])
  })

  it("defaults a block without meta to a tutorial and reads meta after a ## title", () => {
    const r = parse(`
---

## Titled
:: role=example kp=a
Second example.

---

No meta here.
`)
    expect(r.errors).toEqual([])
    const blocks = r.topic!.lessons[0].blocks
    expect(blocks.map((b) => b.role)).toEqual(["example", "example", "tutorial"])
    expect(blocks[1].block).toMatchObject({ type: "content", title: "Titled", markdown: "Second example." })
  })

  it("accepts an optional kp on a tutorial", () => {
    const r = parse(`
---

:: role=tutorial kp=a
Explains a.

---

General intro.
`)
    expect(r.errors).toEqual([])
    const blocks = r.topic!.lessons[0].blocks
    expect(blocks.map((b) => [b.role, b.kp])).toEqual([
      ["example", "a"],
      ["tutorial", "a"],
      ["tutorial", undefined],
    ])
  })

  it("validates lesson headings and meta", () => {
    const src = `${HEADER}
# Lesson: full
:: id=L1 minutes=5

:: role=example kp=a
Ex.

---

# Lesson: bogus
:: id=X minutes=1

---

# Lesson: recap
Missing meta.

---

# Lesson: recap
:: id=R1 minutes=zero

---

# Lesson: full
:: id=L2 minutes=3 colour=red
`
    const msgs = parseTopic(src).errors.map((e) => `${e.line}: ${e.message}`)
    expect(msgs).toContain(`${lineOf(src, "Lesson: bogus")}: Lesson kind must be full, recap or alternative (got "bogus").`)
    expect(msgs).toContain(`${lineOf(src, "Missing meta") - 1}: A lesson heading must be followed by \`:: id=… minutes=…\`.`)
    expect(msgs).toContain(`${lineOf(src, "minutes=zero")}: Lesson \`minutes\` must be a positive integer.`)
    expect(msgs).toContain(`${lineOf(src, "colour=red")}: Unknown meta key "colour" here (allowed: id, minutes, title).`)
  })

  it("rejects a second full lesson and empty lessons", () => {
    const src = `${HEADER}${LESSON}
---

# Lesson: full
:: id=L2 minutes=3
`
    const msgs = parseTopic(src).errors.map((e) => `${e.line}: ${e.message}`)
    expect(msgs).toContain(`${lineOf(src, "id=L2") - 1}: A topic may have only one \`# Lesson: full\`.`)
    expect(msgs).toContain(`${lineOf(src, "id=L2") - 1}: Lesson "L2" has no blocks.`)
  })

  it("validates block roles, kps and check ids", () => {
    const src = parse(`
---

:: role=intro
X.

---

:: role=example
Y.

---

:: role=example kp=zzz
Z.

---

:: role=tutorial kp=qqq
T.

---

:: role=tutorial kp=a id=c1
E.

---

:: role=check kp=a
Not gradable.

---

:: role=check kp=a id=L1
? 1+1?

**Answer:** 2
**Explain:** Two.
`)
    const msgs = src.errors.map((e) => e.message)
    expect(msgs).toContain('Block role must be tutorial, example or check (got "intro").')
    expect(msgs).toContain("A example block needs `kp=…`.")
    expect(msgs).toContain('Unknown KP "zzz" (not in this topic\'s `kps`).')
    expect(msgs).toContain('Unknown KP "qqq" (not in this topic\'s `kps`).')
    expect(msgs).toContain("Only check and example blocks take an `id`.")
    expect(msgs).toContain("A check block must be an MCQ, input or reveal block.")
    expect(msgs.some((m) => m.startsWith('Duplicate id "L1"'))).toBe(true)
  })

  it("strips mistake tags from lesson-check options", () => {
    const src = parse(`
---

:: role=check kp=a id=Lm
? Pick one.

1. A
2. B {mistake=oops}
3. C
4. D
5. E

**Correct:** 1
**Explain:** A is right because it is.
`)
    const check = src.topic!.lessons[0].blocks.find((b) => b.checkId === "Lm")!.block
    expect(check.type === "mcq" && check.options[1]).toBe("B")
  })

  it("re-anchors TakeAway block errors to the block line", () => {
    const body = `
---

:: role=check kp=a
? Pick one

1. a
2. b

**Correct:** 1
**Explain:** x
`
    const src = HEADER + LESSON + body
    const r = parseTopic(src)
    expect(r.errors).toEqual([
      { line: lineOf(src, ":: role=check"), message: 'Invalid MCQ block: Expected line "3. …" for option 3.' },
    ])
  })

  it("rejects a misplaced meta line and content outside sections", () => {
    const src = `${HEADER}
Stray text.
${LESSON}
---

Some text
:: role=tutorial
`
    const msgs = parseTopic(src).errors.map((e) => `${e.line}: ${e.message}`)
    expect(msgs).toContain(`${lineOf(src, "Stray")}: Content must be inside a \`# Lesson: <kind>\` or \`# Practice\` section.`)
    expect(msgs).toContain(
      `${lineOf(src, ":: role=tutorial")}: A meta line must be the first line of a block (or follow its \`## Title\`).`
    )
  })

  it("parses quoted meta values and rejects malformed meta", () => {
    const ok = parseTopic(HEADER + `
# Lesson: alternative
:: id=A1 minutes=3 title="Another way"

T.
` + LESSON)
    expect(ok.topic!.lessons[0].title).toBe("Another way")
    const bad = parse(`
---

:: role=tutorial role=example
X.

---

:: role
Y.
`)
    const msgs = bad.errors.map((e) => e.message)
    expect(msgs).toContain('Meta key "role" appears twice.')
    expect(msgs).toContain('Bad meta line: expected key=value at "role".')
  })
})

describe("parseTopic: practice items", () => {
  const item = (meta: string, rest = "? 1+1?\n\n**Answer:** 2\n**Explain:** Two.") =>
    `\n---\n\n# Practice\n\n${meta}\n${rest}\n`

  it("parses an input item", () => {
    const r = parse(item(":: id=i1 kp=a d=2 status=paused"))
    expect(r.errors).toEqual([])
    expect(r.topic!.items[0]).toMatchObject({
      id: "i1",
      kp: "a",
      difficulty: 2,
      status: "paused",
      format: "input",
      prompt: "1+1?",
      explanation: "Two.",
      answerSpec: { fields: [{ answers: [{ kind: "expression", latex: "2" }] }] },
    })
  })

  it("parses a multi-select mcq item and keeps mistake tags off its correct options", () => {
    const options = (tag2: string) =>
      `? Which apply?\n\n1. A\n2. B${tag2}\n3. C\n4. D\n5. E\n\n**Correct:** 1, 2\n**Explain:** A and B.`
    const r = parse(item(":: id=m1 kp=a d=3", options("")))
    expect(r.errors).toEqual([])
    expect(r.topic!.items[0]).toMatchObject({
      format: "mcq",
      correctIndex: 0,
      correctIndices: [0, 1],
    })
    expect(parse(item(":: id=m1 kp=a d=3", options(" {mistake=oops}"))).errors.map((e) => e.message))
      .toContain("The correct option can't carry a `{mistake=…}` tag.")
  })

  it("validates item meta", () => {
    const msgs = (meta: string) => parse(item(meta)).errors.map((e) => e.message)
    expect(msgs("? no meta")).toContain("A practice item must start with `:: id=… kp=… d=…`.")
    expect(msgs(":: kp=a d=1")).toContain("Item `id` is required ([A-Za-z0-9_.-]).")
    expect(msgs(":: id=i1 d=1")).toContain("Item `kp` is required.")
    expect(msgs(":: id=i1 kp=b d=1")).toContain('Unknown KP "b" (not in this topic\'s `kps`).')
    expect(msgs(":: id=i1 kp=a d=6")).toContain("Item `d` must be an integer 1–5.")
    expect(msgs(":: id=i1 kp=a d=1.5")).toContain("Item `d` must be an integer 1–5.")
    expect(msgs(":: id=i1 kp=a d=1 status=retired")).toContain("Item `status` may only be `paused`.")
    expect(msgs(":: id=i1 kp=a d=1 role=check")).toContain(
      'Unknown meta key "role" here (allowed: id, kp, d, status, section).'
    )
    expect(msgs(":: id=L1 kp=a d=1").some((m) => m.startsWith('Duplicate id "L1"'))).toBe(true)
  })

  it("links an item to its lesson section with `section=`", () => {
    const header = HEADER.replace(
      "    title: KP A\n",
      "    title: KP A\n  - key: b\n    title: KP B\n"
    )
    const lesson = `
---

:: role=example kp=a id=ex-a
Example for a.

---

:: role=example kp=b id=ex-b
Example for b.
`
    const ok = parse(lesson + item(":: id=i1 kp=a d=1 section=ex-a"), header)
    expect(ok.errors).toEqual([])
    expect(ok.topic!.items[0].section).toBe("ex-a")
    expect(ok.topic!.lessons[0].blocks.map((b) => b.exampleId)).toEqual([undefined, "ex-a", "ex-b"])

    const msgs = (meta: string) => parse(lesson + item(meta), header).errors.map((e) => e.message)
    expect(msgs(":: id=i1 kp=a d=1 section=nope")).toContain(
      "`section=nope` isn't a worked example's id in the full lesson."
    )
    expect(msgs(":: id=i1 kp=a d=1 section=ex-b")).toContain(
      '`section=ex-b` is a section of KP "b", not "a".'
    )
    expect(msgs(":: id=ex-a kp=a d=1").some((m) => m.startsWith('Duplicate id "ex-a"'))).toBe(true)
  })

  it("rejects content and reveal blocks in practice", () => {
    expect(parse(item(":: id=i1 kp=a d=1", "Just text.")).errors[0].message).toMatch(/must be an input or MCQ/)
    expect(parse(item(":: id=i1 kp=a d=1", "? Show it.\n\n**Step:** One.")).errors[0].message).toMatch(
      /Reveal blocks can't be graded/
    )
  })

  it("rejects a second practice section", () => {
    const src = parse(item(":: id=i1 kp=a d=1") + "\n---\n\n# Practice\n")
    expect(src.errors.map((e) => e.message)).toContain("A topic may have only one `# Practice` section.")
  })

  it("parses solution steps and validates them", () => {
    const withSolution = (sol: string) =>
      parse(item(":: id=i1 kp=a d=3", `? 1+1?\n\n**Answer:** 2\n**Explain:** Two.\n${sol}`))
    const ok = withSolution("**Solution:**\n**Step:** Add.\nStill adding.\n**Step:** Done.")
    expect(ok.errors).toEqual([])
    expect(ok.topic!.items[0].solutionSteps).toEqual(["Add.\nStill adding.", "Done."])
    expect(ok.topic!.items[0].explanation).toBe("Two.")

    expect(withSolution("**Solution:** inline").errors[0].message).toMatch(/on `\*\*Step:\*\*` lines/)
    expect(withSolution("**Solution:**\nloose text").errors[0].message).toMatch(/Expected `\*\*Step:\*\*`/)
    expect(withSolution("**Solution:**").errors[0].message).toMatch(/one or more non-empty/)
    const early = parse(
      item(":: id=i1 kp=a d=3", "? 1+1?\n\n**Answer:** 2\n**Solution:**\n**Step:** A.\n**Explain:** Two.")
    )
    expect(early.errors.map((e) => e.message)).toContain("`**Solution:**` must be the last section of an item.")
  })

  it("takes a Solution in place of Explain", () => {
    const input = parse(item(":: id=i1 kp=a d=1", "? 1+1?\n\n**Answer:** 2\n\n**Solution:**\n**Step:** Add them."))
    expect(input.errors).toEqual([])
    expect(input.topic!.items[0]).toMatchObject({ explanation: "", solutionSteps: ["Add them."] })

    const mcq = parse(
      item(":: id=m1 kp=a d=1", "? Pick.\n\n1. A\n2. B\n3. C\n4. D\n5. E\n\n**Correct:** 2\n\n**Solution:**\n**Step:** B.")
    )
    expect(mcq.errors).toEqual([])
    expect(mcq.topic!.items[0]).toMatchObject({ format: "mcq", correctIndex: 1, explanation: "" })

    const neither = parse(item(":: id=i1 kp=a d=1", "? 1+1?\n\n**Answer:** 2"))
    expect(neither.errors.map((e) => e.message)).toContain(
      "A practice item needs a `**Solution:**` with `**Step:**` lines."
    )
  })

  it("renders a lesson check's Solution as its explanation", () => {
    const src = parseTopic(
      HEADER + LESSON + "\n---\n\n:: role=check kp=a id=c1\n? 2+2?\n\n**Answer:** 4\n\n**Solution:**\n**Step:** Add.\n**Step:** Four."
    )
    expect(src.errors).toEqual([])
    const check = src.topic!.lessons[0].blocks[1]
    expect(check.solutionSteps).toEqual(["Add.", "Four."])
    expect(check.block).toMatchObject({ type: "input", explanation: "**1.** Add.\n\n**2.** Four." })
  })

  it("strips mistake tags from MCQ options and validates them", () => {
    const mcq = (opts: string[], correct = 2) =>
      `? Pick.\n\n${opts.map((o, i) => `${i + 1}. ${o}`).join("\n")}\n\n**Correct:** ${correct}\n**Explain:** B.`
    const ok = parse(item(":: id=m1 kp=a d=2", mcq(["A {mistake=oops}", "B", "C", "D", "E"])))
    expect(ok.errors).toEqual([])
    expect(ok.topic!.items[0]).toMatchObject({
      format: "mcq",
      correctIndex: 1,
      options: [{ markdown: "A", mistake: "oops" }, { markdown: "B" }, { markdown: "C" }, { markdown: "D" }, { markdown: "E" }],
    })

    const unknown = parse(item(":: id=m1 kp=a d=2", mcq(["A {mistake=nope}", "B", "C", "D", "E"])))
    expect(unknown.errors[0].message).toBe('Unknown mistake tag "nope" (add it to the front-matter `mistakes`).')
    const onCorrect = parse(item(":: id=m1 kp=a d=2", mcq(["A", "B {mistake=oops}", "C", "D", "E"])))
    expect(onCorrect.errors[0].message).toBe("The correct option can't carry a `{mistake=…}` tag.")
    const onInput = parse(item(":: id=m1 kp=a d=2", "? 1+1? {mistake=oops}\n\n**Answer:** 2\n**Explain:** Two."))
    expect(onInput.errors[0].message).toMatch(/only allowed at the end of an MCQ option line/)
  })
})

describe("parseTopic: warnings", () => {
  it("warns about thin KPs and missing difficulty bands", () => {
    const r = parse(
      "\n---\n\n# Practice\n\n:: id=i1 kp=a d=3\n? 1+1?\n\n**Answer:** 2\n**Explain:** Two.\n\n---\n\n:: id=i2 kp=a d=1 status=paused\n? 1+1?\n\n**Answer:** 2\n**Explain:** Two.\n"
    )
    expect(r.errors).toEqual([])
    expect(r.warnings.map((w) => w.message)).toEqual([
      'KP "a" has 1 active items (aim for at least 15).',
      'KP "a" has no active item at d ≤ 2.',
      'KP "a" has no active item at d ≥ 4.',
    ])
    expect(r.warnings[0].line).toBe(6)
  })
})
