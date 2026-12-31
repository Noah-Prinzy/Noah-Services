/** The shapes of Noah's mark: a hexagon around a split cube, traced from his logo. */
export const HEX = "M293 18 L475 103 L475 338 L293 435 L110 338 L110 103 Z"
export const HOLE = "M293 72 L430 148 L430 300 L293 380 L155 300 L155 148 Z"

export function Bars() {
  return (
    <>
      <path d="M170 140 L215 170 L215 285 L170 310 Z" />
      <path d="M288 82 L425 150 L380 178 L288 135 Z" />
      <path d="M288 368 L425 300 L380 275 L288 318 Z" />
    </>
  )
}

export function LogoMark() {
  return (
    <svg
      viewBox="100 12 385 430"
      aria-hidden
      fill="currentColor"
      fillRule="evenodd"
    >
      <path d={`${HEX} ${HOLE}`} />
      <Bars />
    </svg>
  )
}
