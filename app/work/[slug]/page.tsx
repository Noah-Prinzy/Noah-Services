import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"

import { Closing } from "@/components/site/closing"
import { Title } from "@/components/site/title"
import { PROJECTS, getProject } from "@/data/projects"
import { pageMeta } from "@/lib/site"

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProject((await params).slug)
  if (!p) return {}
  const meta = pageMeta(
    `/work/${p.slug}`,
    p.title,
    `${p.tagline}. ${p.roleDetail}`
  )
  const { src, width, height } = p.screen
  return {
    ...meta,
    openGraph: {
      ...meta.openGraph,
      images: [{ url: src, width, height, alt: p.title }],
    },
  }
}

export default async function ProjectPage({ params }: Props) {
  const p = getProject((await params).slug)
  if (!p) notFound()
  const next = PROJECTS[(PROJECTS.indexOf(p) + 1) % PROJECTS.length]

  return (
    <article className="page">
      <div className="pt">
        <Link className="lnk" href="/#work">
          Back
        </Link>
        <div className="pj">
          <Title as="h1" text={p.title} />
          <div>
            <p className="lead">{p.tagline}</p>
            {p.live && (
              <a className="lnk" href={p.live}>
                Visit site
              </a>
            )}
          </div>
        </div>
      </div>
      <div
        className={p.phone ? "shot" : "shot one-pic"}
        style={{ background: p.color }}
      >
        <Image
          src={p.screen}
          alt={`${p.title} on a computer`}
          sizes="(max-width: 860px) 95vw, 75vw"
          preload
        />
        {p.phone && (
          <Image
            src={p.phone}
            alt={`${p.title} on a phone`}
            sizes="(max-width: 860px) 30vw, 22vw"
          />
        )}
      </div>

      <section className="sec">
        <p className="lead">{p.summary}</p>
        <div className="fx">
          <div>
            <h2>My part</h2>
            <p>{p.roleDetail}</p>
            {p.context && <p>Made with {p.context}.</p>}
            {p.extraLink && (
              <a className="lnk" href={p.extraLink.url}>
                {p.extraLink.label}
              </a>
            )}
          </div>
          <div>
            <h2>What it does</h2>
            <ul>
              {p.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Built with</h2>
            <p>{p.stack.join(", ")}</p>
          </div>
        </div>
      </section>

      <Link className="nx" href={`/work/${next.slug}`}>
        <span>Next project</span>
        <b>{next.title}</b>
      </Link>
      <Closing />
    </article>
  )
}
