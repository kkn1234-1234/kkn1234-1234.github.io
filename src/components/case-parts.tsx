import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

/** Heading on the left, content on the right. Every long page uses this rhythm. */
export function CaseSection({
  id,
  heading,
  children,
  wide = false,
}: {
  id?: string;
  heading: string;
  children: ReactNode;
  wide?: boolean;
}) {
  return (
    <section
      id={id}
      className="shell grid grid-cols-1 gap-x-[clamp(2rem,5vw,6rem)] gap-y-6 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]"
    >
      <h2 className="title-lg max-w-[16ch]">{heading}</h2>
      <div className={wide ? "min-w-0" : "max-w-[68ch] min-w-0"}>{children}</div>
    </section>
  );
}

export function CaseHeader({
  back,
  name,
  headline,
  summary,
  children,
}: {
  back: { href: string; label: string };
  name: string;
  headline: string;
  summary: string;
  children?: ReactNode;
}) {
  return (
    <header className="shell pt-6 pb-12">
      <Link href={back.href} className="inline-flex min-h-11 items-center gap-2 text-muted hover:text-ink">
        <ArrowLeft size={18} aria-hidden="true" />
        {back.label}
      </Link>
      <h1 className="mt-6">
        <span className="block text-lg font-semibold text-accent">{name}</span>
        <span className="title-xl mt-3 block max-w-[24ch]">{headline}</span>
      </h1>
      <p className="lead mt-6 max-w-[62ch]">{summary}</p>
      {children}
    </header>
  );
}

export function FactRow({ facts }: { facts: { label: string; value: string }[] }) {
  return (
    <dl className="grid gap-x-10 gap-y-5 border-t border-line pt-6 sm:grid-cols-2 lg:grid-cols-4">
      {facts.map((fact) => (
        <div key={fact.label}>
          <dt className="text-sm text-faint">{fact.label}</dt>
          <dd className="mt-1 max-w-[36ch]">{fact.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function PlainList({ items }: { items: readonly string[] }) {
  return (
    <ul className="border-t border-line">
      {items.map((item) => (
        <li key={item} className="border-b border-line py-4">
          {item}
        </li>
      ))}
    </ul>
  );
}

export function NextPage({ href, label, title }: { href: string; label: string; title: string }) {
  return (
    <nav aria-label="Next" className="border-t border-line">
      <Link href={href} className="group shell block py-12">
        <span className="text-muted">{label}</span>
        <span className="title-lg mt-2 block max-w-[24ch] decoration-1 underline-offset-8 group-hover:underline">
          {title}
        </span>
      </Link>
    </nav>
  );
}
