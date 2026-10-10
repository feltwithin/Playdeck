/**
 * Create (or refresh) the Statistics test course on the dev deployment from the
 * M1 fixtures, publish it and make it public, so any signed-in student can open
 * it from /dojo with no class.
 *
 *   pnpm dojo:seed
 *
 * Runs `npx convex run` against the deployment in .env.local (dev). Re-running
 * is safe: unchanged content publishes as "no changes".
 */

import { execFileSync } from "node:child_process"
import { readFileSync } from "node:fs"
import path from "node:path"

const FIXTURES = path.join(process.cwd(), "features/dojo/content/fixtures")

const args = {
  slug: "statistics",
  title: "Statistics",
  description: "Binomial distributions and counting. A test course for trying out Dojo.",
  topics: ["binomial", "combinations"].map((key) => ({
    key,
    markdown: readFileSync(path.join(FIXTURES, `${key}.md`), "utf8"),
  })),
}

const out = execFileSync(
  "npx",
  ["convex", "run", "dojo/seed:seedCourse", JSON.stringify(args)],
  { encoding: "utf8", stdio: ["ignore", "pipe", "inherit"] }
)
console.log(out.trim())
console.log("Open /dojo as a student: Statistics is under Explore.")
