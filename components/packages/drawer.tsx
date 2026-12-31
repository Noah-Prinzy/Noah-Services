"use client"

import { useRef, useState, type CSSProperties, type KeyboardEvent } from "react"

import { SampleSite } from "@/components/packages/samples"
import { whatsappLink } from "@/data/contact"
import {
  PACKAGES,
  gbp,
  ugx,
  usd,
  type Package,
  type PackageId,
} from "@/data/packages"

const paint = (p: Package) =>
  ({ "--c": p.color, "--t": p.ink }) as CSSProperties
const purpose = (p: Package) =>
  `For ${p.bestFor[0].toLowerCase()}${p.bestFor.slice(1)}`
const from = (p: Package) => (p.from ? "from " : "")

function Includes({ p }: { p: Package }) {
  return (
    <ul className="includes">
      {p.includes.map((x) => (
        <li key={x}>{x}</li>
      ))}
    </ul>
  )
}

function Request({ p, business }: { p: Package; business: string }) {
  return (
    <a
      className={p.ink === "#ffffff" ? "btn e" : "btn"}
      href={whatsappLink(
        `Hello Noah, I am interested in the ${p.name} package for ${business || "my business"}.`
      )}
    >
      Request this package
    </a>
  )
}

/** One drawer, six folders: tabs on a computer, a pile of folders on a phone. */
export function Drawer({ initial }: { initial?: string }) {
  const known = PACKAGES.find((p) => p.id === initial)?.id
  const [open, setOpen] = useState<PackageId>(known ?? "business")
  const [folder, setFolder] = useState<PackageId | null>(known ?? "business")
  const [typed, setTyped] = useState("")
  const tabs = useRef<HTMLDivElement>(null)

  const business = typed.trim()
  const name = business || "Amani & Co"
  const p = PACKAGES.find((x) => x.id === open)!

  const pick = (id: PackageId) => {
    setOpen(id)
    setFolder(id)
  }
  const onKey = (e: KeyboardEvent) => {
    const i = PACKAGES.findIndex((x) => x.id === open)
    const last = PACKAGES.length - 1
    const to = {
      ArrowRight: i === last ? 0 : i + 1,
      ArrowLeft: i === 0 ? last : i - 1,
      Home: 0,
      End: last,
    }[e.key]
    if (to === undefined) return
    e.preventDefault()
    pick(PACKAGES[to].id)
    tabs.current?.querySelectorAll<HTMLElement>("[role=tab]")[to].focus()
  }

  return (
    <>
      <div className="drawer">
        <div className="drawer-head">
          <h1>Open a package</h1>
          <div>
            <label htmlFor="business">Your business name</label>
            <input
              className="name"
              id="business"
              maxLength={22}
              autoComplete="organization"
              placeholder="Amani & Co"
              value={typed}
              onChange={(e) => setTyped(e.target.value)}
            />
          </div>
        </div>

        <div
          className="tabs"
          role="tablist"
          aria-label="Packages"
          ref={tabs}
          onKeyDown={onKey}
        >
          {PACKAGES.map((x) => (
            <button
              key={x.id}
              role="tab"
              id={`tab-${x.id}`}
              aria-controls="open-folder"
              aria-selected={x.id === open}
              tabIndex={x.id === open ? 0 : -1}
              style={paint(x)}
              onClick={() => pick(x.id)}
            >
              <b className="display">{x.name}</b>
              <span>
                {from(x)}
                {ugx(x)}
              </span>
            </button>
          ))}
        </div>
        <div
          className="open"
          id="open-folder"
          role="tabpanel"
          aria-labelledby={`tab-${open}`}
          style={paint(p)}
        >
          <div>
            <p className="f">{purpose(p)}</p>
            <p className={`display price ${p.from ? "fr" : ""}`}>
              {p.from && <small>from </small>}
              {ugx(p)}
            </p>
            <dl className="facts">
              <div>
                <dt>Dollars</dt>
                <dd>{usd(p)}</dd>
              </div>
              <div>
                <dt>Pounds</dt>
                <dd>{gbp(p)}</dd>
              </div>
              <div>
                <dt>{p.monthly ? "Payment" : "Ready in"}</dt>
                <dd>{p.time}</dd>
              </div>
            </dl>
            <Includes p={p} />
            <Request p={p} business={business} />
          </div>
          <div className="out" key={p.id}>
            <SampleSite id={p.id} name={name} />
          </div>
        </div>

        <div className="stack">
          {PACKAGES.map((x, i) => {
            const on = folder === x.id
            return (
              <div
                key={x.id}
                className={on ? "folder on" : "folder"}
                style={{ ...paint(x), "--n": i } as CSSProperties}
              >
                <span className="folder-time">{x.time}</span>
                <h2>
                  <button
                    aria-expanded={on}
                    aria-controls={`folder-${x.id}`}
                    onClick={() => setFolder(on ? null : x.id)}
                  >
                    {x.name}
                    <span className="folder-prices">
                      <span>
                        {from(x)}
                        {ugx(x)}
                      </span>
                      <span>{usd(x)}</span>
                      <span>{gbp(x)}</span>
                    </span>
                  </button>
                </h2>
                <div className="more" id={`folder-${x.id}`}>
                  <div>
                    <div className="pad">
                      <SampleSite id={x.id} name={name} />
                      <p className="f">{purpose(x)}</p>
                      <Includes p={x} />
                      <Request p={x} business={business} />
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      <section className="compare">
        <h2>Compare all six</h2>
        <table>
          <thead>
            <tr>
              <th scope="col">Package</th>
              <th scope="col">Best for</th>
              <th scope="col">Shillings</th>
              <th scope="col">Dollars</th>
              <th scope="col">Pounds</th>
              <th scope="col">Time</th>
              <td />
            </tr>
          </thead>
          <tbody>
            {PACKAGES.map((x) => (
              <tr key={x.id}>
                <th scope="row">{x.name}</th>
                <td>{x.bestFor}</td>
                <td>
                  {from(x)}
                  {ugx(x)}
                </td>
                <td>{usd(x)}</td>
                <td>{gbp(x)}</td>
                <td>{x.time}</td>
                <td>
                  <button
                    aria-label={`Open ${x.name}`}
                    onClick={() => {
                      pick(x.id)
                      scrollTo({ top: 0 })
                    }}
                  >
                    Open
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="note">
          Sample sites and photos. Dollar and pound prices are rounded.
        </p>
      </section>
    </>
  )
}
