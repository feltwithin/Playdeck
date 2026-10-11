#!/usr/bin/env node
// Compare a Dojo topic against the source brief(s) it was written from and warn on copied math.
//
//   node originality.mjs <topic.md> <brief.md> [<brief.md> ...]
//
// Math: a long identical expression is a warning (standard formulas legitimately repeat, but
// a worked example's whole expression with the same numbers is a copy).
// Prose is not compared: a shared-word-run check was too strict.
import { readFileSync } from "node:fs";

const [topicPath, ...briefPaths] = process.argv.slice(2);
if (!topicPath || briefPaths.length === 0) {
  console.error("Usage: originality.mjs <topic.md> <brief.md> [<brief.md> ...]");
  process.exit(2);
}

const MATH = /\$\$[\s\S]*?\$\$|\\\[[\s\S]*?\\\]|\$[^$\n]+\$|\[math\][\s\S]*?\[\/math\]/g;

function mathOf(text) {
  return (text.match(MATH) ?? []).map(norm).filter((m) => m.length >= 14);
}

function norm(s) {
  return s
    .replace(/\[\/?math\]/g, "")
    .replace(/\\color\{[a-z]+\}/g, "")
    .replace(/\\(left|right|lbrack|rbrack|quad|,|;|!)/g, "")
    .replace(/[\s{}$\\\[\]]/g, "");
}

const topicMath = mathOf(readFileSync(topicPath, "utf8"));
let warn = 0;

for (const bp of briefPaths) {
  const briefMath = new Set(mathOf(readFileSync(bp, "utf8")));
  const sameMath = [...new Set(topicMath)].filter((m) => briefMath.has(m));
  if (sameMath.length) {
    warn += sameMath.length;
    console.log(`\nMATH identical to ${bp}: ${sameMath.length} expressions (change the numbers or form)`);
    for (const m of sameMath.slice(0, 12)) console.log(`  ${m.slice(0, 90)}`);
  }
}

console.log(warn ? `\nOK with ${warn} math warning(s). Review them.` : "OK: no overlap with the source brief(s).");
