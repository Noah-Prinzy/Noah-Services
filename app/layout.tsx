import type { Metadata, Viewport } from "next"

import "./globals.css"
import { JsonLd } from "@/components/site/json-ld"
import { head, text } from "@/lib/fonts"
import { SITE_URL } from "@/lib/site"

const title = "Noah Devs | Websites, shops and apps"
const description =
  "Noah Devs is a web and app developer who handles design, code and launch. Six clear packages, priced in shillings, dollars and pounds."

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: "%s | Noah Devs" },
  description,
  applicationName: "Noah Devs",
  authors: [{ name: "Noah Devs" }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Noah Devs",
    url: "/",
    title,
    description,
  },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: false },
}

export const viewport: Viewport = { themeColor: "#ffffff" }

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    // use-saved.ts sets data-motion here when a visitor turns movement on.
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${head.variable} ${text.variable}`}
    >
      <body>
        <JsonLd />
        <main>{children}</main>
      </body>
    </html>
  )
}
