import type { Metadata } from "next"
import Image from "next/image"

import { Closing } from "@/components/site/closing"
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
    <>
      <div className="me">
        <h1>
          Noah
          <br />
          Devs
        </h1>
        <p>
          I am a {OWNER.role.toLowerCase()} who also designs. I take a project
          from the first sketch to the finished site, so you deal with one
          person from start to end.
        </p>
      </div>

      <section className="career">
        <h2>Experience</h2>
        <ol>
          {EXPERIENCE.map((e) => (
            <li key={e.place}>
              <h3>
                {e.place === STUDIO.name ? (
                  <a href={STUDIO.url}>{e.place}</a>
                ) : (
                  e.place
                )}
              </h3>
              <div>
                <p className="f">{e.role}</p>
                <p>{e.text}</p>
              </div>
              <p className="since">{e.since}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="certs">
        <h2>Certificates</h2>
        <p>Issued in the name Noah Webalemukama.</p>
        <div>
          {COURSES.map((c) => (
            <article key={c.name}>
              <h3>{c.name}</h3>
              <Image
                src={c.image}
                alt={`${c.by} certificate for ${c.name}, awarded to Noah Webalemukama`}
                sizes="(max-width: 860px) 90vw, 45vw"
              />
              <p>
                {c.by}, {c.date}
              </p>
            </article>
          ))}
          <article className="diploma">
            <div>
              <h3>{DIPLOMA.name}</h3>
              <p>
                {DIPLOMA.by}, {DIPLOMA.date}
              </p>
              <p>{DIPLOMA.also}</p>
            </div>
            <div>
              <p>Distinction in</p>
              <ul>
                {DIPLOMA.distinctions.map((d) => (
                  <li className="display" key={d}>
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </div>
      </section>

      <section className="tools">
        <h2>What I work with</h2>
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
    </>
  )
}
