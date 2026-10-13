#!/usr/bin/env node
// Validate a Dojo topic file with the app's real parser and course compiler.
//   node .claude/skills/playdeck-dojo/scripts/validate.mjs <topic.md> [--course <slug>] [--with <other.md>]… [--dev]
// With --course, the topic is compiled together with that course's sources
// (fetched from prod, or dev with --dev), so cross-topic prerequisites,
// cycles and id clashes are checked as a publish would.
// Exit 0 = clean, 1 = errors, 2 = usage/runner failure.
import { spawnSync } from "node:child_process"
import fs from "node:fs"
import os from "node:os"
import path from "node:path"
import { fileURLToPath } from "node:url"

import { repo, runConvex, targetFrom } from "./convex.mjs"

const here = path.dirname(fileURLToPath(import.meta.url))
const argv = process.argv.slice(2)
const target = argv[0]
const courseAt = argv.indexOf("--course")
const course = courseAt >= 0 ? argv[courseAt + 1] : undefined
// --with <topic.md>: another topic of the same split, compiled in place of its committed source.
const withFiles = argv.flatMap((a, i) => (argv[i - 1] === "--with" ? [path.resolve(a)] : []))

if (!target || !fs.existsSync(target)) {
  console.error("usage: validate.mjs <topic.md> [--course <slug>] [--dev]")
  process.exit(2)
}

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "dojov-"))
const out = path.join(tmp, "report.json")
let outlinePath = ""
if (course) {
  try {
    const outline = runConvex("dojo/studio/drafts:courseOutline", { slug: course }, targetFrom(argv))
    outlinePath = path.join(tmp, "outline.json")
    fs.writeFileSync(outlinePath, JSON.stringify(outline))
  } catch (err) {
    console.error(String(err instanceof Error ? err.message : err))
    process.exit(2)
  }
}

const run = spawnSync(
  path.join(repo, "node_modules/.bin/vitest"),
  ["run", "--config", path.join(here, "vitest.validate.config.ts")],
  {
    cwd: repo,
    encoding: "utf8",
    env: {
      ...process.env,
      DOJO_VALIDATE_FILE: path.resolve(target),
      DOJO_VALIDATE_OUTLINE: outlinePath,
      DOJO_VALIDATE_WITH: JSON.stringify(withFiles),
      DOJO_VALIDATE_OUT: out,
    },
  }
)

if (!fs.existsSync(out)) {
  console.error("Validator did not produce a report:\n" + run.stdout + run.stderr)
  process.exit(2)
}

const r = JSON.parse(fs.readFileSync(out, "utf8"))
const counts = Object.entries(r.counts).map(([k, v]) => `${v} ${k}`).join(", ")
console.log(`${path.basename(target)} — topic ${r.topicKey ?? "?"}: ${counts || "nothing parsed"}`)
for (const kp of r.kps) {
  const pre = kp.prerequisites.length ? ` ← ${kp.prerequisites.join(", ")}` : ""
  console.log(`  ${kp.key}: ${kp.items} items (${kp.low} easy, ${kp.high} hard)${pre}`)
}
for (const n of r.notes ?? []) console.log(`  note  ${n}`)
for (const w of r.warnings) console.log(`  warn  ${w}`)
for (const e of r.errors) console.log(`  ERROR ${e}`)
console.log(r.errors.length ? `FAILED (${r.errors.length} error(s))` : "OK")
process.exit(r.errors.length ? 1 : 0)
