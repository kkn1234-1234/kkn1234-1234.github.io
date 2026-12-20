import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="shell py-[clamp(5rem,14vw,11rem)]">
      <h1 className="title-xl max-w-[16ch]">There’s no page at this address</h1>
      <p className="lead mt-6 max-w-[48ch] text-muted">
        The link may be old or mistyped. Everything is reachable from the home page.
      </p>
      <Link href="/" className="button button-primary mt-8">
        Go to the home page
      </Link>
    </section>
  );
}
