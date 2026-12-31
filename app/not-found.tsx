import Link from "next/link"

export default function NotFound() {
  return (
    <div className="lost">
      <h1>Page not found</h1>
      <p>The address may have changed. The work and the packages are here.</p>
      <p>
        <Link className="btn" href="/work">
          See the work
        </Link>
        <Link className="btn" href="/packages">
          See packages and prices
        </Link>
      </p>
    </div>
  )
}
