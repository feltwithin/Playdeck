/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ["reveal.js"],
  serverExternalPackages: ["canvas"],
  experimental: {
    optimizePackageImports: ["framer-motion"],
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
  // Legacy student URLs (shared join links, bookmarks).
  async redirects() {
    return [
      { source: "/join/takeaway/:path*", destination: "/takeaway/:path*", permanent: false },
      { source: "/join", destination: "/student", permanent: false },
    ]
  },
  webpack: (config) => {
    config.resolve.alias.canvas = false
    return config
  },
}

export default nextConfig
