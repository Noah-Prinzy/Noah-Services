import type { MetadataRoute } from "next"

import { PROJECTS } from "@/data/projects"
import { SITE_URL } from "@/lib/site"

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "",
    "/packages",
    "/work",
    "/about",
    "/contact",
    ...PROJECTS.map((p) => `/work/${p.slug}`),
  ].map((path) => ({ url: `${SITE_URL}${path}` }))
}
