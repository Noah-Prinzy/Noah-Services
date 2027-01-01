"use client"

import Image from "next/image"
import Link from "next/link"
import { useEffect, useLayoutEffect, useRef, useState } from "react"

import { BUILDS } from "@/components/home/builds"
import type { makeCube } from "@/components/home/world"
import { BARS, HEX, HOLE, LogoMark } from "@/components/site/logo"
import { Morph } from "@/components/site/morph"
import { Price } from "@/components/site/price"
import { Title } from "@/components/site/title"
import { CHANNELS, OWNER, enquiry, whatsappLink } from "@/data/contact"
import { PACKAGES, type Currency, type PackageId } from "@/data/packages"
import { PROJECTS, getProject } from "@/data/projects"
import { SAMPLES, SAMPLE_IDS } from "@/data/samples"
import { getSaved, isCalm, save, useCalm, useSaved } from "@/hooks/use-saved"
import { head, text } from "@/lib/fonts"
import { cn } from "@/lib/utils"

const SECTIONS = ["home", "prices", "work", "about", "start"]
const PLACES = ["cube", "name", "wall", "logo", "hello"].concat(
  PACKAGES.map((p) => `b-${p.id}`)
)
const CURRENCIES: Record<Currency, string> = {
  ugx: "shillings",
  usd: "dollars",
  gbp: "pounds",
}
const ORDER = Object.keys(CURRENCIES) as Currency[]
const after = (c: Currency) => ORDER[(ORDER.indexOf(c) + 1) % ORDER.length]
/** How long the prices stay in one currency, in milliseconds. */
const CURRENCY_TIME = 10_000

const useBrowserLayoutEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect

const place = (id: string) => {
  const r = document.getElementById(id)!.getBoundingClientRect()
  return { x: r.left + scrollX, y: r.top + scrollY, w: r.width, h: r.height }
}

/** The whole first page: five parts, and one cube that rebuilds itself for each. */
export function OnePage() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const page = useRef<HTMLDivElement>(null)
  const field = useRef<HTMLInputElement>(null)
  const cube = useRef<ReturnType<typeof makeCube>>(null)
  const measure = useRef<() => void>(null)
  const turn = useRef<{ start: number; last: number; far: number }>(null)
  const swipe = useRef<number>(null)

  const [state, setState] = useState<"loading" | "ready" | "flat">("loading")
  const [typing, setTyping] = useState(false)
  const [open, setOpen] = useState<PackageId[]>([])
  const [currency, setCurrency] = useState<Currency>("ugx")
  // A visitor who taps a price keeps the currency it changes to.
  const [held, setHeld] = useState(false)
  const saved = useSaved()
  const calm = useCalm()
  const project = getProject(saved.project) ?? PROJECTS[0]
  const sample = SAMPLES[saved.kind] ?? SAMPLES.cafe

  useEffect(() => {
    let gone = false
    let frame = 0
    let tops: [string, number][] = []

    // The part of the page on screen decides the shape of the cube.
    const tell = () => {
      const line = scrollY + innerHeight * 0.56
      let part = "home"
      for (const [id, top] of tops) if (top <= line) part = id
      const end = document.documentElement.scrollHeight - 4
      if (scrollY + innerHeight >= end) part = "start"
      cube.current?.shape(part)
    }
    const lay = () => {
      const root = document.documentElement
      const seen = Math.round(window.visualViewport?.height ?? innerHeight)
      page.current?.style.setProperty("--vh", `${seen}px`)
      tops = SECTIONS.map((id) => [id, place(id).y])
      cube.current?.layout(
        {
          left: innerWidth > 860,
          ...Object.fromEntries(PLACES.map((id) => [id, place(id)])),
        },
        root.clientWidth,
        innerHeight,
        root.scrollHeight
      )
      tell()
    }
    const later = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(lay)
    }
    measure.current = lay

    const boot = async () => {
      const fonts = {
        head: head.style.fontFamily,
        text: text.style.fontFamily,
      }
      const [{ makeCube }] = await Promise.all([
        import("@/components/home/world"),
        ...[
          `600 40px ${fonts.head}`,
          `600 40px ${fonts.text}`,
          `700 40px ${fonts.text}`,
        ].map((f) => document.fonts.load(f).catch(() => [])),
      ])
      if (gone || !canvas.current) return
      const { name, kind, project } = getSaved()
      const made = makeCube({
        canvas: canvas.current,
        packages: PACKAGES,
        projects: PROJECTS.map((p) => ({ ...p, screen: p.screen.src })),
        builds: BUILDS,
        samples: SAMPLES,
        logoPaths: [`${HEX} ${HOLE}`, ...BARS],
        fonts,
        calm: isCalm,
      })
      cube.current = made
      await made.dress(name, SAMPLES[kind] ? kind : "cafe")
      if (gone) return
      made.show(project)
      lay()
      made.spell(name)
      setState("ready")
    }
    boot().catch((e) => {
      if (gone) return
      console.error(e)
      cube.current?.destroy()
      cube.current = null
      setState("flat")
    })

    const size = new ResizeObserver(later)
    size.observe(page.current!)
    addEventListener("scroll", tell, { passive: true })
    addEventListener("resize", later)
    window.visualViewport?.addEventListener("resize", later)
    document.fonts.ready.then(() => !gone && later())
    return () => {
      gone = true
      cancelAnimationFrame(frame)
      size.disconnect()
      removeEventListener("scroll", tell)
      removeEventListener("resize", later)
      window.visualViewport?.removeEventListener("resize", later)
      cube.current?.destroy()
      cube.current = null
    }
  }, [])

  // The prices change to the next currency by themselves, only while they are on screen.
  useEffect(() => {
    if (held) return
    let timer = 0
    const eye = new IntersectionObserver(([e]) => {
      clearInterval(timer)
      if (e.isIntersecting)
        timer = window.setInterval(
          () => !document.hidden && setCurrency(after),
          CURRENCY_TIME
        )
    })
    eye.observe(document.querySelector("#prices .pk")!)
    return () => {
      clearInterval(timer)
      eye.disconnect()
    }
  }, [held])

  // While a name is typed the first screen shows only the cube and the letters.
  useBrowserLayoutEffect(() => {
    if (typing) scrollTo({ top: 0, behavior: "instant" })
    measure.current?.()
    cube.current?.typing(typing)
  }, [typing])

  const write = (name: string) => {
    const had = !!saved.name.trim()
    save({ name })
    cube.current?.spell(name)
    cube.current?.dress(name, saved.kind)
    if (!had && name.trim()) cube.current?.spin()
  }
  const nextKind = () => {
    const kind =
      SAMPLE_IDS[(SAMPLE_IDS.indexOf(saved.kind) + 1) % SAMPLE_IDS.length]
    const name = saved.name.trim() ? saved.name : "Amani"
    if (name !== saved.name) cube.current?.spell(name)
    save({ kind, name })
    cube.current?.dress(name, kind)
    cube.current?.spin()
  }
  const pick = (slug: string) => {
    if (slug === project.slug) return
    save({ project: slug })
    cube.current?.show(slug)
  }
  const move = () => {
    save({ motion: "on" })
    cube.current?.spin()
    cube.current?.spell("", true)
    cube.current?.spell(saved.name)
  }

  return (
    <div ref={page} className={cn("one", state, typing && "typing")}>
      <label className="sr-only" htmlFor="bz">
        Your business name
      </label>
      <input
        ref={field}
        id="bz"
        maxLength={26}
        autoComplete="organization"
        autoCapitalize="words"
        spellCheck={false}
        value={saved.name}
        onChange={(e) => write(e.target.value)}
        onFocus={(e) => {
          e.target.setSelectionRange(99, 99)
          setTyping(true)
        }}
        onBlur={() => setTyping(false)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === "Escape") e.currentTarget.blur()
        }}
      />
      <canvas ref={canvas} id="gl" aria-hidden />

      <section id="home">
        <div className="hi">
          <Title as="h1" text="See your business online, right now" />
          <div className="row">
            <label className="btn" htmlFor="bz">
              {saved.name.trim()
                ? "Change the name"
                : "Type your business name"}
            </label>
            <button
              className="kd"
              aria-label={`Change the kind of business. Now: ${sample.label}`}
              onClick={nextKind}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                aria-hidden
              >
                <path d="M4 9a8 8 0 0 1 14-3l2 2M20 3v5h-5M20 15a8 8 0 0 1-14 3l-2-2M4 21v-5h5" />
              </svg>
              <span>{sample.label}</span>
            </button>
          </div>
          {calm && (
            <button className="lnk" data-move onClick={move}>
              Turn movement on
            </button>
          )}
        </div>
        <div
          className="st"
          onPointerDown={(e) => {
            if (!cube.current) return
            turn.current = { start: e.clientX, last: e.clientX, far: 0 }
            e.currentTarget.setPointerCapture(e.pointerId)
            cube.current.grab()
          }}
          onPointerMove={(e) => {
            const t = turn.current
            if (!t) return
            cube.current?.drag(e.clientX - t.last, e.timeStamp)
            t.last = e.clientX
            t.far = Math.max(t.far, Math.abs(e.clientX - t.start))
          }}
          onPointerUp={() => {
            const t = turn.current
            if (!t) return
            turn.current = null
            cube.current?.drop()
            if (t.far < 6) field.current?.focus({ preventScroll: true })
          }}
          onPointerCancel={() => {
            turn.current = null
            cube.current?.drop()
          }}
        >
          <div id="cube">
            <LogoMark />
          </div>
          <div id="name" />
        </div>
        <div className="shelf">
          <LogoMark />
          <span>{OWNER.name}</span>
        </div>
      </section>

      <section id="prices">
        <div className="hd">
          <Title text="Plan Prices" />
        </div>
        <div className="pk">
          {PACKAGES.map((p) => {
            const shown = open.includes(p.id)
            return (
              <article key={p.id} className={shown ? "open" : undefined}>
                <div className="b" id={`b-${p.id}`} />
                <div>
                  <h3>{p.name}</h3>
                  <button
                    className="pr"
                    onClick={() => {
                      setHeld(true)
                      setCurrency(after(currency))
                    }}
                  >
                    {p.from && <small>from </small>}
                    <Price of={p} currency={currency} />
                    <span className="sr-only">
                      , show in {CURRENCIES[after(currency)]}
                    </span>
                  </button>
                  <p className="tm">
                    {p.monthly ? p.time : `Ready in ${p.time}`}
                  </p>
                  <button
                    className="more"
                    aria-expanded={shown}
                    aria-label={`${shown ? "Close" : "What is included"}: ${p.name}`}
                    onClick={() =>
                      setOpen(
                        shown
                          ? open.filter((id) => id !== p.id)
                          : [...open, p.id]
                      )
                    }
                  >
                    {shown ? "Close" : "What is included"}
                  </button>
                </div>
                <ul className="inc">
                  {p.includes.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
                <a
                  className="lnk ask"
                  href="#start"
                  data-ask={p.id}
                  aria-label={`Ask for this: ${p.name}`}
                  onClick={() => save({ plan: p.id, currency })}
                >
                  Ask for this
                </a>
              </article>
            )
          })}
        </div>
      </section>

      <section id="work">
        <div
          id="wall"
          onPointerDown={(e) => {
            swipe.current = e.clientX
            e.currentTarget.setPointerCapture(e.pointerId)
          }}
          onPointerUp={(e) => {
            if (swipe.current === null) return
            const d = e.clientX - swipe.current
            swipe.current = null
            if (Math.abs(d) < 8) document.getElementById("made")?.click()
            else if (Math.abs(d) > 40) {
              const i = PROJECTS.indexOf(project) + (d < 0 ? 1 : -1)
              pick(PROJECTS[(i + PROJECTS.length) % PROJECTS.length].slug)
            }
          }}
          onPointerCancel={() => {
            swipe.current = null
          }}
        >
          <Image
            src={project.screen}
            alt=""
            sizes="(max-width: 860px) 95vw, 60vw"
            draggable={false}
          />
        </div>
        <div className="wl">
          <Title text="Work" />
          <div className="ls">
            {PROJECTS.map((p) => (
              <button
                key={p.slug}
                data-show={p.slug}
                aria-pressed={p === project}
                onClick={() => pick(p.slug)}
              >
                {p.title}
              </button>
            ))}
          </div>
          <div className="now" aria-live="polite">
            <Morph key={project.slug} text={project.tagline} words />
            <div className="row">
              <Link className="lnk" id="made" href={`/work/${project.slug}`}>
                How it was made
              </Link>
              {project.live ? (
                <a className="lnk" href={project.live}>
                  Visit site
                </a>
              ) : (
                <span className="pv">Preview</span>
              )}
            </div>
          </div>
        </div>
      </section>

      <section id="about">
        <div>
          <Title text="One person, from start to end" />
          <p className="lead">
            I am {OWNER.name}. I design, build and launch it myself.
          </p>
          <Link className="lnk" href="/about">
            Read about me
          </Link>
        </div>
        <div id="logo">
          <LogoMark />
        </div>
      </section>

      <section id="start">
        <div id="hello" />
        <Title text="Tell me about your project" />
        <p className="lead">I reply with a fixed quote.</p>
        <div className="row">
          <a
            className="btn"
            id="wa0"
            href={whatsappLink(
              enquiry({
                plan: saved.plan,
                currency: saved.currency,
                business: saved.name,
              })
            )}
          >
            Message me on WhatsApp
          </a>
          <Link className="lnk" href="/contact">
            Write the details
          </Link>
        </div>
        <div className="ft">
          {CHANNELS.filter((c) => c.id !== "whatsapp").map((c) => (
            <a key={c.id} href={c.href}>
              {c.label}
            </a>
          ))}
        </div>
        <a
          className="shelf"
          href="#home"
          aria-label={`${OWNER.name}, back to the top`}
        >
          <LogoMark />
          <span>{OWNER.name}</span>
        </a>
      </section>
    </div>
  )
}
