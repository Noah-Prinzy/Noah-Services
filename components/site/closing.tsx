import { PROJECT_CHAT } from "@/data/contact"

/** The last section of every page but Contact. */
export function Closing() {
  return (
    <section className="end">
      <h2>Let us discuss your project</h2>
      <a className="btn e" href={PROJECT_CHAT}>
        Contact me
      </a>
    </section>
  )
}
