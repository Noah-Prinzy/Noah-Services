"use client"

import { useSyncExternalStore } from "react"

import type { Currency, PackageId } from "@/data/packages"
import type { SampleId } from "@/data/samples"

/** What a visitor chose, kept on their own device so every page knows it. */
export type Saved = {
  name: string
  kind: SampleId
  currency: Currency
  plan: PackageId
  project: string
  /** "on" when movement was turned on here although the device asks for less. */
  motion: "" | "on"
}

const KEY = "noah-devs"
const REDUCED = "(prefers-reduced-motion: reduce)"
const START: Saved = {
  name: "",
  kind: "cafe",
  currency: "ugx",
  plan: "business",
  project: "nine-coals",
  motion: "",
}

const listeners = new Set<() => void>()
let saved = START
let loaded = false

const apply = () =>
  document.documentElement.toggleAttribute("data-motion", saved.motion === "on")

export function getSaved(): Saved {
  if (!loaded) {
    loaded = true
    try {
      saved = { ...START, ...JSON.parse(localStorage.getItem(KEY) ?? "{}") }
    } catch {
      // Private mode: the choices last for this visit.
    }
    apply()
  }
  return saved
}

export function save(next: Partial<Saved>) {
  saved = { ...getSaved(), ...next }
  try {
    localStorage.setItem(KEY, JSON.stringify(saved))
  } catch {}
  apply()
  listeners.forEach((l) => l())
}

function subscribe(listener: () => void) {
  const media = matchMedia(REDUCED)
  listeners.add(listener)
  media.addEventListener("change", listener)
  return () => {
    listeners.delete(listener)
    media.removeEventListener("change", listener)
  }
}

/** True when nothing should move: asked by the device, and not overruled here. */
export const isCalm = () =>
  matchMedia(REDUCED).matches && getSaved().motion !== "on"

export const useSaved = () =>
  useSyncExternalStore(subscribe, getSaved, () => START)
export const useCalm = () =>
  useSyncExternalStore(subscribe, isCalm, () => false)
