/**
 * The site's public address, for canonical links, the sitemap, robots.txt, share
 * images and structured data. NEXT_PUBLIC_SITE_URL replaces it when set.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.NODE_ENV === "production"
    ? "https://noahdevs.dev"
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
