import type { Metadata, Viewport } from "next"
import { Gasoek_One, Instrument_Sans, Rozha_One } from "next/font/google"

import "./globals.css"
import { Footer } from "@/components/site/footer"
import { Header, type Tone } from "@/components/site/header"
import { JsonLd } from "@/components/site/json-ld"
import { PROJECTS } from "@/data/projects"
import { SITE_URL } from "@/lib/site"

const head = Gasoek_One({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-head",
})
const text = Instrument_Sans({ subsets: ["latin"], variable: "--font-text" })
// Used only inside the sample sites on the Packages page.
const sample = Rozha_One({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-sample",
  preload: false,
})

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

export const viewport: Viewport = { themeColor: "#00a372" }

const TONES: Record<string, Tone> = {
  "/about": { ink: "#ffffff", button: "#00a372", buttonInk: "#0b0b0b" },
  ...Object.fromEntries(
    PROJECTS.map((p) => [
      `/work/${p.slug}`,
      { ink: p.ink, button: p.ink, buttonInk: p.color },
    ])
  ),
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${head.variable} ${text.variable} ${sample.variable}`}
    >
      <body>
        <JsonLd />
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Header tones={TONES} />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
