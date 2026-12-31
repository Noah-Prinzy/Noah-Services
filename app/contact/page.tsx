import type { Metadata } from "next"

import { CopyButton } from "@/components/site/copy-button"
import { CHANNELS } from "@/data/contact"
import { pageMeta } from "@/lib/site"

export const metadata: Metadata = pageMeta(
  "/contact",
  "Contact",
  "Contact Noah Devs on WhatsApp, by phone, by email or on Instagram for a fixed quote."
)

export default function ContactPage() {
  return (
    <div className="reach">
      <h1>Tell me what you need</h1>
      <p>
        WhatsApp is quickest. Describe the project and your budget, and I will
        reply with a fixed quote.
      </p>
      <ul>
        {CHANNELS.map((c) => (
          <li key={c.id}>
            <a href={c.href}>
              <b className="display">{c.label}</b>
              <span>{c.value}</span>
            </a>
            {c.copy && (
              <CopyButton value={c.copy} label={`${c.label}: ${c.value}`} />
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}
