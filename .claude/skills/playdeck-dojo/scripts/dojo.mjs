#!/usr/bin/env node
// The playdeck-dojo skill's CLI. Prod is the default; add --dev for dev.
//
//   node .claude/skills/playdeck-dojo/scripts/dojo.mjs courses
//   node .claude/skills/playdeck-dojo/scripts/dojo.mjs outline <course-slug> [--out file.json]
//   node .claude/skills/playdeck-dojo/scripts/dojo.mjs check <topic-dir | topic.md>… --course <slug>
//        validate + (with MA briefs in .sources/manifest.json) originality + fidelity;
//        several topics (a split) compile together
//   node .claude/skills/playdeck-dojo/scripts/dojo.mjs upload <topic-dir | topic.md>… --course <slug>
//        [--group <name>] [--notes "what it was written from"] [--draft <draftId>]
//        several topics need --group: Studio accepts them together, in one publish
//   node .claude/skills/playdeck-dojo/scripts/dojo.mjs split <topic.md> [--drop-explain]
//        turns one topic file into <topic>/lesson.md + <topic>/practice/<kp>.md
//   node .claude/skills/playdeck-dojo/scripts/dojo.mjs figure <fig.py | fig.svg> [--alt "…"]
//        renders a figure script (if .py), uploads the SVG, prints `![alt](url)`
//   node .claude/skills/playdeck-dojo/scripts/dojo.mjs focus <course-slug> [--set groups.json] [--enable | --disable]
//        shows or replaces the course's "Change focus" groups (chapters, lectures)
//
// A topic directory is joined into one Markdown file for checking and upload
// (topic-files.mjs); check reports errors as practice/<kp>.md:<line>.
//
// Exit 0 = ok, 1 = failed.
import { spawnSync } from "node:child_process"
import fs from "node:fs"
import os from "node:os"
import path from "node:path"

import { repo, runConvex, targetFrom } from "./convex.mjs"
import { briefPath, manifestIds, readTopic, relabelLines, splitTopic } from "./topic-files.mjs"

const argv = process.argv.slice(2)
const [command, positional] = argv
const target = targetFrom(argv)

function flag(name) {
  const i = argv.indexOf(`--${name}`)
  return i >= 0 ? argv[i + 1] : undefined
}

/** Every topic path after the command (a split checks and uploads several together). */
const VALUE_FLAGS = new Set(["--course", "--notes", "--draft", "--group", "--out", "--alt", "--source", "--set"])
const positionals = argv.slice(1).filter((a, i, all) => !a.startsWith("--") && !VALUE_FLAGS.has(all[i - 1]))

function studioUrl(path) {
  const base = target === "prod" ? process.env.PLAYDECK_PROD_URL ?? "https://play.joshing.us" : "http://localhost:3000"
  return `${base}${path}`
}

try {
  if (command === "courses") {
    const courses = runConvex("dojo/studio/drafts:listCoursesForSkill", {}, target)
    for (const c of courses) {
      console.log(
        `${c.slug.padEnd(24)} v${c.publishedVersion}  ${c.title}${c.forkOf ? `  (fork of ${c.forkOf})` : ""}`
      )
    }
    if (courses.length === 0) console.log("No courses. Create one in Studio first.")
  } else if (command === "outline") {
    if (!positional) throw new Error("usage: dojo.mjs outline <course-slug>")
    const outline = runConvex("dojo/studio/drafts:courseOutline", { slug: positional }, target)
    const out = flag("out")
    if (out) {
      fs.writeFileSync(out, JSON.stringify(outline, null, 2))
      console.error(`Saved the outline to ${out}`)
    }
    // A readable summary: the KP graph by topic.
    const p = outline.published
    console.log(`${outline.course.title} (${outline.course.slug}), published v${outline.course.publishedVersion}`)
    for (const topic of [...p.topics].sort((a, b) => a.order - b.order)) {
      console.log(`\n${topic.key}  "${topic.title}"  order ${topic.order}`)
      for (const kp of p.kps.filter((k) => k.topicKey === topic.key)) {
        const pre = kp.prerequisites.length ? `  ← ${kp.prerequisites.join(", ")}` : ""
        console.log(`  ${kp.key}  "${kp.title}"${pre}`)
      }
    }
    const unpublished = outline.sources
      .map((s) => s.topicKey)
      .filter((k) => !p.topics.some((t) => t.key === k))
    if (unpublished.length) console.log(`\nUnpublished topic sources: ${unpublished.join(", ")}`)
    if (outline.parent) {
      console.log(`\nFork of ${outline.parent.title} (${outline.parent.slug}); parent KPs:`)
      for (const kp of outline.parent.published.kps) console.log(`  ${kp.topicKey}/${kp.key}  "${kp.title}"`)
    }
    if (outline.pendingDrafts.length) {
      console.log(`\nDrafts in review: ${outline.pendingDrafts.map((d) => `${d.topicKey} (${d.id})`).join(", ")}`)
    }
  } else if (command === "upload") {
    const group = flag("group")
    if (positionals.length === 0 || !positionals.every((p) => fs.existsSync(p))) {
      throw new Error(
        "usage: dojo.mjs upload <topic-dir | topic.md>… --course <slug> [--group <name>] [--notes …] [--draft id]"
      )
    }
    if (positionals.length > 1 && !group) throw new Error("Several topics go up as one --group <name> (a split).")
    const course = flag("course")
    if (!course) throw new Error("--course <slug> is required")
    const notes = flag("notes")
    const draftId = flag("draft")
    if (draftId && positionals.length > 1) throw new Error("--draft updates one draft; upload one topic.")
    for (const topicPath of positionals) {
      const { markdown } = readTopic(topicPath)
      const result = runConvex(
        "dojo/studio/drafts:uploadDraft",
        {
          courseSlug: course,
          markdown,
          ...(notes ? { sourceNotes: notes } : {}),
          ...(draftId ? { draftId } : {}),
          ...(group ? { group } : {}),
        },
        target
      )
      console.log(
        `${draftId ? "Updated" : "Uploaded"} draft ${result.draftId}: ${result.title} (${result.topicKey}) · ` +
          `${result.kpCount} KPs, ${result.lessonCount} lessons, ${result.itemCount} items`
      )
      console.log(`Review it at ${studioUrl(`/studio/dojo/drafts/${result.draftId}`)}`)
    }
    if (group) console.log(`Group "${group}": accepting any one of these drafts accepts them all, in one publish.`)
  } else if (command === "figure") {
    // A .py figure script is rendered first and kept as the figure's source.
    if (!positional || !fs.existsSync(positional) || !/\.(py|svg)$/.test(positional)) {
      throw new Error('usage: dojo.mjs figure <fig.py | fig.svg> [--source fig.py] [--alt "…"]')
    }
    let svgPath = positional
    let sourcePath = flag("source")
    if (positional.endsWith(".py")) {
      const render = path.join(repo, ".claude/skills/playdeck-dojo/figures/render.py")
      const res = spawnSync("python3", [render, positional], { encoding: "utf8" })
      if (res.status !== 0) throw new Error((res.stderr || res.stdout || "render failed").trim())
      svgPath = positional.replace(/\.py$/, ".svg")
      sourcePath = positional
    }
    const svg = fs.readFileSync(svgPath, "utf8")
    const source = sourcePath ? fs.readFileSync(sourcePath, "utf8") : undefined
    const result = runConvex(
      "dojo/studio/figures:uploadFigure",
      { svg, ...(source ? { source } : {}) },
      target
    )
    console.error(`${result.reused ? "Already uploaded" : "Uploaded"}: ${result.url}`)
    console.log(`![${flag("alt") ?? ""}](${result.url})`)
  } else if (command === "check") {
    // Every check in one call: validate, then originality and fidelity when the topic has MA briefs.
    // Several topics (a split) are checked together: each compiles with the others swapped in.
    const course = flag("course")
    if (positionals.length === 0 || !course) {
      throw new Error("usage: dojo.mjs check <topic-dir | topic.md>… --course <slug> [--dev]")
    }
    const scripts = path.join(repo, ".claude/skills/playdeck-dojo/scripts")
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "dojo-"))
    const topics = positionals.map((p) => {
      const topic = readTopic(p)
      const joined = path.join(tmp, `${topic.topicKey}.md`)
      fs.writeFileSync(joined, topic.markdown)
      return { topic, joined }
    })
    let failed = false
    for (const { topic, joined } of topics) {
      if (topics.length > 1) console.log(`\n== ${topic.topicKey}`)
      const sources = path.join(topic.courseDir, ".sources")
      const ids = manifestIds(sources, topic.topicKey)
      const others = topics.filter((t) => t.joined !== joined).flatMap((t) => ["--with", t.joined])
      const runs = [
        ["validate", ["validate.mjs", joined, "--course", course, ...others, ...(target === "dev" ? ["--dev"] : [])]],
      ]
      if (ids.length) {
        runs.push(["originality", ["originality.mjs", joined, ...ids.map((id) => briefPath(sources, id))]])
        runs.push(["fidelity", ["fidelity.mjs", joined, "--links", path.join(sources, `${topic.topicKey}.links.json`)]])
      }
      // dojo/<course>/dojo.json may lower the pool floor: { "pool": { "items": 10, "easy": 2, "hard": 2 } }.
      const settingsFile = path.join(topic.courseDir, "dojo.json")
      const pool = fs.existsSync(settingsFile) ? (JSON.parse(fs.readFileSync(settingsFile, "utf8")).pool ?? {}) : {}
      const env = {
        ...process.env,
        ...(pool.items ? { DOJO_VALIDATE_MIN_ITEMS: String(pool.items) } : {}),
        ...(pool.easy ? { DOJO_VALIDATE_MIN_EASY: String(pool.easy) } : {}),
        ...(pool.hard ? { DOJO_VALIDATE_MIN_HARD: String(pool.hard) } : {}),
      }
      for (const [name, [script, ...args]] of runs) {
        const res = spawnSync("node", [path.join(scripts, script), ...args], { encoding: "utf8", env })
        if (res.status === 0) {
          // Commit order and warnings still matter when the check passes.
          const extra = res.stdout.split("\n").filter((l) => /^\s+(note|warn)\s/.test(l))
          console.log([`${name}: OK`, ...extra].join("\n"))
        } else {
          failed = true
          console.log(`${name}: FAILED\n${relabelLines((res.stdout + res.stderr).trim(), topic.where)}\n`)
        }
      }
      if (!ids.length) console.log(`(no MA briefs for ${topic.topicKey} in ${sources}/manifest.json; skipped originality and fidelity)`)
    }
    if (failed) process.exit(1)
  } else if (command === "focus") {
    // "Change focus" groups: show them, or replace them from a JSON file of
    // [{ "title": "Chapter 4: …", "topics": ["topic-key", …] }, …] in display order.
    if (!positional) throw new Error("usage: dojo.mjs focus <course-slug> [--set groups.json] [--enable | --disable]")
    const file = flag("set")
    const enabled = argv.includes("--enable") ? true : argv.includes("--disable") ? false : undefined
    const result =
      file || enabled !== undefined
        ? runConvex(
            "dojo/studio/focusGroups:setFromSkill",
            {
              slug: positional,
              ...(enabled !== undefined ? { enabled } : {}),
              groups: file
                ? JSON.parse(fs.readFileSync(file, "utf8"))
                : runConvex("dojo/studio/focusGroups:listForSkill", { slug: positional }, target).groups.map(
                    (g) => ({ key: g.key, title: g.title, topics: g.topicKeys })
                  ),
            },
            target
          )
        : runConvex("dojo/studio/focusGroups:listForSkill", { slug: positional }, target)
    console.log(`Focus groups ${result.enabled ? "on" : "off"}${result.inherited ? " (the parent's)" : ""}`)
    for (const g of result.groups) console.log(`  ${g.key.padEnd(28)} ${g.title}: ${g.topicKeys.join(", ")}`)
    if (result.groups.length === 0) console.log("  (none)")
  } else if (command === "split") {
    if (!positional || !positional.endsWith(".md") || !fs.existsSync(positional)) {
      throw new Error("usage: dojo.mjs split <topic.md> [--drop-explain]")
    }
    // Every block's meta line must survive the split; only then is the single file removed.
    const metas = (md) => (md.match(/^::\s.*$/gm) ?? []).sort().join("\n")
    const before = readTopic(positional).markdown
    const { dir, kps } = splitTopic(positional, { dropExplain: argv.includes("--drop-explain") })
    if (metas(readTopic(dir).markdown) !== metas(before)) {
      console.error(`Warning: ${dir} lost or changed blocks; compare it with ${positional} (kept).`)
    } else {
      fs.rmSync(positional)
    }
    console.log(`${dir}/lesson.md`)
    for (const [kp, n] of kps) console.log(`${dir}/practice/${kp}.md  (${n} items)`)
  } else {
    console.error(
      "usage: dojo.mjs courses | outline <slug> | check <topic> --course <slug> | upload <topic> --course <slug> | split <topic.md> [--drop-explain] | figure <fig.py|fig.svg> | focus <slug> [--set groups.json] [--enable|--disable]  [--dev]"
    )
    process.exit(1)
  }
} catch (err) {
  console.error(String(err instanceof Error ? err.message : err))
  process.exit(1)
}
