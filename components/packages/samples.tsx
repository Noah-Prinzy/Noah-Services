import Image, { type StaticImageData } from "next/image"
import type { CSSProperties } from "react"

import { Browser, Phone } from "@/components/packages/frames"
import type { PackageId } from "@/data/packages"
import bag from "@/public/samples/bag.webp"
import bag2 from "@/public/samples/bag2.webp"
import bag3 from "@/public/samples/bag3.webp"
import barber from "@/public/samples/barber.webp"
import barber2 from "@/public/samples/barber2.webp"
import cup from "@/public/samples/cup.webp"
import dress from "@/public/samples/dress.webp"
import dress2 from "@/public/samples/dress2.webp"
import lodge from "@/public/samples/lodge.webp"
import pool from "@/public/samples/pool.webp"
import pour from "@/public/samples/pour.webp"
import ride from "@/public/samples/ride.webp"
import ride2 from "@/public/samples/ride2.webp"

// Invented sample sites, one per package, that carry the visitor's own business name.

const POSTER = "var(--font-head)"
const SERIF = "var(--font-sample)"

type Sample = {
  wide: StaticImageData
  tall: StaticImageData
  font: string
  line: string
  button: string
}

const SAMPLES: Record<PackageId, Sample> = {
  one: {
    wide: cup,
    tall: pour,
    font: POSTER,
    line: "Fresh roast, out this Friday",
    button: "Order a bag",
  },
  business: {
    wide: lodge,
    tall: pool,
    font: SERIF,
    line: "A quiet lodge above the lake",
    button: "Book a stay",
  },
  shop: {
    wide: bag,
    tall: bag,
    font: SERIF,
    line: "Leather bags, cut and sewn by hand",
    button: "Pay with Mobile Money",
  },
  app: {
    wide: ride,
    tall: ride2,
    font: POSTER,
    line: "Every order on one screen",
    button: "Track a rider",
  },
  makeover: {
    wide: barber2,
    tall: barber,
    font: POSTER,
    line: "Sharp cuts, no waiting",
    button: "Book a chair",
  },
  care: {
    wide: dress2,
    tall: dress,
    font: SERIF,
    line: "Kept fast, safe and up to date",
    button: "See this month",
  },
}

function Photo({
  src,
  phone,
  ...rest
}: {
  src: StaticImageData
  phone?: boolean
  className?: string
  style?: CSSProperties
}) {
  return (
    <Image
      src={src}
      alt=""
      sizes={
        phone
          ? "(max-width: 1100px) 22vw, 14vw"
          : "(max-width: 1100px) 90vw, 55vw"
      }
      {...rest}
    />
  )
}

const row: CSSProperties = { display: "flex", justifyContent: "space-between" }

function Wide({ id, name }: { id: PackageId; name: string }) {
  const { wide, font, line, button } = SAMPLES[id]

  if (id === "shop")
    return (
      <div className="sample" style={{ background: "#f4c6bb" }}>
        <div className="c">
          <div className="m">
            <b>{name}</b>
            <span>Bags</span>
            <span>Belts</span>
            <span>Cart (2)</span>
          </div>
          <p
            className="t"
            style={{
              fontFamily: font,
              fontSize: "5.2cqw",
              margin: "2.6cqw 12cqw 2.6cqw 0",
            }}
          >
            {line}
          </p>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3,1fr)",
              gap: "1.8cqw",
              paddingRight: "9cqw",
            }}
          >
            {(
              [
                [bag, "City bag", "240,000"],
                [bag2, "Day pack", "310,000"],
                [bag3, "Tote", "280,000"],
              ] as const
            ).map(([src, product, price]) => (
              <div key={product}>
                <Photo
                  src={src}
                  style={{ height: "22cqw", borderRadius: "1.2cqw" }}
                />
                <b>{product}</b>
                <br />
                UGX {price}
              </div>
            ))}
          </div>
        </div>
      </div>
    )

  if (id === "app")
    return (
      <div
        className="sample"
        style={{
          background: "#fff",
          display: "grid",
          gridTemplateColumns: "44% 1fr",
        }}
      >
        <div style={{ position: "relative", color: "#fff" }}>
          <Photo
            src={wide}
            style={{ height: "100%", objectPosition: "52% 60%" }}
          />
          <p
            className="t"
            style={{
              position: "absolute",
              left: "3cqw",
              top: "3cqw",
              right: "2cqw",
              fontFamily: font,
              fontSize: "5cqw",
            }}
          >
            {line}
          </p>
        </div>
        <div style={{ padding: "3cqw 16cqw 3cqw 3cqw" }}>
          <b>{name}</b>
          {["On the way", "Packing", "Delivered", "Delivered", "Delivered"].map(
            (state, i) => (
              <div
                key={i}
                style={{
                  ...row,
                  padding: "2.1cqw 0",
                  borderBottom: "1px solid #ddd",
                }}
              >
                <b>Order {214 - i}</b>
                <span>{state}</span>
              </div>
            )
          )}
        </div>
      </div>
    )

  if (id === "makeover")
    return (
      <div className="sample" style={{ color: "#fff" }}>
        <Photo src={wide} className="f" style={{ objectPosition: "50% 40%" }} />
        <div
          className="c"
          style={{ paddingLeft: "54cqw", background: "#0004" }}
        >
          <b style={{ fontSize: "2.2cqw" }}>{name}</b>
          <p
            className="t"
            style={{
              fontFamily: font,
              fontSize: "7cqw",
              margin: "auto 0 2.4cqw",
            }}
          >
            {line}
          </p>
          <span className="k">{button}</span>
        </div>
        <div className="oldnew">
          <div className="old">
            <div style={{ width: "46cqw" }}>
              <div
                style={{
                  background: "#00f",
                  color: "#ff0",
                  textAlign: "center",
                  padding: "1cqw",
                  fontSize: "3cqw",
                }}
              >
                Welcome to {name}
              </div>
              <p
                style={{
                  color: "#00e",
                  textDecoration: "underline",
                  padding: "1cqw 0",
                }}
              >
                Home | About Us | Gallery | Contact
              </p>
              <Photo
                src={barber}
                style={{
                  width: "22cqw",
                  height: "20cqw",
                  filter: "contrast(.8) saturate(.4)",
                  float: "left",
                  marginRight: "2cqw",
                }}
              />
              <p>
                We are a barber shop. We cut hair. Click here to see our price
                list.
              </p>
              <p style={{ clear: "both", paddingTop: "2cqw" }}>
                Best viewed on a computer.
              </p>
            </div>
          </div>
        </div>
      </div>
    )

  if (id === "care")
    return (
      <div
        className="sample"
        style={{
          background: "#fff5d6",
          display: "grid",
          gridTemplateColumns: "36% 1fr",
        }}
      >
        <Photo
          src={wide}
          style={{ height: "100%", objectPosition: "50% 20%" }}
        />
        <div style={{ padding: "4cqw" }}>
          <b>{name}</b>
          <p
            className="t"
            style={{ fontFamily: font, fontSize: "6cqw", margin: "2.4cqw 0" }}
          >
            This month
          </p>
          {[
            ["Updates installed", "6"],
            ["Backups made", "30"],
            ["Pages changed", "4"],
            ["Time online", "All month"],
          ].map(([what, count]) => (
            <div
              key={what}
              style={{
                ...row,
                borderTop: "1px solid #0003",
                padding: "1.7cqw 0",
                fontSize: "2.1cqw",
              }}
            >
              <span>{what}</span>
              <b>{count}</b>
            </div>
          ))}
        </div>
      </div>
    )

  return (
    <div className="sample" style={{ color: "#fff" }}>
      <Photo src={wide} className="f" />
      <div
        className="c"
        style={{ background: "linear-gradient(#0006,#0000 40%,#0007)" }}
      >
        <div className="m">
          <b>{name}</b>
          {id === "business" &&
            ["Rooms", "Dining", "Journal", "Contact"].map((x) => (
              <span key={x}>{x}</span>
            ))}
        </div>
        <p
          className="t"
          style={{ fontFamily: font, margin: "auto 20cqw 2.4cqw 0" }}
        >
          {line}
        </p>
        <span className="k">{button}</span>
      </div>
    </div>
  )
}

function Tall({ id, name }: { id: PackageId; name: string }) {
  const { tall, font, line, button } = SAMPLES[id]
  return (
    <div className="sample" style={{ color: "#fff" }}>
      <Photo
        src={tall}
        phone
        className="f"
        style={id === "shop" ? { objectPosition: "50% 100%" } : undefined}
      />
      <div
        className="c"
        style={{ background: "linear-gradient(#0007,#0000 45%,#000b)" }}
      >
        <div className="m">
          <b>{name}</b>
        </div>
        <p className="t" style={{ fontFamily: font, margin: "auto 0 5cqw" }}>
          {line}
        </p>
        <span className="k">{button}</span>
      </div>
    </div>
  )
}

export function SampleSite({ id, name }: { id: PackageId; name: string }) {
  const address = `${name.toLowerCase().replace(/[^a-z0-9]/g, "") || "yourname"}.com`
  return (
    <div
      className="duo"
      role="img"
      aria-label={`A sample site for ${name}, on a computer and a phone`}
    >
      <div aria-hidden>
        <Browser address={address}>
          <Wide id={id} name={name} />
        </Browser>
        <Phone>
          <Tall id={id} name={name} />
        </Phone>
      </div>
    </div>
  )
}
