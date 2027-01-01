import {
  Big_Shoulders_Stencil,
  Caprasimo,
  Grenze_Gotisch,
  Instrument_Sans,
  Rozha_One,
  Shrikhand,
} from "next/font/google"

export const head = Grenze_Gotisch({
  weight: "600",
  subsets: ["latin"],
  variable: "--font-head",
})
export const text = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-text",
})

// The lettering of the sample businesses on the cube. Fetched only when shown.
export const shrikhand = Shrikhand({
  weight: "400",
  subsets: ["latin"],
  preload: false,
})
export const rozha = Rozha_One({
  weight: "400",
  subsets: ["latin"],
  preload: false,
})
export const stencil = Big_Shoulders_Stencil({
  weight: "700",
  subsets: ["latin"],
  // next/font has no measurements to fit a fallback to this one.
  adjustFontFallback: false,
  preload: false,
})
export const caprasimo = Caprasimo({
  weight: "400",
  subsets: ["latin"],
  preload: false,
})
