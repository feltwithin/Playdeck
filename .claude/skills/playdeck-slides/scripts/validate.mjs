#!/usr/bin/env node
// Validate a PlayDeck markdown file against the app's real parsers.
//   node .claude/skills/playdeck-slides/scripts/validate.mjs <file.md> [--deck|--lesson]
// Exit 0 = clean, 1 = errors found, 2 = usage/runner failure.
import { spawnSync } from "node:child_process"
import fs from "node:fs"
import os from "node:os"
import path from "node:path"
import { fileURLToPath } from "node:url"

const here = path.dirname(fileURLToPath(import.meta.url))
const repo = path.resolve(here, "../../../..")
const args = process.argv.slice(2)
const target = args.find((a) => !a.startsWith("--"))
const mode = args.includes("--deck") ? "deck" : args.includes("--lesson") ? "lesson" : ""

if (!target || !fs.existsSync(target)) {
  console.error("usage: validate.mjs <file.md> [--deck|--lesson]")
  process.exit(2)
}

const out = path.join(fs.mkdtempSync(path.join(os.tmpdir(), "pdv-")), "report.json")
const run = spawnSync(
  path.join(repo, "node_modules/.bin/vitest"),
  ["run", "--config", path.join(here, "vitest.validate.config.ts")],
  {
    cwd: repo,
    encoding: "utf8",
    env: {
      ...process.env,
      PLAYDECK_VALIDATE_FILE: path.resolve(target),
      PLAYDECK_VALIDATE_MODE: mode,
      PLAYDECK_VALIDATE_OUT: out,
    },
  }
)

if (!fs.existsSync(out)) {
  console.error("Validator did not produce a report:\n" + run.stdout + run.stderr)
  process.exit(2)
}

const r = JSON.parse(fs.readFileSync(out, "utf8"))
const counts = Object.entries(r.counts).map(([k, v]) => `${v} ${k}`).join(", ")
console.log(`${path.basename(target)} — ${r.mode} format: ${counts || "nothing parsed"}`)
for (const w of r.warnings) console.log(`  warn  ${w}`)
for (const e of r.errors) console.log(`  ERROR ${e}`)
console.log(r.errors.length ? `FAILED (${r.errors.length} error(s))` : "OK")
process.exit(r.errors.length ? 1 : 0)
