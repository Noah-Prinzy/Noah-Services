import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"

import { Closing } from "@/components/site/closing"
import { PROJECTS } from "@/data/projects"
import { pageMeta } from "@/lib/site"
import urcart from "@/public/work/urcart-wordmark.png"

export const metadata: Metadata = pageMeta(
  "/work",
  "Work",
  "Six projects by Noah Devs: websites, web apps, online shops and AI products."
)

export default function WorkPage() {
  return (
    <>
      <div className="wall">
        <h1>Work</h1>
        <ul>
          {PROJECTS.map((p, i) => {
            // The narrow tiles show the phone screen, so nothing is cut off.
            const tall = [1, 2].includes(i % 4) && p.phone
            return (
              <li key={p.slug} style={{ background: p.color, color: p.ink }}>
                <Link href={`/work/${p.slug}`}>
                  <div className="pic">
                    <Image
                      src={tall || p.screen || urcart}
                      className={tall ? "tall" : p.screen ? undefined : "mark"}
                      alt=""
                      sizes="(max-width: 860px) 95vw, 60vw"
                    />
                  </div>
                  <h2>{p.title}</h2>
                  <p>{p.tagline}</p>
                </Link>
                {p.live ? (
                  <a href={p.live} aria-label={`Visit the ${p.title} site`}>
                    Visit site
                  </a>
                ) : (
                  <b>Preview</b>
                )}
              </li>
            )
          })}
        </ul>
      </div>
      <Closing />
    </>
  )
}
