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

const TOPIC_COUNT = 5
const ITEMS_PER_TOPIC = 5

/**
 * Placeholder content: every course is 5 topics, one knowledge point each,
 * chained as prerequisites, with 5 practice items per topic (25 per course).
 * Every question is 1 + 1 = ?, so only the catalog UI varies between courses.
 */
function placeholderTopic(index: number) {
  const key = `topic-${index + 1}`
  const kp = `kp-${index + 1}`
  const prerequisites = index === 0 ? "" : `\n    prerequisites: [topic-${index}/kp-${index}]`
  const question = (meta: string) =>
    `:: ${meta} kp=${kp}\n? What is $1 + 1$?\n\n**Answer:** 2\n**Explain:** $1 + 1 = 2$.`
  const items = Array.from({ length: ITEMS_PER_TOPIC }, (_, i) =>
    question(`id=p${index + 1}-${String(i + 1).padStart(2, "0")} d=${i + 1}`)
  )
  return {
    key,
    markdown: `---
topic: ${key}
title: Topic ${index + 1}
order: ${index + 1}
kps:
  - key: ${kp}
    title: Adding one and one${prerequisites}
---

# Lesson: full
:: id=l${index + 1} minutes=3 title="One plus one"

## Adding
:: role=tutorial

Adding two ones gives two.

---

## Example
:: role=example kp=${kp}

$1 + 1 = 2$.

---

${question(`role=check id=l${index + 1}-c1`)}

---

${question(`role=check id=l${index + 1}-c2`)}

# Practice

${items.join("\n\n---\n\n")}
`,
  }
}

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
  topics: Array.from({ length: TOPIC_COUNT }, (_, i) => placeholderTopic(i)),
  scenarios: [
    scenario("statistics", "Art History", "Not added: appears under Available courses.", {
      enroll: false,
    }),
    scenario("seed-not-started", "Intro to Python", "Added, nothing practised yet.", {}),
    scenario("seed-no-quizzes", "World History", "Added, but no quizzes written yet.", {
      empty: true,
    }),
    scenario("seed-unsure", "Organic Chemistry: Midterm Prep", "An exam is set but there is too little practice to read.", {
      progress: "thin",
      exams: [{ title: "Midterm", inDays: 3 }],
    }),
    scenario("seed-low", "Microeconomics", "Lots to do before the exam.", {
      progress: "low",
      exams: [{ title: "Unit test", inDays: 6 }],
    }),
    scenario("seed-mid", "Introduction to Cellular and Molecular Biology for Pre-Medical Students", "Half the topics passed, a long title.", {
      progress: "mid",
      exams: [{ title: "Quiz 2", inDays: 12 }],
    }),
    scenario("seed-ready", "Spanish Grammar", "Everything passed, exam fully ready.", {
      progress: "all",
      exams: [{ title: "Final", inDays: 4 }],
    }),
    scenario("seed-done-no-exam", "Music Theory", "Everything passed, no exam scheduled.", {
      progress: "all",
    }),
    scenario("seed-many-exams", "Linear Algebra", "Progress with several exams ahead.", {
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
