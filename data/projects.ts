// The six featured projects, in display order. Facts come from Noah and each
// project's README. A project without `live` is shown with its screenshot, as a preview.

import type { StaticImageData } from "next/image"

import nineCoals from "@/public/work/nine-coals.webp"
import nineCoalsPhone from "@/public/work/nine-coals-phone.webp"
import pearl from "@/public/work/pearl-ai.webp"
import phronesis from "@/public/work/phronesis.webp"
import phronesisPhone from "@/public/work/phronesis-phone.webp"
import shamba from "@/public/work/shamba-ai.webp"
import shambaPhone from "@/public/work/shamba-ai-phone.webp"
import zuula from "@/public/work/zuula.webp"
import zuulaPhone from "@/public/work/zuula-phone.webp"

export type Project = {
  slug: string
  title: string
  /** One line for cards. */
  tagline: string
  summary: string
  role: string
  /** What Noah personally did. */
  roleDetail: string
  /** Set when it was not a personal project. */
  context?: string
  year: number
  stack: string[]
  highlights: string[]
  live?: string
  extraLink?: { url: string; label: string }
  /** The project's own colours: ground and text. */
  color: string
  ink: string
  screen?: StaticImageData
  phone?: StaticImageData
}

export const PROJECTS: Project[] = [
  {
    slug: "nine-coals",
    title: "Nine Coals",
    tagline: "A restaurant website with animation led by scrolling",
    summary:
      "Nine Coals is a website for an open-fire restaurant, built around motion. Smooth scrolling and scroll-led animation carry the mood of the kitchen from the first screen to the booking.",
    role: "Sole developer",
    roleDetail: "I designed and built the site from start to finish.",
    year: 2026,
    stack: ["Next.js", "GSAP", "Motion", "Lenis", "Tailwind CSS"],
    highlights: [
      "Animation that follows the scroll",
      "Smooth scrolling on every page",
      "Made for phones and computers",
    ],
    live: "https://saastemp-zeta.vercel.app",
    color: "#170d08",
    ink: "#ff9a5c",
    screen: nineCoals,
    phone: nineCoalsPhone,
  },
  {
    slug: "shamba-ai",
    title: "Shamba AI",
    tagline: "Market prices, farming advice and a marketplace",
    summary:
      "Shamba AI gives crop, livestock and fish farmers market prices, advice, diagnosis from a photo and a marketplace, in English, Luganda and Swahili.",
    role: "Project lead",
    roleDetail: "I led the project and the team that built it.",
    context: "Victoria University, Centre for Intelligent Technologies",
    year: 2026,
    stack: ["Next.js", "Firebase", "Mistral AI", "Cloudflare Workers"],
    highlights: [
      "Advice from AI, and diagnosis from a photo",
      "Sign-in with a phone number",
      "Three languages: English, Luganda and Swahili",
    ],
    color: "#d9efe2",
    ink: "#0c3b2a",
    screen: shamba,
    phone: shambaPhone,
  },
  {
    slug: "zuula",
    title: "Zuula",
    tagline: "A fact-checking service for news, photos and claims",
    summary:
      "Zuula checks news and social posts against trusted sources and marks what looks false or misleading. People send a claim and receive a clear verdict with its evidence.",
    role: "Sole developer",
    roleDetail:
      "I designed and built the website, the system behind it and the AI checking service.",
    context: "Victoria University, Centre for Intelligent Technologies",
    year: 2026,
    stack: ["Next.js", "TypeScript", "Python", "Supabase", "Docker"],
    highlights: [
      "Verdicts that show their evidence",
      "A review area for experts",
      "Website, system and AI service built as one product",
    ],
    live: "https://zuula.vercel.app",
    color: "#c00c35",
    ink: "#ffffff",
    screen: zuula,
    phone: zuulaPhone,
  },
  {
    slug: "pearl-ai",
    title: "Pearl AI",
    tagline: "A travel guide and trip planner",
    summary:
      "Pearl AI helps travellers discover places and events, ask questions and plan a trip in one product that adapts to the question, the place and the time.",
    role: "Product planning",
    roleDetail:
      "I was part of the planning team, and contributed to the product idea and the interface.",
    context: "Victoria University",
    year: 2026,
    stack: ["Next.js", "Expo", "Convex", "shadcn/ui", "OpenAI"],
    highlights: [
      "A travel assistant that answers any question",
      "A trip planner that remembers your preferences",
      "One product for web and phones",
    ],
    color: "#e8dcc3",
    ink: "#2b3416",
    screen: pearl,
  },
  {
    slug: "phronesis",
    title: "Phronesis",
    tagline: "An AI assistant for drivers and garages",
    summary:
      "Phronesis understands your car and talks you through a problem as it happens. A driver app and a garage app share one system for bookings, payments, messages and alerts.",
    role: "Sole developer",
    roleDetail:
      "I built the web and phone apps, the system behind them and the AI service.",
    year: 2026,
    stack: ["Next.js", "Expo", "Hono", "PostgreSQL", "FastAPI", "R"],
    highlights: [
      "Speaks with the driver in real time",
      "Apps for drivers and for garages",
      "Bookings, payments, messages and alerts",
    ],
    live: "https://phronesis-app.mwanyi.workers.dev",
    extraLink: {
      url: "https://phronesis-presentation.vercel.app",
      label: "See the product presentation",
    },
    color: "#0c1413",
    ink: "#8fe3c4",
    screen: phronesis,
    phone: phronesisPhone,
  },
  {
    slug: "urcart",
    title: "UrCart 2.0",
    tagline: "Two shops that share one basket and one checkout",
    summary:
      "UrCart sells electronics and Carry Crush sells bags. The two shops share one system and one basket, so a single order can hold products from both.",
    role: "Sole developer",
    roleDetail:
      "I designed both brands and built the shops and the system behind them.",
    year: 2026,
    stack: ["Angular", "NestJS", "Prisma", "PostgreSQL", "Docker"],
    highlights: [
      "Two branded shops on one catalogue",
      "One account, basket and order history",
      "The logo switches between the shops",
    ],
    color: "#0d100f",
    ink: "#f5b942",
  },
]

/** The home page shows the projects that have screens. */
export const FEATURED = PROJECTS.filter((p) => p.screen)

export function getProject(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug)
}
