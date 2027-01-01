import { price, type Currency, type Package } from "@/data/packages"

const DIGITS = [..."0123456789"]

/** A price that rolls into the next currency: digits turn, the other signs change. After "odometer" in Noah's component store. */
export function Price({ of, currency }: { of: Package; currency: Currency }) {
  const text = price(of, currency)
  const chars = [...text]
  return (
    <span className="price">
      <span className="sr-only">{text}</span>
      {chars.map((c, i) => {
        // Counted from the right, so a digit keeps its place when the length changes.
        const key = chars.length - i
        return DIGITS.includes(c) ? (
          <span key={key} aria-hidden className="reel">
            <b>{c}</b>
            <span style={{ transform: `translateY(${Number(c) * -1.2}em)` }}>
              {DIGITS.map((d) => (
                <i key={d}>{d}</i>
              ))}
            </span>
          </span>
        ) : (
          <span key={`${currency}-${key}`} aria-hidden className="in">
            {c}
          </span>
        )
      })}
    </span>
  )
}
