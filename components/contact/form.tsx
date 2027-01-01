"use client"

import { useState } from "react"

import { CHANNELS, enquiry, whatsappLink } from "@/data/contact"
import { PACKAGES } from "@/data/packages"
import { save, useSaved } from "@/hooks/use-saved"

const TIMES = ["As soon as possible", "This month", "No rush"]

/** Writes the WhatsApp message while the visitor answers. Nothing is sent or stored by the site. */
export function ContactForm() {
  const saved = useSaved()
  const [when, setWhen] = useState(TIMES[1])
  const [purpose, setPurpose] = useState("")
  const [person, setPerson] = useState("")
  const message = enquiry({
    plan: saved.plan,
    currency: saved.currency,
    business: saved.name,
    person,
    when,
    purpose,
  })

  return (
    <div className="bd">
      <div>
        <fieldset>
          <legend>What is it?</legend>
          <div className="ch">
            {PACKAGES.map((p) => (
              <button
                key={p.id}
                aria-pressed={saved.plan === p.id}
                onClick={() => save({ plan: p.id })}
              >
                {p.name}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend>When do you need it?</legend>
          <div className="ch">
            {TIMES.map((t) => (
              <button
                key={t}
                aria-pressed={when === t}
                onClick={() => setWhen(t)}
              >
                {t}
              </button>
            ))}
          </div>
        </fieldset>
        <label htmlFor="purpose">What is it for?</label>
        <textarea
          id="purpose"
          rows={3}
          placeholder="A bakery that takes cake orders"
          value={purpose}
          onChange={(e) => setPurpose(e.target.value)}
        />
        <label htmlFor="person">Your name</label>
        <input
          id="person"
          autoComplete="name"
          value={person}
          onChange={(e) => setPerson(e.target.value)}
        />
        <label htmlFor="business">Your business name</label>
        <input
          id="business"
          maxLength={26}
          autoComplete="organization"
          value={saved.name}
          onChange={(e) => save({ name: e.target.value })}
        />
      </div>
      <div className="msg">
        <h2>Your message</h2>
        <blockquote id="out">{message}</blockquote>
        <a className="btn e" id="wa" href={whatsappLink(message)}>
          Send on WhatsApp
        </a>
        <div className="ways">
          {CHANNELS.filter((c) => c.id !== "whatsapp").map((c) => (
            <a key={c.id} href={c.href}>
              <b>{c.label}</b>
              <span>{c.value}</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}
