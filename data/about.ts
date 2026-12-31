// The About page. Facts come from Noah's CV and certificates, read on 2026-12-31.
// The school certificates are described only: their scans show a date of birth and a
// student number. The course certificates are cropped above the teacher's signature.

import java from "@/public/certificates/java.webp"
import python from "@/public/certificates/python.webp"

export const EXPERIENCE = [
  {
    place: "Victoria University",
    role: "Software engineer, Artificial Intelligence Department",
    since: "From July 2026",
    text: "My current position. I design and build AI products with the department, including Zuula, a fact-checking service, and Shamba AI, a farming assistant in three languages.",
  },
  {
    place: "Synan",
    role: "Frontend engineer",
    since: "From November 2026",
    text: "The guest app and the control centre of a platform that manages entry at live events.",
  },
  {
    place: "S&N Devs",
    role: "Co-founder, design and engineering",
    since: "From November 2026",
    text: "A web studio for websites, apps and online shops. I lead engineering and built its own website and store.",
  },
] as const

export const COURSES = [
  {
    name: "Python programming",
    by: "CompuScholar",
    date: "January 2026",
    image: python,
  },
  {
    name: "Java programming",
    by: "CompuScholar",
    date: "April 2025",
    image: java,
  },
] as const

export const DIPLOMA = {
  name: "Intermediate and Advanced Combined Certificate",
  by: "International Certificate of Christian Education (ICCE)",
  date: "November 2026",
  distinctions: [
    "Web design",
    "Python programming",
    "Java programming",
    "Unity game programming",
  ],
  also: "Also held: the ICCE General Certificate (2024) and ICDL digital literacy, levels I and II.",
} as const

export const TOOLS = [
  [
    "Design",
    "Interface design, brand and logo design, design systems, motion, accessibility",
  ],
  ["Websites", "Next.js, React, TypeScript, Tailwind CSS, Angular, Vue"],
  [
    "Systems",
    "Node.js, NestJS, FastAPI, PostgreSQL, Supabase, Firebase, Mobile Money",
  ],
  ["Phone apps", "Expo, Kotlin"],
  ["AI", "Python, R, Mistral, Gemini, answers from your own documents, speech"],
] as const
