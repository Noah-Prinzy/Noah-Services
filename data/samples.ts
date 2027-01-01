// The sample businesses a visitor can put their own name on. Photographs: CREDITS.md.

import { caprasimo, rozha, shrikhand, stencil } from "@/lib/fonts"

export type Sample = {
  label: string
  /** Two photographs in public/samples. */
  photos: [string, string]
  line: string
  button: string
  /** What the phone screen on top of the cube says. */
  alert: string
  alertButton: string
  /** Words on the shop side: the corner link and the button under each photograph. */
  shop: [string, string]
  font: string
  color: string
  ink: string
}

export const SAMPLES = {
  cafe: {
    label: "Café or restaurant",
    photos: ["/samples/cup.webp", "/samples/pour.webp"],
    line: "Fresh coffee, all day long",
    button: "Book a table",
    alert: "Order ahead, skip the queue",
    alertButton: "Order now",
    shop: ["Basket", "Add"],
    font: shrikhand.style.fontFamily,
    color: "#ff5a1f",
    ink: "#0b0b0b",
  },
  shop: {
    label: "Shop",
    photos: ["/samples/dress.webp", "/samples/bag.webp"],
    line: "New pieces every Friday",
    button: "Shop now",
    alert: "Your order is on its way",
    alertButton: "Track it",
    shop: ["Basket", "Add"],
    font: rozha.style.fontFamily,
    color: "#0b0b0b",
    ink: "#ffffff",
  },
  salon: {
    label: "Salon or barber",
    photos: ["/samples/barber.webp", "/samples/barber2.webp"],
    line: "Sharp cuts, no waiting",
    button: "Book a chair",
    alert: "Your chair is free at 3:30",
    alertButton: "Book it",
    shop: ["Services", "Book"],
    font: stencil.style.fontFamily,
    color: "#ffd21f",
    ink: "#0b0b0b",
  },
  hotel: {
    label: "Hotel or lodge",
    photos: ["/samples/lodge.webp", "/samples/pool.webp"],
    line: "A quiet stay above the lake",
    button: "Check dates",
    alert: "Your room is ready",
    alertButton: "Open the door",
    shop: ["Rooms", "Book"],
    font: rozha.style.fontFamily,
    color: "#f4e3c4",
    ink: "#0b0b0b",
  },
  travel: {
    label: "Transport",
    photos: ["/samples/ride.webp", "/samples/ride2.webp"],
    line: "A ride at your door",
    button: "Get a ride",
    alert: "Your driver is 2 minutes away",
    alertButton: "Follow",
    shop: ["Trips", "Choose"],
    font: caprasimo.style.fontFamily,
    color: "#2be08f",
    ink: "#0b0b0b",
  },
} satisfies Record<string, Sample>

export type SampleId = keyof typeof SAMPLES
export const SAMPLE_IDS = Object.keys(SAMPLES) as SampleId[]
