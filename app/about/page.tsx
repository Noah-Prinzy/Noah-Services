import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"

import { Closing } from "@/components/site/closing"
import { Title } from "@/components/site/title"
import { COURSES, DIPLOMA, EXPERIENCE, TOOLS } from "@/data/about"
import { OWNER, STUDIO } from "@/data/contact"
import { pageMeta } from "@/lib/site"

export const metadata: Metadata = pageMeta(
  "/about",
  "About me",
  "Noah Devs, web and app developer: experience, certificates and the tools behind the work."
)

export default function AboutPage() {
  return (
    <div className="page">
      <div className="pt">
        <Link className="lnk" href="/#about">
          Back
        </Link>
        <Title as="h1" text="You deal with one person from start to end" />
        <p className="lead">
          I am {OWNER.name}, a {OWNER.role.toLowerCase()} who also designs. I
          take a project from the first sketch to the finished site.
        </p>
      </div>

      <section className="ab">
        <Title text="Experience" />
        <ul>
          {EXPERIENCE.map((e) => (
            <li key={e.place}>
              <h3>
                {e.place === STUDIO.name ? (
                  <a href={STUDIO.url}>{e.place}</a>
                ) : (
                  e.place
                )}
              </h3>
              <p>
                <b>{e.role}</b> <span>{e.since}</span>
              </p>
              <p>{e.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="ab">
        <div>
          <Title text="Certificates" />
          <p>Issued in the name Noah Webalemukama.</p>
        </div>
        <div>
          <div className="ct">
            {COURSES.map((c) => (
              <figure key={c.name}>
                <h3>{c.name}</h3>
                <p>
                  {c.by}, {c.date}
                </p>
                <Image
                  src={c.image}
                  alt={`${c.by} certificate for ${c.name}, awarded to Noah Webalemukama`}
                  sizes="(max-width: 860px) 85vw, 32vw"
                />
              </figure>
            ))}
          </div>
          <div className="dp">
            <h3>{DIPLOMA.name}</h3>
            <p>
              {DIPLOMA.by}, {DIPLOMA.date}
            </p>
            <p>Distinction in {DIPLOMA.distinctions.join(", ")}.</p>
            <p>{DIPLOMA.also}</p>
          </div>
        </div>
      </section>

      <section className="ab">
        <Title text="Tools" />
        <dl>
          {TOOLS.map(([kind, list]) => (
            <div key={kind}>
              <dt>{kind}</dt>
              <dd>{list}</dd>
            </div>
          ))}
        </dl>
      </section>
      <Closing />
    </div>
  )
}
