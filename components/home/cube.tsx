"use client"

import Image from "next/image"
import { useEffect, useRef, useState } from "react"

import { LogoMark } from "@/components/site/logo"
import nineCoals from "@/public/work/nine-coals-phone.webp"
import pearl from "@/public/work/pearl-ai.webp"
import phronesis from "@/public/work/phronesis-phone.webp"
import shamba from "@/public/work/shamba-ai-phone.webp"
import zuula from "@/public/work/zuula-phone.webp"

const REST = -35.26 // the tilt at which a cube's outline is the logo's hexagon
const SPEED = 0.12

/** The logo's hexagon as a cube of real projects. Turns slowly; drag to turn it. */
export function Cube() {
  const box = useRef<HTMLDivElement>(null)
  const cube = useRef<HTMLDivElement>(null)
  const s = useRef({
    x: REST,
    y: -45,
    v: 0,
    drag: null as null | [number, number],
  })
  const [playing, setPlaying] = useState(true)
  const [touched, setTouched] = useState(false)

  useEffect(() => {
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches
    const rest = playing && !calm ? SPEED : 0
    const c = s.current
    let id = 0
    const loop = () => {
      if (!cube.current) return
      if (!c.drag) {
        c.v = calm ? 0 : c.v + (rest - c.v) * 0.03
        c.y += c.v
        c.x += (REST - c.x) * 0.04
      }
      cube.current.style.transform = `rotateX(${c.x}deg) rotateY(${c.y}deg)`
      id = requestAnimationFrame(loop)
    }
    // Rests while it is off the screen.
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(id)
      if (e.isIntersecting) loop()
    })
    io.observe(box.current!)
    return () => {
      io.disconnect()
      cancelAnimationFrame(id)
    }
  }, [playing])

  const drop = () => {
    s.current.drag = null
  }

  return (
    <div className="cube-wrap">
      <div
        ref={box}
        className="box"
        role="img"
        aria-label="A cube showing screens from Noah's projects"
        onPointerDown={(e) => {
          s.current.drag = [e.clientX, e.clientY]
          e.currentTarget.setPointerCapture(e.pointerId)
        }}
        onPointerMove={(e) => {
          const c = s.current
          if (!c.drag) return
          c.v = (e.clientX - c.drag[0]) * 0.45
          c.y += c.v
          c.x = Math.max(-80, Math.min(60, c.x - (e.clientY - c.drag[1]) * 0.4))
          c.drag = [e.clientX, e.clientY]
          setTouched(true)
        }}
        onPointerUp={drop}
        onPointerCancel={drop}
      >
        <div className="cube" ref={cube}>
          {[nineCoals, zuula, phronesis, shamba].map((src) => (
            <div key={src.src}>
              <Image
                src={src}
                alt=""
                sizes="28vw"
                draggable={false}
                loading="eager"
              />
            </div>
          ))}
          <div>
            <LogoMark />
          </div>
          <div>
            <Image src={pearl} alt="" sizes="45vw" draggable={false} />
          </div>
        </div>
      </div>
      <p className="tip">
        <span className={touched ? "off" : ""}>Drag to turn</span>
        <button onClick={() => setPlaying(!playing)}>
          {playing ? "Pause" : "Play"}
        </button>
      </p>
    </div>
  )
}
