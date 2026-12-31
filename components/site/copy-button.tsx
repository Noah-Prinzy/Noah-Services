"use client"

import { useState } from "react"

export function CopyButton({ value, label }: { value: string; label: string }) {
  const [state, setState] = useState("Copy")
  return (
    <button
      aria-label={`Copy ${label}`}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value)
          setState("Copied")
        } catch {
          setState("Not copied")
        }
        setTimeout(() => setState("Copy"), 2000)
      }}
    >
      <span role="status">{state}</span>
    </button>
  )
}
