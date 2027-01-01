import type { MetadataRoute } from "next"

import { PROJECTS } from "@/data/projects"
import { SITE_URL } from "@/lib/site"

// Written once, at build time.
export const dynamic = "force-static"

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "",
    "/about",
    "/contact",
    ...PROJECTS.map((p) => `/work/${p.slug}`),
  ].map((path) => ({ url: `${SITE_URL}${path}` }))
}
