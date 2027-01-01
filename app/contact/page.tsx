import type { Metadata } from "next"
import Link from "next/link"

import { ContactForm } from "@/components/contact/form"
import { Title } from "@/components/site/title"
import { pageMeta } from "@/lib/site"

export const metadata: Metadata = pageMeta(
  "/contact",
  "Contact",
  "Contact Noah Devs on WhatsApp, by phone, by email or on Instagram for a fixed quote."
)

export default function ContactPage() {
  return (
    <div className="page">
      <div className="pt">
        <Link className="lnk" href="/#start">
          Back
        </Link>
        <Title as="h1" text="Tell me what you need" />
      </div>
      <ContactForm />
    </div>
  )
}
