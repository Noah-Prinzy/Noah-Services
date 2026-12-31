import Image from "next/image"
import Link from "next/link"

import { Cube } from "@/components/home/cube"
import { Steps } from "@/components/home/steps"
import { Closing } from "@/components/site/closing"
import { OWNER } from "@/data/contact"
import { FEATURED, getProject } from "@/data/projects"

const KINDS = [
  { name: "Websites", slugs: ["nine-coals"] },
  { name: "Web apps", slugs: ["zuula", "phronesis"] },
  { name: "AI products", slugs: ["shamba-ai", "pearl-ai"] },
]

export default function HomePage() {
  return (
    <>
      <div className="hero">
        <div className="in">
          <div>
            <h1>
              Websites,
              <br />
              shops
              <br />
              and apps
              <br />
              by Noah
            </h1>
            <p>
              I am {OWNER.name}, a web and app developer. I handle design, code
              and launch.
            </p>
            <Link className="btn" href="/packages">
              See packages and prices
            </Link>
          </div>
          <Cube />
        </div>
      </div>

      <section className="work">
        <h2>Selected work</h2>
        <div className="pile">
          {FEATURED.map((p, i) => (
            <article
              key={p.slug}
              className="project"
              style={
                {
                  "--i": i,
                  "--c": p.color,
                  "--t": p.ink,
                } as React.CSSProperties
              }
            >
              <header>
                <h3>
                  <Link href={`/work/${p.slug}`}>{p.title}</Link>
                </h3>
                <span>{p.role}</span>
                {p.live ? (
                  <a href={p.live} aria-label={`Visit the ${p.title} site`}>
                    Visit site
                  </a>
                ) : (
                  <b>Preview</b>
                )}
              </header>
              <div className="bd">
                <p>{p.tagline}</p>
                <Image
                  className="w"
                  src={p.screen!}
                  alt={`${p.title} on a computer`}
                  sizes="(max-width: 860px) 95vw, 55vw"
                />
                {p.phone && (
                  <Image
                    className="m"
                    src={p.phone}
                    alt={`${p.title} on a phone`}
                    sizes="(max-width: 860px) 40vw, 18vw"
                  />
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="skills">
        <h2>One developer, from sketch to launch</h2>
        <ul>
          {KINDS.map((k) => (
            <li key={k.name}>
              <h3>{k.name}</h3>
              <div className="sm">
                {k.slugs.map((s) => (
                  <Image
                    key={s}
                    src={getProject(s)!.screen!}
                    alt=""
                    sizes="(max-width: 860px) 95vw, 20vw"
                  />
                ))}
              </div>
            </li>
          ))}
        </ul>
      </section>

      <Steps />
      <Closing />
    </>
  )
}
