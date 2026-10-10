#!/usr/bin/env node
// The playdeck-dojo skill's CLI. Prod is the default; add --dev for dev.
//
//   node .claude/skills/playdeck-dojo/scripts/dojo.mjs courses
//   node .claude/skills/playdeck-dojo/scripts/dojo.mjs outline <course-slug> [--out file.json]
//   node .claude/skills/playdeck-dojo/scripts/dojo.mjs check <topic.md> --course <slug>
//        validate + (with MA briefs in .sources/manifest.json) originality + fidelity
//   node .claude/skills/playdeck-dojo/scripts/dojo.mjs upload <topic.md> --course <slug>
//        [--notes "what it was written from"] [--draft <draftId>]
//   node .claude/skills/playdeck-dojo/scripts/dojo.mjs figure <fig.py | fig.svg> [--alt "…"]
//        renders a figure script (if .py), uploads the SVG, prints `![alt](url)`
//
// Exit 0 = ok, 1 = failed.
import { spawnSync } from "node:child_process"
import fs from "node:fs"
import path from "node:path"

import { repo, runConvex, targetFrom } from "./convex.mjs"

const argv = process.argv.slice(2)
const [command, positional] = argv
const target = targetFrom(argv)

function flag(name) {
  const i = argv.indexOf(`--${name}`)
  return i >= 0 ? argv[i + 1] : undefined
}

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
    if (!positional || !fs.existsSync(positional)) {
      throw new Error("usage: dojo.mjs upload <topic.md> --course <slug> [--notes …] [--draft id]")
    }
    const course = flag("course")
    if (!course) throw new Error("--course <slug> is required")
    const markdown = fs.readFileSync(positional, "utf8")
    const notes = flag("notes")
    const draftId = flag("draft")
    const result = runConvex(
      "dojo/studio/drafts:uploadDraft",
      {
        courseSlug: course,
        markdown,
        ...(notes ? { sourceNotes: notes } : {}),
        ...(draftId ? { draftId } : {}),
      },
      target
    )
    console.log(
      `${draftId ? "Updated" : "Uploaded"} draft ${result.draftId}: ${result.title} (${result.topicKey}) · ` +
        `${result.kpCount} KPs, ${result.lessonCount} lessons, ${result.itemCount} items`
    )
    console.log(`Review it at ${studioUrl(`/studio/dojo/drafts/${result.draftId}`)}`)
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
    const course = flag("course")
    if (!positional || !course) throw new Error("usage: dojo.mjs check <topic.md> --course <slug> [--dev]")
    const scripts = path.join(repo, ".claude/skills/playdeck-dojo/scripts")
    const sources = path.join(path.dirname(positional), ".sources")
    const manifestPath = path.join(sources, "manifest.json")
    const topicKey = path.basename(positional, ".md")
    const ids = fs.existsSync(manifestPath)
      ? JSON.parse(fs.readFileSync(manifestPath, "utf8")).topics?.[topicKey] ?? []
      : []
    const runs = [["validate", ["validate.mjs", positional, "--course", course, ...(target === "dev" ? ["--dev"] : [])]]]
    if (ids.length) {
      runs.push(["originality", ["originality.mjs", positional, ...ids.map((id) => path.join(sources, `topic-${id}.md`))]])
      runs.push(["fidelity", ["fidelity.mjs", positional]])
    }
    let failed = false
    for (const [name, [script, ...args]] of runs) {
      const res = spawnSync("node", [path.join(scripts, script), ...args], { encoding: "utf8" })
      if (res.status === 0) {
        console.log(`${name}: OK`)
      } else {
        failed = true
        console.log(`${name}: FAILED\n${(res.stdout + res.stderr).trim()}\n`)
      }
    }
    if (!ids.length) console.log(`(no MA briefs for ${topicKey} in ${manifestPath}; skipped originality and fidelity)`)
    if (failed) process.exit(1)
  } else {
    console.error(
      "usage: dojo.mjs courses | outline <slug> | check <topic.md> --course <slug> | upload <topic.md> --course <slug> | figure <fig.py|fig.svg>  [--dev]"
    )
    process.exit(1)
  }
} catch (err) {
  console.error(String(err instanceof Error ? err.message : err))
  process.exit(1)
}
