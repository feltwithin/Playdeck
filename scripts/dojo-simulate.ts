/**
 * Dojo engine simulation (docs/dojo/engine.md §13).
 *
 *   pnpm dojo:simulate                     synthetic 25-item bank
 *   pnpm dojo:simulate --bank items.json   real items: [{ id, b, format }]
 *   pnpm dojo:simulate --students 2000 --seed 1 --out docs/dojo/spikes/simulation.md
 *   pnpm dojo:simulate --pass-probability 0.85   a course's stricter pass
 */

import { readFileSync, writeFileSync } from "node:fs"
import { parseArgs } from "node:util"

import {
  runSimulation,
  SIM_TARGETS,
  syntheticBank,
  type Policy,
  type SimReport,
} from "../convex/dojo/engine/simulate"
import type { EngineItem } from "../convex/dojo/engine/types"
import { percentile } from "../features/dojo/content/compile-course"
import { DEFAULT_COURSE_SETTINGS } from "../features/dojo/content/settings"

const { values } = parseArgs({
  options: {
    bank: { type: "string" },
    students: { type: "string", default: "2000" },
    seed: { type: "string", default: "1" },
    "max-attempts": { type: "string", default: "40" },
    "pass-probability": { type: "string" },
    out: { type: "string" },
  },
})

const items: EngineItem[] = values.bank
  ? (
      JSON.parse(readFileSync(values.bank, "utf8")) as Omit<
        EngineItem,
        "key" | "kpId"
      >[]
    ).map((i) => ({ ...i, key: i.id, kpId: "kp" }))
  : syntheticBank()

const bs = items.map((i) => i.b).sort((a, b) => a - b)
const kp = { entryB: percentile(bs, 0.25), passB: percentile(bs, 0.5) }
const settings = {
  ...DEFAULT_COURSE_SETTINGS,
  ...(values["pass-probability"]
    ? { passProbability: Number(values["pass-probability"]) }
    : {}),
}

const reports: SimReport[] = (["honest", "stubborn"] as Policy[]).map(
  (policy) =>
    runSimulation({
      items,
      kp,
      settings,
      policy,
      studentsPerBand: Number(values.students),
      maxAttempts: Number(values["max-attempts"]),
      seed: Number(values.seed),
    })
)

const ROWS: { key: keyof typeof SIM_TARGETS; label: string; pct: boolean }[] = [
  {
    key: "lowMedianAttemptsToTrigger",
    label: "θ* < entryB − 0.5: median attempts to a trigger",
    pct: false,
  },
  {
    key: "nearShareTriggered",
    label: "θ* ∈ [passB − 0.3, passB): share that ever trigger",
    pct: true,
  },
  {
    key: "highMedianAttemptsToPass",
    label: "θ* ≥ passB + 0.5: median attempts to pass",
    pct: false,
  },
  {
    key: "falsePassShare",
    label: "False passes (θ* < passB − 0.5)",
    pct: true,
  },
]

const fmt = (v: number, pct: boolean) =>
  pct ? `${(v * 100).toFixed(1)}%` : Number.isFinite(v) ? String(v) : "never"

const table = [
  `| Metric | Target | ${reports.map((r) => r.policy).join(" | ")} |`,
  `|---|---|${reports.map(() => "---|").join("")}`,
  ...ROWS.map(
    ({ key, label, pct }) =>
      `| ${label} | ≤ ${fmt(SIM_TARGETS[key], pct)} | ${reports
        .map((r) => `${fmt(r.metrics[key], pct)} ${r.met[key] ? "✅" : "❌"}`)
        .join(" | ")} |`
  ),
].join("\n")

const summary = [
  `Bank: ${values.bank ?? "synthetic 25 items (5 per difficulty, 2 of 5 MCQ)"}; ` +
    `entryB = ${kp.entryB}, passB = ${kp.passB}`,
  `Students per band: ${values.students}; max attempts: ${values["max-attempts"]}; seed: ${values.seed}`,
  `Settings: DEFAULT_COURSE_SETTINGS`,
  "",
  table,
].join("\n")

console.log(summary)
if (values.out) writeFileSync(values.out, summary + "\n")
const allMet = reports.every((r) => Object.values(r.met).every(Boolean))
process.exitCode = allMet ? 0 : 1
