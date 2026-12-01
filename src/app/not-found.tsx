import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found | TactileLens" };

export default function NotFound() {
  return (
    <section className="section" aria-labelledby="not-found-title">
      <div className="container narrow">
        <h1 id="not-found-title">Page not found</h1>
        <p>The page you are looking for doesn&apos;t exist or has moved.</p>
        <Link href="/" className="button button-blue">
          Go to the home page
        </Link>
      </div>
    </section>
  );
}
