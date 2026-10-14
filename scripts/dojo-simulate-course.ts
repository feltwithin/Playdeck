/**
 * Course-level Dojo simulation (docs/dojo/engine.md §13a).
 *
 *   pnpm dojo:simulate-course                       synthetic 6 topics × 4 KPs
 *   pnpm dojo:simulate-course --graph course.json   a real course export
 *   pnpm dojo:simulate-course --students 400 --days 90 --items-per-day 15 --seed 1
 *   pnpm dojo:simulate-course --retention 0.95 --pass-probability 0.85
 *
 * `course.json`: { kps: [{ id, topicId, prerequisiteIds, entryB, passB, order,
 * topicOrder, items: [{ id, b, format, sectionKey? }] }] }
 */

import { readFileSync, writeFileSync } from "node:fs"
import { parseArgs } from "node:util"

import {
  runCourseSimulation,
  syntheticCourse,
  type CourseSimReport,
  type SimCourse,
} from "../convex/dojo/engine/simulateCourse"
import type { EngineItem, EngineKp } from "../convex/dojo/engine/types"
import {
  DEFAULT_COURSE_SETTINGS,
  type CourseSettings,
} from "../features/dojo/content/settings"

const { values } = parseArgs({
  options: {
    graph: { type: "string" },
    students: { type: "string", default: "400" },
    days: { type: "string", default: "90" },
    "items-per-day": { type: "string", default: "15" },
    seed: { type: "string", default: "1" },
    retention: { type: "string" },
    "pass-probability": { type: "string" },
    out: { type: "string" },
  },
})

type GraphKp = Omit<EngineKp, "enabled"> & {
  items: Omit<EngineItem, "key" | "kpId">[]
}

function loadGraph(path: string): SimCourse {
  const { kps } = JSON.parse(readFileSync(path, "utf8")) as { kps: GraphKp[] }
  return {
    kps: kps.map((kp) => ({
      id: kp.id,
      topicId: kp.topicId,
      prerequisiteIds: kp.prerequisiteIds,
      entryB: kp.entryB,
      passB: kp.passB,
      order: kp.order,
      topicOrder: kp.topicOrder,
      enabled: true,
    })),
    items: new Map(
      kps.map((kp) => [
        kp.id,
        kp.items.map((i) => ({ ...i, key: i.id, kpId: kp.id })),
      ])
    ),
    lessons: [...new Set(kps.map((k) => k.topicId))].map((topicId) => ({
      id: `lesson:${topicId}`,
      topicId,
      kind: "full" as const,
      enabled: true,
    })),
  }
}

const course = values.graph ? loadGraph(values.graph) : syntheticCourse()
const settings: CourseSettings = {
  ...DEFAULT_COURSE_SETTINGS,
  ...(values.retention ? { fsrsRequestRetention: Number(values.retention) } : {}),
  ...(values["pass-probability"]
    ? { passProbability: Number(values["pass-probability"]) }
    : {}),
}
const report: CourseSimReport = runCourseSimulation({
  course,
  settings,
  students: Number(values.students),
  days: Number(values.days),
  itemsPerDay: Number(values["items-per-day"]),
  seed: Number(values.seed),
})

const pct = (v: number) => `${(v * 100).toFixed(1)}%`
const rows: [string, string][] = [
  ["Finished the course", pct(report.finishedShare)],
  ["Median day finished", String(report.medianFinishDay)],
  ["Graded items per KP passed", report.itemsPerPass.toFixed(2)],
  ["Review items per study day", report.reviewsPerDay.toFixed(2)],
  ["False passes (θ* < passB − 0.5)", pct(report.falsePassShare)],
  ["Lessons the student didn't need", pct(report.unneededLessonShare)],
  ["Students orphaned (caught up, KPs unpassed)", pct(report.orphanedShare)],
  ["Recall at review (true skill still at passB)", pct(report.recallAtReview)],
  ["Review answers correct", pct(report.reviewAccuracy)],
  ["FSRS-predicted R at review", pct(report.predictedRecall)],
  ["Mastery kept (passed KPs at passB, every study day)", pct(report.masteryKept)],
  ["Bar-item score on the last day (passed KPs)", pct(report.barScorePassed)],
  ["Bar-item score on the last day (every KP)", pct(report.barScoreAll)],
  ["True skill above passB at the pass", report.marginAtPass.toFixed(2)],
]
const summary = [
  `Course: ${values.graph ?? "synthetic 6 topics × 4 KPs"} (${course.kps.length} KPs)`,
  `Students: ${values.students}; days: ${values.days}; items/day: ${values["items-per-day"]}; seed: ${values.seed}`,
  `Settings: retention ${settings.fsrsRequestRetention}; pass probability ${settings.passProbability}`,
  "",
  "| Metric | Value |",
  "|---|---|",
  ...rows.map(([k, v]) => `| ${k} | ${v} |`),
  "",
  "| FSRS-predicted R | Reviews | Still at passB |",
  "|---|---|---|",
  ...report.calibration.map(
    (c) => `| ${pct(c.predicted)} | ${c.reviews} | ${pct(c.atBar)} |`
  ),
].join("\n")

console.log(summary)
if (values.out) writeFileSync(values.out, summary + "\n")
