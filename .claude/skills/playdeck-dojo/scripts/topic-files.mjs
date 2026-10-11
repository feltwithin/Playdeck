// Topic files on disk, and Math Academy briefs in .sources/.
//
// A topic is either one Markdown file (`dojo/<course>/<topic>.md`) or a directory, so that
// no single file gets large:
//
//   dojo/<course>/<topic>/lesson.md            front matter, # Lesson: full, # Lesson: recap
//   dojo/<course>/<topic>/practice/<kp>.md     that KP's practice items, separated by ---
//
// `readTopic` joins a directory into the single Markdown the app parses and uploads, and
// maps each joined line back to its file. `splitTopic` turns a single file into a directory.
import fs from "node:fs"
import path from "node:path"

const FENCE = /^---\s*$/
const PRACTICE = /^#\s+Practice\s*$/
const EXPLAIN = /^\*\*Explain:\*\*\s*(.*)$/
const SOLUTION = /^\*\*Solution:\*\*/

/** The joined Markdown of a topic file or directory, its key, and `where(line)` → "file:line". */
export function readTopic(topicPath) {
  const stat = fs.statSync(topicPath)
  if (!stat.isDirectory()) {
    const markdown = fs.readFileSync(topicPath, "utf8")
    return { markdown, topicKey: path.basename(topicPath, ".md"), courseDir: path.dirname(topicPath), where: (n) => `${topicPath}:${n}` }
  }
  const lessonPath = path.join(topicPath, "lesson.md")
  if (!fs.existsSync(lessonPath)) throw new Error(`${topicPath} has no lesson.md`)
  const lines = []
  const origin = []
  const add = (file, text) => {
    text.replace(/\s+$/, "").split("\n").forEach((l, i) => {
      lines.push(l)
      origin.push(`${file}:${i + 1}`)
    })
  }
  const glue = (text) => text.split("\n").forEach((l) => (lines.push(l), origin.push("(joined)")))

  add(lessonPath, fs.readFileSync(lessonPath, "utf8"))
  glue("\n---\n\n# Practice\n")
  practiceFiles(topicPath, fs.readFileSync(lessonPath, "utf8")).forEach((file, i) => {
    if (i > 0) glue("\n---\n")
    add(file, fs.readFileSync(file, "utf8").replace(/^\s+/, ""))
  })
  return {
    markdown: lines.join("\n") + "\n",
    topicKey: path.basename(topicPath),
    courseDir: path.dirname(topicPath),
    where: (n) => origin[n - 1] ?? `line ${n}`,
  }
}

/** practice/*.md in the order of the front matter's `kps`, then any others by name. */
function practiceFiles(dir, lessonMarkdown) {
  const practiceDir = path.join(dir, "practice")
  if (!fs.existsSync(practiceDir)) return []
  const files = fs.readdirSync(practiceDir).filter((f) => f.endsWith(".md")).sort()
  const kpOrder = [...lessonMarkdown.matchAll(/^\s*-\s*key:\s*(\S+)/gm)].map((m) => m[1])
  const rank = (f) => {
    const i = kpOrder.indexOf(f.replace(/\.md$/, "").replace(/\.\d+$/, ""))
    return i < 0 ? kpOrder.length : i
  }
  return files.sort((a, b) => rank(a) - rank(b) || a.localeCompare(b)).map((f) => path.join(practiceDir, f))
}

/** Rewrite "line N" in checker output as "file:line". */
export function relabelLines(text, where) {
  return text.replace(/\bline (\d+)/g, (_, n) => path.relative(process.cwd(), where(Number(n))))
}

/**
 * Split a single topic file into `<dir>/lesson.md` and `<dir>/practice/<kp>.md`.
 * With dropExplain, each practice item and lesson check loses its `**Explain:**`: kept as
 * the `**Solution:**` steps when the block has no Solution, deleted when it has one.
 */
export function splitTopic(file, { dropExplain = false } = {}) {
  const text = fs.readFileSync(file, "utf8").replace(/\r\n/g, "\n")
  const lines = text.split("\n")
  const at = lines.findIndex((l) => PRACTICE.test(l.trim()))
  let lessonLines = at < 0 ? lines : lines.slice(0, at)
  while (lessonLines.length && (lessonLines.at(-1).trim() === "" || FENCE.test(lessonLines.at(-1)))) lessonLines.pop()
  const practiceLines = at < 0 ? [] : lines.slice(at + 1)

  if (dropExplain) {
    // Only check blocks in the lesson; the front matter is block 0 and never matches.
    lessonLines = blocksOf(lessonLines)
      .map((b) => (b.some((l) => /^::\s.*\brole=check\b/.test(l.trim())) ? explainToSolution(b) : b))
      .flatMap((b, i) => (i === 0 ? b : ["", "---", ...b]))
  }

  const byKp = new Map()
  for (let block of blocksOf(practiceLines)) {
    if (!block.some((l) => l.trim())) continue
    const kp = block.join("\n").match(/^::\s.*\bkp=(\S+)/m)?.[1] ?? "unsorted"
    if (dropExplain) block = explainToSolution(block)
    if (!byKp.has(kp)) byKp.set(kp, [])
    byKp.get(kp).push(trimBlank(block).join("\n"))
  }

  const dir = file.replace(/\.md$/, "")
  if (fs.existsSync(dir)) throw new Error(`${dir} already exists`)
  fs.mkdirSync(path.join(dir, "practice"), { recursive: true })
  fs.writeFileSync(path.join(dir, "lesson.md"), lessonLines.join("\n").replace(/\n{3,}/g, "\n\n") + "\n")
  for (const [kp, blocks] of byKp) {
    fs.writeFileSync(path.join(dir, "practice", `${kp}.md`), blocks.join("\n\n---\n\n") + "\n")
  }
  return { dir, kps: [...byKp].map(([kp, b]) => [kp, b.length]) }
}

/** Blocks split on `---` lines; block 0 of a lesson keeps the front matter intact. */
function blocksOf(lines) {
  const blocks = [[]]
  let frontMatter = lines[0] !== undefined && FENCE.test(lines[0])
  lines.forEach((l, i) => {
    if (frontMatter) {
      blocks[0].push(l)
      if (i > 0 && FENCE.test(l)) frontMatter = false
      return
    }
    if (FENCE.test(l)) blocks.push([])
    else blocks.at(-1).push(l)
  })
  return blocks
}

function trimBlank(block) {
  let a = 0
  let b = block.length
  while (a < b && !block[a].trim()) a++
  while (b > a && !block[b - 1].trim()) b--
  return block.slice(a, b)
}

/** Remove a block's Explain; when it has no Solution, its paragraphs become the steps. */
function explainToSolution(block) {
  const start = block.findIndex((l) => EXPLAIN.test(l.trim()))
  if (start < 0) return block
  let end = block.findIndex((l, i) => i > start && SOLUTION.test(l.trim()))
  const hasSolution = end >= 0 || block.slice(0, start).some((l) => SOLUTION.test(l.trim()))
  if (end < 0) end = block.length
  const explain = [EXPLAIN.exec(block[start].trim())[1], ...block.slice(start + 1, end)].join("\n").trim()
  const before = block.slice(0, start)
  while (before.length && !before.at(-1).trim()) before.pop()
  const after = block.slice(end)
  if (hasSolution) return [...before, "", ...after]
  return [...before, "", "**Solution:**", ...paragraphsToSteps(explain), ...after]
}

/** One step per paragraph; a paragraph that is only display math joins the one before it. */
function paragraphsToSteps(text) {
  const steps = []
  for (const p of text.split(/\n\s*\n/).map((s) => s.trim()).filter(Boolean)) {
    if (steps.length && /^\$\$[\s\S]*\$\$$/.test(p)) steps[steps.length - 1] += `\n\n${p}`
    else steps.push(p)
  }
  return steps.flatMap((s) => `**Step:** ${s}`.split("\n"))
}

/** A brief's path in `sourcesDir`: `<name-slug>-<id>.md`, or the older `topic-<id>.md`. */
export function briefPath(sourcesDir, id) {
  const named = fs.existsSync(sourcesDir)
    ? fs.readdirSync(sourcesDir).find((f) => f.endsWith(`-${id}.md`) && !f.endsWith(".links.json"))
    : undefined
  return path.join(sourcesDir, named ?? `topic-${id}.md`)
}

/** MA ids for a topic from `.sources/manifest.json`; entries are ids or `{ id, name }`. */
export function manifestIds(sourcesDir, topicKey) {
  const manifestPath = path.join(sourcesDir, "manifest.json")
  if (!fs.existsSync(manifestPath)) return []
  const entries = JSON.parse(fs.readFileSync(manifestPath, "utf8")).topics?.[topicKey] ?? []
  return entries.map((e) => (typeof e === "object" ? e.id : e))
}
