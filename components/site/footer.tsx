import Link from "next/link"

import { CHANNELS, OWNER, STUDIO } from "@/data/contact"

export function Footer() {
  return (
    <footer className="foot">
      <p>
        {OWNER.name}, {OWNER.role.toLowerCase()} and co-founder of{" "}
        <a href={STUDIO.url}>{STUDIO.name}</a>
      </p>
      <nav aria-label="Footer">
        <Link href="/work">Work</Link>
        <Link href="/packages">Packages</Link>
        <Link href="/about">About me</Link>
        <Link href="/contact">Contact</Link>
        {CHANNELS.filter((c) => c.id !== "call").map((c) => (
          <a key={c.id} href={c.href}>
            {c.label}
          </a>
        ))}
      </nav>
    </footer>
  )
}
