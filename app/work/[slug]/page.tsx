import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"

import { PROJECTS, getProject } from "@/data/projects"
import { pageMeta } from "@/lib/site"
import urcart from "@/public/work/urcart-wordmark.png"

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
  return p.screen
    ? {
        ...meta,
        openGraph: {
          ...meta.openGraph,
          images: [
            {
              url: p.screen.src,
              width: p.screen.width,
              height: p.screen.height,
              alt: p.title,
            },
          ],
        },
      }
    : meta
}

export default async function ProjectPage({ params }: Props) {
  const p = getProject((await params).slug)
  if (!p) notFound()
  const next = PROJECTS[(PROJECTS.indexOf(p) + 1) % PROJECTS.length]

  return (
    <article>
      <div className="case" style={{ background: p.color, color: p.ink }}>
        <h1>{p.title}</h1>
        <div className="case-line">
          <p>{p.tagline}</p>
          {p.live ? (
            <a
              className="btn"
              style={{ background: p.ink, color: p.color }}
              href={p.live}
            >
              Visit site
            </a>
          ) : (
            <b>Preview</b>
          )}
        </div>
        <div className="case-pics">
          {p.screen ? (
            <Image
              src={p.screen}
              alt={`${p.title} on a computer`}
              sizes="(max-width: 860px) 95vw, 75vw"
              preload
            />
          ) : (
            <Image
              className="mark"
              src={urcart}
              alt={`${p.title} logo`}
              sizes="60vw"
              preload
            />
          )}
          {p.phone && (
            <Image
              src={p.phone}
              alt={`${p.title} on a phone`}
              sizes="(max-width: 860px) 45vw, 22vw"
            />
          )}
        </div>
      </div>

      <section className="story">
        <p className="lead">{p.summary}</p>
        <div className="story-facts">
          <div>
            <h2>My part</h2>
            <p>{p.roleDetail}</p>
            {p.context && <p>Made with {p.context}.</p>}
            {p.extraLink && (
              <p>
                <a href={p.extraLink.url}>{p.extraLink.label}</a>
              </p>
            )}
          </div>
          <div>
            <h2>Highlights</h2>
            <ul>
              {p.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Built with</h2>
            <ul>
              {p.stack.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <Link
        className="next"
        href={`/work/${next.slug}`}
        style={{ background: next.color, color: next.ink }}
      >
        <span>Next project</span>
        <b className="display">{next.title}</b>
      </Link>
    </article>
  )
}
