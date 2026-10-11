import path from "node:path"
import { fileURLToPath } from "node:url"
import { defineConfig } from "vitest/config"

import base from "../../../../vitest.config"

const here = path.dirname(fileURLToPath(import.meta.url))

// Same aliases/jsdom setup as the app, but only picks up this skill's validate.check.ts
// (which the normal `pnpm test` glob does not match). Spread, don't mergeConfig: merge
// concatenates `include`, which would run the app's whole suite on every check.
export default defineConfig({
  ...base,
  root: path.resolve(here, "../../../.."),
  test: {
    ...base.test,
    include: [".claude/skills/playdeck-dojo/scripts/validate.check.ts"],
    reporters: ["dot"],
    silent: true,
  },
})
