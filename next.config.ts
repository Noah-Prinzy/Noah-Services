import type { NextConfig } from "next"

// The site is plain files in `out/`, served by Cloudflare (wrangler.jsonc).
// Redirects are in public/_redirects and security headers in public/_headers:
// a static export cannot use the ones from this file.
const nextConfig: NextConfig = {
  output: "export",
  // No image server; the pictures in public/ are already small WebP files.
  images: { unoptimized: true },
}

export default nextConfig
