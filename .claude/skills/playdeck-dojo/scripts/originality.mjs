#!/usr/bin/env node
// Compare a Dojo topic against the source brief(s) it was written from and fail on copying.
//
//   node originality.mjs <topic.md> <brief.md> [<brief.md> ...]
//
// Prose: any run of 6 consecutive words shared with a brief is a failure.
// Math: a long identical expression is a warning (standard formulas legitimately repeat, but
// a worked example's whole expression with the same numbers is a copy).
import { readFileSync } from "node:fs";

const [topicPath, ...briefPaths] = process.argv.slice(2);
if (!topicPath || briefPaths.length === 0) {
  console.error("Usage: originality.mjs <topic.md> <brief.md> [<brief.md> ...]");
  process.exit(2);
}

const MATH = /\$\$[\s\S]*?\$\$|\\\[[\s\S]*?\\\]|\$[^$\n]+\$|\[math\][\s\S]*?\[\/math\]/g;
const GRAM = 6;
let breaks = 0;

function parts(text) {
  const math = (text.match(MATH) ?? []).map(norm).filter((m) => m.length >= 14);
  const prose = text
    // MCQ options that are only answer labels ("I and III only", "None of them") are structure.
    .replace(/^\d\.\s*(?:I{1,3}|and|only|none|of|them|the|statements|are|true|[,\s])+\s*$/gim, " ")
    .replace(MATH, " ")
    // Block boundaries break runs (a unique token each), so no run spans two items.
    .replace(/^(:: .*|---|#+ .*|\*\*[A-Za-z]+:\*\*)$/gm, () => ` brk${breaks++} `)
    .replace(/https?:\/\/\S+/g, " ")
    .toLowerCase()
    .replace(/[^a-z0-9\s']/g, " ")
    .split(/\s+/)
    .filter(Boolean);
  return { math, prose };
}

function norm(s) {
  return s
    .replace(/\[\/?math\]/g, "")
    .replace(/\\color\{[a-z]+\}/g, "")
    .replace(/\\(left|right|lbrack|rbrack|quad|,|;|!)/g, "")
    .replace(/[\s{}$\\\[\]]/g, "");
}

function grams(words) {
  const out = new Map();
  for (let i = 0; i + GRAM <= words.length; i++) out.set(words.slice(i, i + GRAM).join(" "), i);
  return out;
}

const topic = parts(readFileSync(topicPath, "utf8"));
const topicGrams = grams(topic.prose);
let fail = 0;
let warn = 0;

for (const bp of briefPaths) {
  const brief = parts(readFileSync(bp, "utf8"));
  const shared = [...grams(brief.prose).keys()].filter((g) => topicGrams.has(g));
  if (shared.length) {
    fail += shared.length;
    console.log(`\nPROSE overlap with ${bp}: ${shared.length} shared ${GRAM}-word runs`);
    for (const g of shared.slice(0, process.env.ALL ? 999 : 12)) console.log(`  "${g}"`);
  }
  const briefMath = new Set(brief.math);
  const sameMath = [...new Set(topic.math)].filter((m) => briefMath.has(m));
  if (sameMath.length) {
    warn += sameMath.length;
    console.log(`\nMATH identical to ${bp}: ${sameMath.length} expressions (change the numbers or form)`);
    for (const m of sameMath.slice(0, 12)) console.log(`  ${m.slice(0, 90)}`);
  }
}

if (fail) {
  console.log(`\nFAIL: ${fail} copied prose runs. Reword them.`);
  process.exit(1);
}
console.log(warn ? `\nOK with ${warn} math warning(s). Review them.` : "OK: no overlap with the source brief(s).");
