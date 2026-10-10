import path from "node:path"
import { fileURLToPath } from "node:url"
import { defineConfig, mergeConfig } from "vitest/config"

import base from "../../../../vitest.config"

const here = path.dirname(fileURLToPath(import.meta.url))

// Same aliases/jsdom setup as the app, but only picks up this skill's validate.check.ts
// (which the normal `pnpm test` glob does not match).
export default mergeConfig(
  base,
  defineConfig({
    root: path.resolve(here, "../../../.."),
    test: {
      include: [".claude/skills/playdeck-dojo/scripts/validate.check.ts"],
      reporters: ["dot"],
      silent: true,
    },
  })
)
