import { describe, expect, it } from "vitest"

import {
  buildMcqSlideChunk,
  insertSlideChunkAtOffset,
  insertSlideChunkAtOffsetWithMeta,
  validateMcqForm,
} from "@/features/decks/build-mcq-markdown"
import { parseQuestionSlideBody } from "@/features/decks/parse-slide-question"

describe("buildMcqSlideChunk", () => {
  it("builds a Question slide with exactly one {correct} marker", () => {
    const chunk = buildMcqSlideChunk({
      prompt: "What is $x^2$ when $x=3$?",
      options: ["$9$", "$6$", "$3$", "$12$"],
      correctIndex: 0,
    })

    expect(chunk).toBe(
      `# Question\n\n? What is $x^2$ when $x=3$?\n\n1. $9$ {correct}\n2. $6$\n3. $3$\n4. $12$\n`,
    )
  })

  it("round-trips through the question parser", () => {
    const chunk = buildMcqSlideChunk({
      prompt: "Which integral is correct?",
      options: ["$$\\int_0^1 x\\,dx = \\frac12$$", "zero", "one"],
      correctIndex: 0,
    })
    const body = chunk.replace(/^# Question\n\n/, "")
    const parsed = parseQuestionSlideBody({ slideTitle: "Question", body })
    expect(parsed.kind).toBe("question")
  })

  it("strips a literal {correct} the user typed so only the radio wins", () => {
    const chunk = buildMcqSlideChunk({
      prompt: "Pick one",
      options: ["one {correct}", "two"],
      correctIndex: 1,
    })
    expect(chunk.match(/\{correct\}/g)).toHaveLength(1)
    expect(chunk).toContain("2. two {correct}")
  })

  it("appends an **Explain:** answer explanation when provided", () => {
    const chunk = buildMcqSlideChunk({
      prompt: "What is $x^2$ when $x=3$?",
      options: ["$9$", "$6$"],
      correctIndex: 0,
      explanation: " Substitute $x=3$: $3^2=9$. ",
    })

    expect(chunk).toBe(
      `# Question\n\n? What is $x^2$ when $x=3$?\n\n1. $9$ {correct}\n2. $6$\n\n**Explain:** Substitute $x=3$: $3^2=9$.\n`,
    )
  })

  it("omits the explanation line when the field is blank", () => {
    const chunk = buildMcqSlideChunk({
      prompt: "Pick one",
      options: ["a", "b"],
      correctIndex: 0,
      explanation: "   ",
    })
    expect(chunk).not.toContain("**Explain:**")
  })

  it("round-trips the explanation through the question parser", () => {
    const chunk = buildMcqSlideChunk({
      prompt: "Pick one",
      options: ["one", "two"],
      correctIndex: 1,
      explanation: "Because two.",
    })
    const body = chunk.replace(/^# Question\n\n/, "")
    const parsed = parseQuestionSlideBody({ slideTitle: "Question", body })
    expect(parsed.kind).toBe("question")
    if (parsed.kind !== "question") return
    expect(parsed.block.explanation).toBe("Because two.")
    expect(parsed.block.correctOptionIndex).toBe(1)
  })
})

describe("validateMcqForm", () => {
  it("requires a non-empty prompt", () => {
    const result = validateMcqForm({
      prompt: "   ",
      options: ["a", "b"],
      correctIndex: 0,
    })
    expect(result.isValid).toBe(false)
    expect(result.promptError).toBeDefined()
  })

  it("requires 2-6 non-empty options", () => {
    expect(
      validateMcqForm({ prompt: "Q?", options: ["only"], correctIndex: 0 })
        .isValid,
    ).toBe(false)
    expect(
      validateMcqForm({ prompt: "Q?", options: ["a", "  "], correctIndex: 0 })
        .optionErrors[1],
    ).toBeDefined()
  })

  it("is valid for a minimal two-option question", () => {
    const result = validateMcqForm({
      prompt: "2 + 2?",
      options: ["Four", "Five"],
      correctIndex: 0,
    })
    expect(result.isValid).toBe(true)
    expect(result.explanationError).toBeUndefined()
  })

  it("rejects an explanation containing a slide break", () => {
    const result = validateMcqForm({
      prompt: "2 + 2?",
      options: ["Four", "Five"],
      correctIndex: 0,
      explanation: "first\n---\nsecond",
    })
    expect(result.isValid).toBe(false)
    expect(result.explanationError).toBeDefined()
  })
})

describe("insertSlideChunkAtOffset", () => {
  const chunk = buildMcqSlideChunk({
    prompt: "New?",
    options: ["a", "b"],
    correctIndex: 0,
  })

  it("returns just the chunk for an empty doc", () => {
    expect(insertSlideChunkAtOffset("", 0, chunk)).toBe(chunk)
    expect(insertSlideChunkAtOffset("   \n  ", 2, chunk)).toBe(chunk)
  })

  it("inserts after the slide containing the cursor", () => {
    const doc = `# Intro\n\nhello\n---\n\n# Outro\n\nbye\n`
    const inserted = insertSlideChunkAtOffset(doc, 3, chunk)
    const parts = inserted.split("\n---\n")
    expect(parts).toHaveLength(3)
    expect(parts[1]).toContain("? New?")
    expect(parts[0]).toContain("# Intro")
    expect(parts[2]).toContain("# Outro")
  })

  it("appends when the cursor is in the last slide", () => {
    const doc = `# Intro\n\nhello\n---\n\n# Outro\n\nbye\n`
    const inserted = insertSlideChunkAtOffset(doc, doc.length - 1, chunk)
    const parts = inserted.split("\n---\n")
    expect(parts).toHaveLength(3)
    expect(parts[2]).toContain("? New?")
  })
})

describe("insertSlideChunkAtOffsetWithMeta", () => {
  const chunk = buildMcqSlideChunk({
    prompt: "New?",
    options: ["a", "b"],
    correctIndex: 0,
  })

  it("points at the new copy when identical chunks already exist", () => {
    const doc = `${chunk}\n---\n\n# Outro\n\nbye\n`
    const { text, insertStart, insertEnd } =
      insertSlideChunkAtOffsetWithMeta(doc, 3, chunk)
    const cleanChunk = chunk.trim()
    expect(text.slice(insertStart, insertEnd)).toBe(cleanChunk)
    // The old indexOf approach would land on the first copy.
    expect(insertStart).toBeGreaterThan(0)
    expect(insertStart).toBe(text.indexOf(cleanChunk, 1))
    expect(insertEnd).toBe(insertStart + cleanChunk.length)
  })

  it("points at the end of the inserted chunk for middle and append inserts", () => {
    const doc = `# Intro\n\nhello\n---\n\n# Outro\n\nbye\n`
    const cleanChunk = chunk.trim()
    const middle = insertSlideChunkAtOffsetWithMeta(doc, 3, chunk)
    expect(middle.text.slice(middle.insertStart, middle.insertEnd)).toBe(
      cleanChunk,
    )
    expect(middle.text.split("\n---\n")[1]).toContain("? New?")

    const appended = insertSlideChunkAtOffsetWithMeta(
      doc,
      doc.length - 1,
      chunk,
    )
    expect(appended.text.slice(appended.insertStart, appended.insertEnd)).toBe(
      cleanChunk,
    )
    expect(appended.text.split("\n---\n")[2]).toContain("? New?")
  })

  it("returns zero offsets for an empty doc", () => {
    const { text, insertStart, insertEnd } =
      insertSlideChunkAtOffsetWithMeta("", 0, chunk)
    expect(text).toBe(chunk)
    expect(insertStart).toBe(0)
    expect(insertEnd).toBe(chunk.trim().length)
  })
})
