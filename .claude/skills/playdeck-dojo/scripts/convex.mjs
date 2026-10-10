// Shared helper: run an internal Convex function through the logged-in CLI.
// Prod is the default target; pass --dev to use the .env.local deployment.
import { spawnSync } from "node:child_process"
import path from "node:path"
import { fileURLToPath } from "node:url"

const here = path.dirname(fileURLToPath(import.meta.url))
export const repo = path.resolve(here, "../../../..")

/** ~1 MB argv limit on macOS; keep well under it. */
const MAX_ARG_BYTES = 800_000

export function targetFrom(argv) {
  return argv.includes("--dev") ? "dev" : "prod"
}

export function runConvex(fn, args, target) {
  const json = JSON.stringify(args)
  if (Buffer.byteLength(json) > MAX_ARG_BYTES) {
    throw new Error("Payload too large for `convex run`; split the topic.")
  }
  const cli = ["convex", "run", ...(target === "prod" ? ["--prod"] : []), fn, json]
  console.error(`→ ${target === "prod" ? "PROD" : "dev"}: ${fn}`)
  const res = spawnSync("npx", cli, { cwd: repo, encoding: "utf8", maxBuffer: 64 * 1024 * 1024 })
  if (res.status !== 0) {
    throw new Error((res.stderr || res.stdout || "convex run failed").trim())
  }
  const out = res.stdout.trim()
  try {
    return JSON.parse(out)
  } catch {
    // Some CLI versions print log lines first; the value is the last JSON block.
    const start = out.search(/^[[{"]/m)
    if (start >= 0) return JSON.parse(out.slice(start))
    throw new Error(`Could not read the CLI output:\n${out}`)
  }
}
