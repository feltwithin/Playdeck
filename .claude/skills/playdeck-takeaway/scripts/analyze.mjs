#!/usr/bin/env node
// Size/structure checks for TakeAway lesson files (pure Node, no deps).
//   node .claude/skills/playdeck-takeaway/scripts/analyze.mjs <file.md> [more.md ...]
// Pair with playdeck-slides/scripts/validate.mjs (real parser + KaTeX).
// Exit 0 = within budget, 1 = over a hard limit, 2 = usage error.
import fs from "node:fs"
import path from "node:path"

// Teaching lessons: tight budget. Practice/exam sets (mostly reveal cards) are
// text-heavy and scanned rather than studied, so cards/time are relaxed.
const MAX_CARDS = 60
const MAX_CARDS_PRACTICE = 80
const MAX_CHARS = 50_000
const MAX_MINUTES = 60
const MIN_CARDS = 25

const files = process.argv.slice(2).filter((a) => !a.startsWith("--"))
if (!files.length || files.some((f) => !fs.existsSync(f))) {
  console.error("usage: analyze.mjs <file.md> [more.md ...]")
  process.exit(2)
}

function classify(seg) {
  if (/^\s*\*\*Step:\*\*/m.test(seg)) return "reveal"
  if (/\*\*Correct:\*\*/i.test(seg) || /^Correct:\s*\S/m.test(seg)) return "mcq"
  if (/^\s*\*\*(?:Answer|Template|Tree|Choose):\*\*/m.test(seg) && /\*\*Explain:\*\*/i.test(seg)) return "input"
  return "content"
}

let failed = false
for (const file of files) {
  const text = fs.readFileSync(file, "utf8")
  const segs = text.trim().split(/\n---\s*\n/).map((s) => s.trim()).filter(Boolean)
  const cards = segs.map((s) => ({
    kind: classify(s),
    title: /^##\s+(.+)$/m.exec(s.split("\n")[0] ?? "")?.[1]?.trim() ?? "",
    seg: s,
  }))
  const count = { content: 0, mcq: 0, input: 0, reveal: 0 }
  for (const c of cards) count[c.kind]++
  const checks = count.mcq + count.input
  const minutes = Math.round(
    count.content * 0.75 + checks * 1.25 + count.reveal * 2.5
  ) // practice sets: informational only
  const errors = []
  const warns = []
  const practice = count.reveal > cards.length / 2

  if (checks + count.reveal === 0) {
    console.log(`${path.basename(file)} — no MCQ or reveal cards: this looks like a live deck or notes, not a lesson.`)
    failed = true
    continue
  }
  const maxCards = practice ? MAX_CARDS_PRACTICE : MAX_CARDS
  if (cards.length > maxCards) errors.push(`${cards.length} cards > ${maxCards}: split this ${practice ? "practice set by Part" : "lesson"}.`)
  if (text.length > MAX_CHARS) errors.push(`${text.length} chars > ${MAX_CHARS}: split this ${practice ? "practice set by Part" : "lesson"}.`)
  if (!practice && minutes > MAX_MINUTES) errors.push(`~${minutes} min > ${MAX_MINUTES}: split this lesson.`)
  if (!practice && cards.length < MIN_CARDS) warns.push(`only ${cards.length} cards (< ${MIN_CARDS}): merge with a neighbour unless it is intentionally short.`)

  const first = cards[0]
  if (!first || !/^welcome/i.test(first.title)) warns.push('first card should be "## Welcome".')
  if (!cards.some((c) => /^wrap-?up/i.test(c.title))) warns.push('no "## Wrap-Up" card.')

  // Concept-section estimate: distinct content titles that aren't examples/framing.
  const sections = new Set(
    cards
      .filter((c) => c.kind === "content" && !/worked example|example|continued|step \d|welcome|wrap-?up|battle|last questions|back to basics|extra practice|part \d|exam /i.test(c.title))
      .map((c) => c.title)
  ).size
  if (!practice && sections > 12) warns.push(`~${sections} distinct concept cards: check this isn't two lessons.`)

  // Rhythm: long runs of the same kind.
  let run = 1
  let maxRun = { kind: cards[0]?.kind, n: 1, at: 1 }
  for (let i = 1; i < cards.length; i++) {
    run = cards[i].kind === cards[i - 1].kind ? run + 1 : 1
    if (run > maxRun.n) maxRun = { kind: cards[i].kind, n: run, at: i - run + 2 }
  }
  if (maxRun.kind === "content" && maxRun.n > 3) warns.push(`${maxRun.n} content cards in a row from card ${maxRun.at}: add a check.`)
  if (maxRun.kind === "mcq" && maxRun.n > 12) warns.push(`${maxRun.n} MCQs in a row from card ${maxRun.at}.`)

  // Answer-position spread.
  const pos = [0, 0, 0, 0, 0]
  for (const c of cards.filter((c) => c.kind === "mcq")) {
    const m = /\*\*Correct:\*\*\s*([1-5A-Ea-e])/.exec(c.seg)
    if (m) pos["12345".includes(m[1]) ? Number(m[1]) - 1 : m[1].toUpperCase().charCodeAt(0) - 65]++
  }
  const total = pos.reduce((a, b) => a + b, 0)
  if (total >= 10 && Math.max(...pos) / total > 0.4) {
    warns.push(`correct answer is option ${pos.indexOf(Math.max(...pos)) + 1} in ${Math.round((Math.max(...pos) / total) * 100)}% of MCQs: vary positions.`)
  }
  if (checks && count.content / checks > 1.5) warns.push("content-heavy: add more checks.")

  console.log(
    `${path.basename(file)} — ${cards.length} cards (${count.content} content, ${count.mcq} mcq, ${count.input} input, ${count.reveal} reveal), ${Math.round(text.length / 1000)}k chars, ~${minutes} min`
  )
  if (total) console.log(`  answer positions 1–5: ${pos.join(" / ")}`)
  for (const w of warns) console.log(`  warn  ${w}`)
  for (const e of errors) console.log(`  ERROR ${e}`)
  if (errors.length) failed = true
}
console.log(failed ? "OVER BUDGET" : "OK")
process.exit(failed ? 1 : 0)
