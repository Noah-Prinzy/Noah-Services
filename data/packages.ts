// The six packages. Prices agreed with Noah on 2026-12-31. Dollars and pounds are the
// shilling price converted that day (1 USD = 4,142 UGX, 1 GBP = 5,264 UGX) and rounded.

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
  /** Folder colour and the text colour on it. */
  color: string
  ink: string
}

export const PACKAGES: Package[] = [
  {
    id: "one",
    name: "One-page website",
    bestFor: "One product, event or offer",
    ugx: 1_500_000,
    usd: 360,
    gbp: 285,
    time: "5 to 7 days",
    includes: [
      "One page, designed for you",
      "Works on every phone",
      "WhatsApp button or a form",
      "Google set-up and launch",
    ],
    color: "#ffffff",
    ink: "#0b0b0b",
  },
  {
    id: "business",
    name: "Business website",
    bestFor: "An established company",
    ugx: 3_500_000,
    usd: 845,
    gbp: 665,
    time: "2 to 4 weeks",
    includes: [
      "Up to 8 pages, designed for you",
      "A blog or news page you can edit",
      "Map, WhatsApp and contact forms",
      "Google set-up and launch",
    ],
    color: "#0b0b0b",
    ink: "#ffffff",
  },
  {
    id: "shop",
    name: "Online shop",
    bestFor: "Selling and getting paid online",
    ugx: 6_000_000,
    usd: 1450,
    gbp: 1140,
    time: "3 to 5 weeks",
    includes: [
      "Product pages with search",
      "Cart, checkout and orders",
      "Mobile Money and card payments",
      "A page to manage your products",
    ],
    color: "#d3f4e6",
    ink: "#0b0b0b",
  },
  {
    id: "app",
    name: "Web or mobile app",
    bestFor: "A system built around your work",
    from: true,
    ugx: 12_000_000,
    usd: 2900,
    gbp: 2280,
    time: "6 weeks or more",
    includes: [
      "Planning before any code",
      "Accounts and secure sign-in",
      "Payments and AI where they help",
      "Web, Android and iPhone",
    ],
    color: "#04392b",
    ink: "#ffffff",
  },
  {
    id: "makeover",
    name: "Website makeover",
    bestFor: "A site that needs a fresh start",
    from: true,
    ugx: 1_500_000,
    usd: 360,
    gbp: 285,
    time: "1 to 3 weeks",
    includes: [
      "A review of speed, Google and design",
      "A modern look",
      "Speed and security repairs",
      "New features where needed",
    ],
    color: "#8fe0c0",
    ink: "#0b0b0b",
  },
  {
    id: "care",
    name: "Monthly care",
    bestFor: "Keeping a finished site healthy",
    monthly: true,
    ugx: 790_000,
    usd: 190,
    gbp: 150,
    time: "Billed monthly",
    includes: [
      "Updates and security repairs",
      "Backups and uptime monitoring",
      "Text and picture changes",
      "Priority support",
    ],
    color: "#2b312f",
    ink: "#ffffff",
  },
]

const n = (v: number) => v.toLocaleString("en-US")

export const ugx = (p: Package) => `UGX ${n(p.ugx)}`
export const usd = (p: Package) => `$${n(p.usd)}`
export const gbp = (p: Package) => `£${n(p.gbp)}`
