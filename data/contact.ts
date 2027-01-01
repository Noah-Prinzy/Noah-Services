// Contact details and identity used across the site.
// Source: Noah, 2026-11-19 (Instagram verified the same day).

import {
  getPackage,
  price,
  type Currency,
  type PackageId,
} from "@/data/packages"

export const OWNER = {
  name: "Noah Devs",
  role: "Web and app developer",
} as const

/** Digits only, international format, for wa.me and tel: links. */
export const PHONE_E164 = "256784695549"

export const CONTACT = {
  phoneDisplay: "+256 784 695549",
  tel: `tel:+${PHONE_E164}`,
  whatsapp: `https://wa.me/${PHONE_E164}`,
  email: "noahdevsug@gmail.com",
  mailto: "mailto:noahdevsug@gmail.com",
  instagramHandle: "@noahdevsug",
  instagram: "https://www.instagram.com/noahdevsug/",
} as const

export type ContactChannel = {
  id: "whatsapp" | "call" | "email" | "instagram"
  label: string
  value: string
  href: string
}

export const CHANNELS: ContactChannel[] = [
  {
    id: "whatsapp",
    label: "WhatsApp",
    value: CONTACT.phoneDisplay,
    href: CONTACT.whatsapp,
  },
  {
    id: "call",
    label: "Call",
    value: CONTACT.phoneDisplay,
    href: CONTACT.tel,
  },
  {
    id: "email",
    label: "Email",
    value: CONTACT.email,
    href: CONTACT.mailto,
  },
  {
    id: "instagram",
    label: "Instagram",
    value: CONTACT.instagramHandle,
    href: CONTACT.instagram,
  },
]

/** Studio Noah co-founded with Shaun; linked from the About page. */
export const STUDIO = {
  name: "S&N Devs",
  url: "https://sn-devs.vercel.app",
} as const

/** Builds a pre-filled WhatsApp link with the message already written. */
export function whatsappLink(message: string): string {
  return `${CONTACT.whatsapp}?text=${encodeURIComponent(message)}`
}

/** The first message a visitor sends, with what the site already knows. */
export function enquiry(o: {
  plan: PackageId
  currency: Currency
  business: string
  person?: string
  when?: string
  purpose?: string
}) {
  const p = getPackage(o.plan)
  const business = o.business.trim()
  const person = o.person?.trim()
  const who = person
    ? `, I am ${person}${business && ` from ${business}`}`
    : business && `, I am from ${business}`
  const lines = [
    `Hello Noah${who}. I am interested in: ${p.name} (${p.from ? "from " : ""}${price(p, o.currency)}).`,
    o.when && `When: ${o.when.toLowerCase()}.`,
    o.purpose?.trim() && `It is for: ${o.purpose.trim()}`,
  ]
  return lines.filter(Boolean).join("\n")
}
