/**
 * The site's public address, for canonical links, the sitemap, robots.txt, share
 * images and structured data. Set NEXT_PUBLIC_SITE_URL once an own domain is live;
 * until then Vercel's production address is used.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")
).replace(/\/$/, "")

/** Title, description, canonical address and share data of one page. */
export function pageMeta(path: string, title: string, description: string) {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website" as const,
      siteName: "Noah Devs",
      url: path,
      title: `${title} | Noah Devs`,
      description,
      images: ["/opengraph-image.png"],
    },
  }
}
