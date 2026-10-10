/**
 * Seed the dev deployment with one Dojo course per catalog variation, so every
 * card on /dojo can be seen: not added, added with nothing started, no
 * quizzes, an exam reading "???", low / mid / 100% readiness, several exams.
 * Courses are published and public, enrolled for the student below.
 *
 *   pnpm dojo:seed [student-token-identifier]
 *
 * Without an argument the most recent student on the deployment is used.
 * Runs `npx convex run` against the deployment in .env.local (dev). Re-running
 * is safe: unchanged content publishes as "no changes" and state converges.
 */

import { execFileSync } from "node:child_process"
import { readFileSync } from "node:fs"
import path from "node:path"

const FIXTURES = path.join(process.cwd(), "features/dojo/content/fixtures")

const scenario = (
  slug: string,
  title: string,
  description: string,
  rest: {
    empty?: boolean
    enroll?: boolean
    progress?: "none" | "thin" | "low" | "mid" | "all"
    exams?: { title: string; inDays: number }[]
  } = {}
) => ({
  slug,
  title,
  description,
  empty: rest.empty ?? false,
  enroll: rest.enroll ?? true,
  progress: rest.progress ?? "none",
  exams: rest.exams ?? [],
})

const args = {
  ...(process.argv[2] ? { uid: process.argv[2] } : {}),
  topics: ["binomial", "combinations"].map((key) => ({
    key,
    markdown: readFileSync(path.join(FIXTURES, `${key}.md`), "utf8"),
  })),
  scenarios: [
    scenario("statistics", "Statistics", "Not added: appears under Available courses.", {
      enroll: false,
    }),
    scenario("seed-not-started", "Counting Basics", "Added, nothing practised yet.", {}),
    scenario("seed-no-quizzes", "Probability Primer", "Added, but no quizzes written yet.", {
      empty: true,
    }),
    scenario("seed-unsure", "Algebra: Midterm Prep", "An exam is set but there is too little practice to read.", {
      progress: "thin",
      exams: [{ title: "Midterm", inDays: 3 }],
    }),
    scenario("seed-low", "Calculus Foundations", "Lots to do before the exam.", {
      progress: "low",
      exams: [{ title: "Unit test", inDays: 6 }],
    }),
    scenario("seed-mid", "Discrete Mathematics and Combinatorial Reasoning for Contest Preparation", "Half the topics passed, a long title.", {
      progress: "mid",
      exams: [{ title: "Quiz 2", inDays: 12 }],
    }),
    scenario("seed-ready", "Geometry Essentials", "Everything passed, exam fully ready.", {
      progress: "all",
      exams: [{ title: "Final", inDays: 4 }],
    }),
    scenario("seed-done-no-exam", "Number Theory", "Everything passed, no exam scheduled.", {
      progress: "all",
    }),
    scenario("seed-many-exams", "Physics Mechanics", "Progress with several exams ahead.", {
      progress: "mid",
      exams: [
        { title: "Quiz 1", inDays: 2 },
        { title: "Midterm", inDays: 20 },
        { title: "Final", inDays: 45 },
      ],
    }),
  ],
}

const out = execFileSync(
  "npx",
  ["convex", "run", "dojo/seed:seedScenarios", JSON.stringify(args)],
  { encoding: "utf8", stdio: ["ignore", "pipe", "inherit"] }
)
console.log(out.trim())
console.log("Open /dojo as that student to see every variation.")
