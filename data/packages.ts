// The six packages. Names and prices agreed with Noah on 2027-01-01. Dollars and pounds are the
// shilling price converted on 2026-12-31 (1 USD = 4,142 UGX, 1 GBP = 5,264 UGX) and rounded.

export type PackageId =
  "one" | "business" | "shop" | "app" | "makeover" | "care"

export type Package = {
  id: PackageId
  name: string
  bestFor: string
  /** The price is a starting price. */
  from?: boolean
  monthly?: boolean
  ugx: number
  usd: number
  gbp: number
  time: string
  includes: string[]
}

export const PACKAGES: Package[] = [
  {
    id: "one",
    name: "Landing page",
    bestFor: "One product, service, event or campaign",
    ugx: 600_000,
    usd: 145,
    gbp: 115,
    time: "5 to 7 days",
    includes: [
      "Custom single-page design",
      "Mobile, tablet and desktop layouts",
      "WhatsApp or contact form enquiries",
      "Google Search set-up and launch",
    ],
  },
  {
    id: "business",
    name: "Business website",
    bestFor: "An established company",
    ugx: 2_000_000,
    usd: 480,
    gbp: 380,
    time: "2 to 4 weeks",
    includes: [
      "Custom design, up to 8 pages",
      "Blog or news section you can edit",
      "Contact forms, WhatsApp and map",
      "Google Search set-up and launch",
    ],
  },
  {
    id: "shop",
    name: "E-commerce store",
    bestFor: "Selling and taking payment online",
    ugx: 4_000_000,
    usd: 960,
    gbp: 760,
    time: "3 to 5 weeks",
    includes: [
      "Product catalogue with search",
      "Cart, checkout and order management",
      "Mobile Money and card payments",
      "Dashboard to manage your products",
    ],
  },
  {
    id: "app",
    name: "Custom application",
    bestFor: "Software built around your operations",
    from: true,
    ugx: 6_000_000,
    usd: 1450,
    gbp: 1140,
    time: "6 weeks or more",
    includes: [
      "Planning and product design",
      "User accounts and secure sign-in",
      "Payment and AI integration where needed",
      "Web, Android and iPhone",
    ],
  },
  {
    id: "makeover",
    name: "Website redesign",
    bestFor: "An existing website that needs renewal",
    from: true,
    ugx: 1_500_000,
    usd: 360,
    gbp: 285,
    time: "1 to 3 weeks",
    includes: [
      "Audit of design, speed and search",
      "New visual design",
      "Performance and security fixes",
      "New features where needed",
    ],
  },
  {
    id: "care",
    name: "Maintenance plan",
    bestFor: "Ongoing support for a live website",
    monthly: true,
    ugx: 790_000,
    usd: 190,
    gbp: 150,
    time: "Billed monthly",
    includes: [
      "Software and security updates",
      "Backups and uptime monitoring",
      "Content changes",
      "Priority support",
    ],
  },
]

export type Currency = "ugx" | "usd" | "gbp"
const SIGN = { ugx: "UGX ", usd: "$", gbp: "£" }

/** "UGX 600,000", "$190 a month". The word "from" is left to the page. */
export const price = (p: Package, c: Currency) =>
  SIGN[c] + p[c].toLocaleString("en-US") + (p.monthly ? " a month" : "")

export const getPackage = (id: PackageId) =>
  PACKAGES.find((p) => p.id === id) ?? PACKAGES[0]
