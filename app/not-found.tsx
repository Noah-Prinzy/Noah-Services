import Link from "next/link"
import { Title } from "@/components/site/title"

export default function NotFound() {
  return (
    <div className="lost">
      <Title as="h1" text="Page not found" />
      <p className="lead">
        The address may have changed. Everything is on the first page.
      </p>
      <Link className="btn e" href="/">
        Go to the first page
      </Link>
    </div>
  )
}
