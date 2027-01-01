import type { NextConfig } from "next"

// Security headers carried over from the old netlify.toml.
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
]

const nextConfig: NextConfig = {
  // Old addresses of what is now one page.
  async redirects() {
    return [
      { source: "/services", destination: "/#prices", permanent: false },
      { source: "/packages", destination: "/#prices", permanent: false },
      { source: "/work/urcart", destination: "/#work", permanent: false },
      { source: "/work", destination: "/#work", permanent: false },
    ]
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }]
  },
}

export default nextConfig
