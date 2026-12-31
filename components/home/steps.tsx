import type { ReactNode } from "react"

import { Bars, HEX, HOLE } from "@/components/site/logo"

const STEPS: [string, string, string, string, ReactNode][] = [
  [
    "Plan",
    "We agree the pages, the content and the price.",
    "#ffffff",
    "#0b0b0b",
    <g key="plan" strokeDasharray="11 11">
      <path d={HEX} />
      <path d="M293 18V435M110 103L475 338M475 103L110 338" />
    </g>,
  ],
  [
    "Design",
    "You see every screen and approve it before I build.",
    "#d3f4e6",
    "#0b0b0b",
    <g key="design">
      <path d={HEX} />
      <path d={HOLE} />
      <Bars />
    </g>,
  ],
  [
    "Build",
    "I write the code and share a working preview.",
    "#04392b",
    "#ffffff",
    <g key="build">
      <path d={`${HEX} ${HOLE}`} fill="currentColor" fillRule="evenodd" />
      <Bars />
    </g>,
  ],
  [
    "Launch",
    "I check speed, phones and Google, then publish.",
    "#00a372",
    "#0b0b0b",
    <g key="launch" fill="currentColor" fillRule="evenodd" stroke="none">
      <path d={`${HEX} ${HOLE}`} />
      <Bars />
    </g>,
  ],
]

/** How a project runs. Noah's mark is built up over the four steps. */
export function Steps() {
  return (
    <section className="steps">
      <h2>How I work</h2>
      <ol>
        {STEPS.map(([name, text, c, t, art]) => (
          <li key={name} style={{ background: c, color: t }}>
            <svg
              viewBox="100 8 385 437"
              aria-hidden
              fill="none"
              stroke="currentColor"
              strokeWidth="4"
              strokeLinejoin="round"
            >
              {art}
            </svg>
            <h3>{name}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
