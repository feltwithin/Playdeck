import { withJazz } from "jazz-tools/dev/next"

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

// withJazz injects NEXT_PUBLIC_JAZZ_APP_ID / NEXT_PUBLIC_JAZZ_SERVER_URL in
// dev (embedded local server + auto-push of schema.ts/permissions.ts) and
// leaves production builds untouched.
export default withJazz(nextConfig)
