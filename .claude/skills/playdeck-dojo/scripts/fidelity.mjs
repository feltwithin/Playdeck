#!/usr/bin/env node
// Check that a Dojo topic is linked to, and covers, the Math Academy lessons it is built from.
//
//   node fidelity.mjs <topic.md> [--links <file.links.json>]
//
// The links file defaults to dojo/<course>/.sources/<topic-key>.links.json, and the briefs to
// <name>-<id>.md (or the older topic-<id>.md) next to it (references/ma-fidelity.md §1).
//
// Fails on: an unlinked practice item or lesson example, a link to a sample or worked example
// that doesn't exist, an MA sample or worked example nothing covers, and an MCQ whose MA sample
// only had numeric/expression choices (type it instead). Warns when < 70% of items are typed.
import { existsSync, readFileSync } from "node:fs";
import { basename, dirname, join } from "node:path";

import { briefPath } from "./topic-files.mjs";

const args = process.argv.slice(2);
const topicPath = args.find((a) => !a.startsWith("--") && args[args.indexOf(a) - 1] !== "--links");
if (!topicPath) {
  console.error("Usage: fidelity.mjs <topic.md> [--links <file.links.json>]");
  process.exit(2);
}
const sourcesDir = join(dirname(topicPath), ".sources");
const linksPath = args.includes("--links")
  ? args[args.indexOf("--links") + 1]
  : join(sourcesDir, `${basename(topicPath, ".md")}.links.json`);
if (!existsSync(linksPath)) {
  console.error(`FAIL: no links file at ${linksPath}. Write it first (references/ma-fidelity.md §1).`);
  process.exit(1);
}
const links = JSON.parse(readFileSync(linksPath, "utf8"));
const briefDir = dirname(linksPath);

// ── The topic ──
const text = readFileSync(topicPath, "utf8");
const sections = text.split(/^# /m);
const full = sections.find((s) => s.startsWith("Lesson: full")) ?? "";
const practice = sections.find((s) => s.startsWith("Practice")) ?? "";
const lessonExamples = (full.match(/^:: .*role=example.*$/gm) ?? []).length;
const items = practice
  .split(/^(?=:: id=)/m)
  .filter((b) => b.startsWith(":: id="))
  .map((b) => ({
    id: b.match(/^:: id=(\S+)/)[1],
    mcq: /^\*\*Correct:\*\*/m.test(b),
  }));

// ── The briefs ──
const MATH_ONLY = /^\s*(\$[^$]*\$|\\\(.*\\\)|[-\d.,\s]+)\s*\.?\s*$/;
// Inequality choices ("$p > -\tfrac12$") may stay MCQ when the strictness is the point.
const RELATION = /[<>]|\\[lg]eq?\b|\\neq\b/;
const briefs = new Map();
for (const id of links.ma ?? []) {
  const path = briefPath(briefDir, id);
  if (!existsSync(path)) {
    console.error(`FAIL: brief ${path} is missing. Fetch it with ma.py brief ${id} --out ${briefDir}/`);
    process.exit(1);
  }
  const brief = readFileSync(path, "utf8");
  const examples = [...brief.matchAll(/^## Worked example: (.*)$/gm)].map((m) => m[1]);
  const samples = brief
    .split(/^(?=### Sample question)/m)
    .filter((b) => b.startsWith("### Sample question"))
    .map((b) => {
      const head = b.match(/difficulty (\S+), (\w+)\)/);
      const options = [...b.matchAll(/^\d\. (.*)$/gm)].map((m) => m[1]);
      return {
        d: head?.[1],
        format: head?.[2],
        valueAnswer: options.length > 0 && options.every((o) => MATH_ONLY.test(o) && !RELATION.test(o)),
        stem: (b.split("\n").slice(2).find((l) => l.trim()) ?? "").slice(0, 90),
      };
    });
  briefs.set(String(id), { examples, samples });
}

const errors = [];
const warnings = [];
// `only: { "<id>": ["ex4", "q7", …] }` when one MA lesson is split across topics: this topic
// links to, and must cover, just those parts of that brief.
// "ours" links an example or item to no MA part: content the course has with no MA lesson
// (marked "ours" in the course plan), written from the course's own slides or textbook.
const OURS = "ours";
const owned = (id, part) => !links.only?.[id] || links.only[id].includes(part);
const resolve = (ref, kind) => {
  const m = String(ref).match(/^(\d+)\/(ex|q)(\d+)$/);
  if (!m || m[2] !== kind || !owned(m[1], `${kind}${m[3]}`)) return null;
  const brief = briefs.get(m[1]);
  const list = kind === "ex" ? brief?.examples : brief?.samples;
  return list?.[Number(m[3]) - 1] ? { key: `${m[1]}/${kind}${m[3]}`, value: list[Number(m[3]) - 1] } : null;
};

// Lesson examples ↔ MA worked examples.
const exLinks = links.examples ?? [];
if (exLinks.length !== lessonExamples) {
  errors.push(`links.examples has ${exLinks.length} entries; # Lesson: full has ${lessonExamples} role=example blocks.`);
}
const coveredEx = new Set();
for (const ref of exLinks) {
  if (ref === OURS) continue;
  const r = resolve(ref, "ex");
  if (!r) errors.push(`examples: "${ref}" is not a worked example in the briefs (use <id>/exN).`);
  else coveredEx.add(r.key);
}
for (const [id, b] of briefs) {
  b.examples.forEach((title, i) => {
    if (owned(id, `ex${i + 1}`) && !coveredEx.has(`${id}/ex${i + 1}`)) errors.push(`MA worked example ${id}/ex${i + 1} "${title}" has no lesson example.`);
  });
}

// Items ↔ MA samples.
const coveredQ = new Map();
let ours = 0;
for (const item of items) {
  const ref = links.items?.[item.id];
  if (!ref) {
    errors.push(`${item.id}: not linked to an MA sample (links.items).`);
    continue;
  }
  if (ref === OURS) {
    ours++;
    continue;
  }
  const r = resolve(ref, "q");
  if (!r) {
    errors.push(`${item.id}: "${ref}" is not a sample question in the briefs (use <id>/qN).`);
    continue;
  }
  coveredQ.set(r.key, (coveredQ.get(r.key) ?? 0) + 1);
  if (item.mcq && r.value.valueAnswer) {
    errors.push(`${item.id}: MCQ, but ${r.key}'s answer is a value ("${r.value.stem}"). Make it a typed input with the same ask.`);
  }
}
for (const id of Object.keys(links.items ?? {})) {
  if (!items.some((i) => i.id === id)) warnings.push(`links.items has "${id}", which is not a practice item.`);
}
for (const [id, b] of briefs) {
  b.samples.forEach((s, i) => {
    const key = `${id}/q${i + 1}`;
    if (owned(id, `q${i + 1}`) && !coveredQ.has(key)) errors.push(`MA sample ${key} (d${s.d}, "${s.stem}") has no item asking the same thing.`);
  });
}

const typed = items.filter((i) => !i.mcq).length;
const share = items.length ? typed / items.length : 1;
const valueAsks = items.filter((i) => resolve(links.items?.[i.id], "q")?.value.valueAnswer).length;
if (share < 0.7) {
  warnings.push(
    `${Math.round(share * 100)}% of items are typed (${valueAsks} link to value asks). Fine for verdict topics; ` +
      `computation topics should be ≥ 70% (ma-fidelity.md §3).`
  );
}

console.log(`MA ${[...briefs.keys()].join(", ")} · ${lessonExamples} lesson examples · ${items.length} items (${typed} typed${ours ? `, ${ours} ours` : ""})`);
for (const [id, b] of briefs) {
  const line = b.samples
    .map((_, i) => (owned(id, `q${i + 1}`) ? `q${i + 1}×${coveredQ.get(`${id}/q${i + 1}`) ?? 0}` : null))
    .filter(Boolean)
    .join(" ");
  console.log(`  ${id}: ${line}`);
}
for (const w of warnings) console.log(`WARN ${w}`);
for (const e of errors) console.log(`ERROR ${e}`);
if (errors.length) {
  console.log(`\nFAIL: ${errors.length} error(s).`);
  process.exit(1);
}
console.log(warnings.length ? `\nOK with ${warnings.length} warning(s).` : "\nOK: linked to and covering its MA lessons.");
