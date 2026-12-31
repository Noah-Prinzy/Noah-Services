import type { Metadata } from "next"

import { Drawer } from "@/components/packages/drawer"
import { Closing } from "@/components/site/closing"
import { pageMeta } from "@/lib/site"

export const metadata: Metadata = pageMeta(
  "/packages",
  "Packages and prices",
  "One-page websites, business websites, online shops, apps, makeovers and monthly care, with prices in shillings, dollars and pounds."
)

export default async function PackagesPage({
  searchParams,
}: {
  searchParams: Promise<{ plan?: string }>
}) {
  return (
    <>
      <Drawer initial={(await searchParams).plan} />
      <Closing />
    </>
  )
}
