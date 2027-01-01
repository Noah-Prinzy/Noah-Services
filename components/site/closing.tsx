import Link from "next/link"

import { LogoMark } from "@/components/site/logo"
import { Title } from "@/components/site/title"

/** The end of every page but the first one. */
export function Closing() {
  return (
    <section className="end">
      <div>
        <Title text="Tell me about your project" />
        <p>I reply with a fixed quote.</p>
      </div>
      <Link className="btn e" href="/#start">
        Start a project
      </Link>
      <Link className="shelf" href="/" aria-label="Noah Devs, home">
        <LogoMark />
        <span>Noah Devs</span>
      </Link>
    </section>
  )
}
