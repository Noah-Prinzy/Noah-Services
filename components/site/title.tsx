"use client"

import { useEffect, useRef, type CSSProperties } from "react"

/**
 * A title whose letters land one by one, like the blocks, when it is reached.
 * After "rise-title" in Noah's component store. Without script or movement it is complete.
 */
export function Title({
  text,
  as: Tag = "h2",
}: {
  text: string
  as?: "h1" | "h2"
}) {
  const ref = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    if (Tag === "h1") return
    const eye = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      e.target.classList.add("lands")
      eye.disconnect()
    })
    eye.observe(ref.current!)
    return () => eye.disconnect()
  }, [Tag])

  const words = text.split(" ")
  return (
    // The first title of a page lands from the stylesheet, before any script runs.
    <Tag ref={ref} className={Tag === "h1" ? "title lands" : "title"}>
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {words.map((word, w) => {
          const before = words.slice(0, w).join("").length
          return [
            w > 0 && " ",
            <span key={w} className="word">
              {[...word].map((letter, i) => (
                <i
                  key={i}
                  style={
                    {
                      "--n": before + i,
                      "--r": ((before + i) % 5) * 9 - 18,
                    } as CSSProperties
                  }
                >
                  {letter}
                </i>
              ))}
            </span>,
          ]
        })}
      </span>
    </Tag>
  )
}
