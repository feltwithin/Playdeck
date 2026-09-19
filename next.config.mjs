import { existsSync, readFileSync } from "node:fs"
import { resolve } from "node:path"
import { withJazz } from "jazz-tools/dev/next"

// next.config runs before Next injects .env into process.env. Load them so
// withJazz sees JAZZ_ADMIN_SECRET and connects to Jazz Cloud instead of
// starting a random-port local server. Order matches Next: .env then
// .env.local (local wins). Real process/shell env always wins.
function loadEnvFiles() {
  const shellKeys = new Set(Object.keys(process.env))
  for (const name of [".env", ".env.local"]) {
    const path = resolve(process.cwd(), name)
    if (!existsSync(path)) continue
    for (const line of readFileSync(path, "utf8").split(/\r?\n/)) {
      const trimmed = line.trim()
      if (!trimmed || trimmed.startsWith("#")) continue
      const eq = trimmed.indexOf("=")
      if (eq <= 0) continue
      const key = trimmed.slice(0, eq).trim()
      if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(key)) continue
      if (shellKeys.has(key)) continue
      let value = trimmed.slice(eq + 1).trim()
      if (
        (value.startsWith('"') && value.endsWith('"')) ||
        (value.startsWith("'") && value.endsWith("'"))
      ) {
        value = value.slice(1, -1)
      }
      process.env[key] = value
    }
  }
}

loadEnvFiles()

/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ["reveal.js"],
  serverExternalPackages: ["canvas"],
  experimental: {
    optimizePackageImports: ["lucide-react", "framer-motion"],
  },
  compiler: {
    removeConsole: { exclude: ["error", "warn"] },
  },
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      { protocol: "https", hostname: "utfs.io" },
      { protocol: "https", hostname: "*.ufs.sh" },
      { protocol: "https", hostname: "*.uploadthing.com" },
    ],
  },
  webpack: (config) => {
    config.resolve.alias.canvas = false
    return config
  },
}

// Dev: withJazz pushes schema/permissions. With server URL + JAZZ_ADMIN_SECRET
// it uses Jazz Cloud; without the secret it starts an embedded local server.
// Production builds leave env to the host.
export default withJazz(nextConfig, {
  server: process.env.NEXT_PUBLIC_JAZZ_SERVER_URL,
  adminSecret: process.env.JAZZ_ADMIN_SECRET,
  appId: process.env.NEXT_PUBLIC_JAZZ_APP_ID,
})
