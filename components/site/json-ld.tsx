import { CONTACT, OWNER, PHONE_E164 } from "@/data/contact"
import { PACKAGES } from "@/data/packages"
import { SITE_URL } from "@/lib/site"

/** Structured data for search engines. `<` is escaped so no text can close the tag. */
export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#noah`,
        name: OWNER.name,
        jobTitle: OWNER.role,
        url: `${SITE_URL}/about`,
        sameAs: [CONTACT.instagram],
      },
      {
        "@type": "ProfessionalService",
        "@id": `${SITE_URL}/#business`,
        name: "Noah Devs",
        url: SITE_URL,
        image: `${SITE_URL}/opengraph-image.png`,
        description:
          "Websites, online shops, web and mobile apps, designed and built by one developer.",
        founder: { "@id": `${SITE_URL}/#noah` },
        telephone: `+${PHONE_E164}`,
        email: CONTACT.email,
        currenciesAccepted: "UGX, USD, GBP",
        makesOffer: PACKAGES.map((p) => ({
          "@type": "Offer",
          priceSpecification: {
            "@type": "PriceSpecification",
            priceCurrency: "UGX",
            [p.from ? "minPrice" : "price"]: p.ugx,
          },
          itemOffered: { "@type": "Service", name: p.name },
        })),
      },
    ],
  }
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  )
}
