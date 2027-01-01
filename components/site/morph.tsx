import type { CSSProperties } from "react"

/** A short text that turns into the next one, letter by letter or word by word. */
export function Morph({ text, words }: { text: string; words?: boolean }) {
  const parts = words ? text.split(/(?<= )/) : [...text]
  return (
    <span className="morph">
      <span className="sr-only">{text}</span>
      {parts.map((part, i) => (
        <i
          key={`${text}-${i}`}
          aria-hidden
          style={{ "--n": words ? i * 2 : i } as CSSProperties}
        >
          {part}
        </i>
      ))}
    </span>
  )
}
