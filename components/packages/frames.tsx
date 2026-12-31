import type { ReactNode } from "react"

/** Rounded rectangle with continuous corners. Geometry from Magic UI's iPhone. */
function corner(x: number, y: number, w: number, h: number, r: number) {
  const R = x + w
  const B = y + h
  const [a, b, c, d, e, f, g] = [
    1.5287, 1.0885, 0.8684, 0.6315, 0.3728, 0.1691, 0.0749,
  ].map((v) => v * r)
  return `M${x + a} ${y}H${R - a}C${R - b} ${y} ${R - c} ${y} ${R - d} ${y + g}C${R - e} ${y + f} ${R - f} ${y + e} ${R - g} ${y + d}C${R} ${y + c} ${R} ${y + b} ${R} ${y + a}V${B - a}C${R} ${B - b} ${R} ${B - c} ${R - g} ${B - d}C${R - f} ${B - e} ${R - e} ${B - f} ${R - d} ${B - g}C${R - c} ${B} ${R - b} ${B} ${R - a} ${B}H${x + a}C${x + b} ${B} ${x + c} ${B} ${x + d} ${B - g}C${x + e} ${B - f} ${x + f} ${B - e} ${x + g} ${B - d}C${x} ${B - c} ${x} ${B - b} ${x} ${B - a}V${y + a}C${x} ${y + b} ${x} ${y + c} ${x + g} ${y + d}C${x + f} ${y + e} ${x + e} ${y + f} ${x + d} ${y + g}C${x + c} ${y} ${x + b} ${y} ${x + a} ${y}Z`
}
const EDGE = corner(2.5, 1.5, 431, 901, 76) + corner(11, 10, 414, 884, 67.5)
const RIM = corner(7, 6, 422, 892, 71.5) + corner(17, 15, 402, 874, 62)

export function Phone({ children }: { children: ReactNode }) {
  return (
    <div className="phone">
      <div className="scr">{children}</div>
      <svg viewBox="0 0 436 904" aria-hidden>
        <path fillRule="evenodd" fill="#8d8a89" d={EDGE} />
        <path fillRule="evenodd" fill="#0b0808" d={RIM} />
        <rect x="158" y="28" width="120" height="34" rx="17" fill="#0b0808" />
      </svg>
    </div>
  )
}

export function Browser({
  address,
  children,
}: {
  address: string
  children: ReactNode
}) {
  return (
    <div className="safari">
      <div className="top">
        <i />
        <i />
        <i />
        <span>{address}</span>
      </div>
      <div className="scr">{children}</div>
    </div>
  )
}
