#!/usr/bin/env node
// Compute answer keys with Compute Engine (the same CAS the student grader uses).
// Never write a number into a topic that this script didn't produce.
//
//   node .claude/skills/playdeck-dojo/scripts/check-answers.mjs <keys.json>
//
// keys.json is an array of
//   { "id": "binom-012", "expr": "\\binom{10}{3}0.3^3 0.7^7", "round": 4,
//     "key": "0.2668",                       // optional: the key you wrote
//     "options": ["0.2668", "0.0090", ...],  // optional: MCQ option values (LaTeX)
//     "correct": 1 }                         // optional: 1-based correct option
//
// Prints each value. Fails (exit 1) when an expression doesn't parse, the
// written key disagrees with the computed value at the stated rounding, the
// MCQ's correct option isn't the computed value, or two options are equal.
import fs from "node:fs"

import { ComputeEngine } from "@cortex-js/compute-engine"

const file = process.argv[2]
if (!file || !fs.existsSync(file)) {
  console.error("usage: check-answers.mjs <keys.json>")
  process.exit(2)
}

const ce = new ComputeEngine()
const entries = JSON.parse(fs.readFileSync(file, "utf8"))
let failures = 0

function value(latex) {
  const expr = ce.parse(String(latex))
  if (!expr.isValid) return { error: "does not parse" }
  const n = expr.N()
  const re = typeof n.re === "number" ? n.re : Number(n.valueOf())
  const im = typeof n.im === "number" ? n.im : 0
  if (!Number.isFinite(re)) return { error: "not a finite number" }
  if (Math.abs(im) > 1e-12) return { error: "complex result" }
  return { re }
}

const rounded = (x, places) => (places == null ? x : Math.round(x * 10 ** places) / 10 ** places)
const close = (a, b) => Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(a), Math.abs(b))

for (const entry of entries) {
  const problems = []
  const computed = value(entry.expr)
  let shown = "?"
  if (computed.error) {
    problems.push(`expr ${computed.error}`)
  } else {
    const r = rounded(computed.re, entry.round)
    shown = String(r)
    if (entry.key != null) {
      const key = value(entry.key)
      if (key.error) problems.push(`key ${key.error}`)
      else if (!close(rounded(key.re, entry.round), r)) problems.push(`key ${entry.key} ≠ computed ${r}`)
    }
    if (Array.isArray(entry.options)) {
      const vals = entry.options.map((o) => value(o))
      vals.forEach((v, i) => v.error && problems.push(`option ${i + 1} ${v.error}`))
      const nums = vals.map((v) => (v.error ? NaN : rounded(v.re, entry.round)))
      for (let i = 0; i < nums.length; i++) {
        for (let j = i + 1; j < nums.length; j++) {
          if (close(nums[i], nums[j])) problems.push(`options ${i + 1} and ${j + 1} are equal`)
        }
      }
      const matching = nums.map((n, i) => (close(n, r) ? i + 1 : null)).filter(Boolean)
      if (entry.correct != null && !matching.includes(entry.correct)) {
        problems.push(`correct option ${entry.correct} is not the computed value (matches: ${matching.join(", ") || "none"})`)
      }
    }
  }
  if (problems.length) failures++
  console.log(`${problems.length ? "FAIL" : "ok  "}  ${String(entry.id).padEnd(22)} = ${shown}${problems.length ? `   ${problems.join("; ")}` : ""}`)
}

console.log(failures ? `FAILED (${failures} of ${entries.length})` : `OK (${entries.length})`)
process.exit(failures ? 1 : 0)
