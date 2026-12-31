"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import { LogoMark } from "@/components/site/logo"
import { PROJECT_CHAT } from "@/data/contact"

const LINKS = [
  { href: "/work", label: "Work" },
  { href: "/packages", label: "Packages" },
  { href: "/about", label: "About me" },
]

export type Tone = { ink: string; button: string; buttonInk: string }
const DEFAULT: Tone = {
  ink: "#0b0b0b",
  button: "#0b0b0b",
  buttonInk: "#ffffff",
}

/** Lies over the first section of every page and takes that section's colours. */
export function Header({ tones }: { tones: Record<string, Tone> }) {
  const path = usePathname()
  const tone = tones[path] ?? DEFAULT
  const current = (href: string) =>
    path === href ? "page" : path.startsWith(`${href}/`) ? "true" : undefined

  return (
    <header className="nav" style={{ color: tone.ink }}>
      <Link className="brand" href="/">
        <LogoMark />
        Noah Devs
      </Link>
      <nav className="links" aria-label="Main">
        {LINKS.map((l) => (
          <Link key={l.href} href={l.href} aria-current={current(l.href)}>
            {l.label}
          </Link>
        ))}
      </nav>
      <button className="menu-button" popoverTarget="menu">
        Menu
      </button>
      <a
        className="btn"
        style={{ background: tone.button, color: tone.buttonInk }}
        href={PROJECT_CHAT}
      >
        Contact me
      </a>
      <nav id="menu" popover="auto" className="menu" aria-label="Phone menu">
        <button popoverTarget="menu" popoverTargetAction="hide">
          Close
        </button>
        {[
          { href: "/", label: "Home" },
          ...LINKS,
          { href: "/contact", label: "Contact" },
        ].map((l) => (
          <Link
            key={l.href}
            href={l.href}
            aria-current={path === l.href ? "page" : undefined}
            onClick={(e) =>
              e.currentTarget.closest<HTMLElement>("[popover]")?.hidePopover()
            }
          >
            {l.label}
          </Link>
        ))}
      </nav>
    </header>
  )
}
