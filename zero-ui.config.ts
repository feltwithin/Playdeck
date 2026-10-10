import type { ZeroUIConfig } from "@react-zero-ui/icon-sprite"

// Source is spread across app/, features/, design-system/ and components/,
// so scan from the repo root and skip everything that isn't UI code.
export default {
  ROOT_DIR: ".",
  EXCLUDE_DIRS: [
    "node_modules",
    ".git",
    "dist",
    "build",
    ".next",
    "out",
    ".vercel",
    "coverage",
    "convex",
  ],
} satisfies ZeroUIConfig
