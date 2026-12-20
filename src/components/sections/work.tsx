import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { BillSplit } from "@/components/bill-split";
import { caseStudies, smallerBuilds } from "@/content/projects";

export function Work() {
  const [resqnet, tabmates] = caseStudies;

  return (
    <section id="work" aria-labelledby="work-title" className="border-t border-line py-[clamp(4.5rem,9vw,8.5rem)]">
      <div className="shell">
        <h2 id="work-title" className="title-xl">
          Selected work
        </h2>
      </div>

      <article className="mt-12 lg:mt-16">
        <div className="shell grid items-center gap-x-[clamp(2rem,5vw,6rem)] gap-y-9 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:overflow-visible">
          <div>
            <h3 className="text-accent">{resqnet.name}</h3>
            <p className="title-lg mt-2 max-w-[17ch]">{resqnet.headline}</p>
            <p className="mt-5 max-w-[48ch] text-muted">{resqnet.summary}</p>
            <p className="mt-4 text-[0.9375rem] text-faint">{resqnet.stack.slice(0, 6).join(", ")}</p>
            <CaseLinks slug={resqnet.slug} name={resqnet.name} repo={resqnet.repo} />
          </div>
          <Link href={`/work/${resqnet.slug}`} tabIndex={-1} aria-hidden="true" className="rise block lg:-mr-[clamp(1.25rem,4vw,4rem)]">
            <div className="shot lg:rounded-r-none lg:border-r-0">
              <Image src={resqnet.cover.src} alt="" sizes="(min-width: 64rem) 58vw, 92vw" quality={85} />
            </div>
          </Link>
        </div>

        <div className="shell mt-12">
          <dl className="grid border-t border-line md:grid-cols-3">
            {resqnet.evidence.map((item) => (
              <div
                key={item.value}
                className="flex items-baseline gap-5 border-line py-5 max-md:border-b md:pr-8 md:not-first:border-l md:not-first:pl-8"
              >
                <dt className="order-2 text-[0.9375rem] text-muted">{item.label}</dt>
                <dd className="title-lg">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </article>

      <article className="shell mt-20 grid items-center gap-x-[clamp(2rem,6vw,7rem)] gap-y-9 lg:mt-32 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <div className="lg:order-2">
          <h3 className="text-accent">{tabmates.name}</h3>
          <p className="title-lg mt-2 max-w-[17ch]">{tabmates.headline}</p>
          <p className="mt-5 max-w-[48ch] text-muted">{tabmates.summary}</p>
          <p className="mt-4 text-[0.9375rem] text-faint">{tabmates.stack.slice(0, 5).join(", ")}</p>
          <CaseLinks slug={tabmates.slug} name={tabmates.name} repo={tabmates.repo} />
        </div>
        <div>
          <p className="mb-4 text-[0.9375rem] text-muted">
            Four friends, one dinner, one cab. Tick who shared each bill.
          </p>
          <BillSplit />
        </div>
      </article>

      <div className="shell mt-20 lg:mt-32">
        <h3 className="title-md">Earlier builds</h3>
        <ul className="mt-5 border-t border-line">
          {smallerBuilds.map((build) => (
            <li key={build.name} className="border-b border-line">
              <a
                href={build.repo}
                className="group grid gap-x-8 gap-y-1 py-6 md:grid-cols-[minmax(0,3fr)_minmax(0,6fr)_minmax(0,3fr)]"
              >
                <span className="flex items-start gap-2 text-lg font-semibold">
                  {build.name}
                  <ArrowUpRight
                    size={18}
                    aria-hidden="true"
                    className="mt-1 text-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink"
                  />
                  <span className="sr-only">on GitHub</span>
                </span>
                <span className="text-muted">{build.description}</span>
                <span className="text-[0.9375rem] text-faint md:text-right">{build.stack}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function CaseLinks({ slug, name, repo }: { slug: string; name: string; repo: string }) {
  return (
    <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
      <Link href={`/work/${slug}`} className="button button-quiet group">
        Read the case study
        <span className="sr-only">: {name}</span>
        <ArrowRight size={18} aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5" />
      </Link>
      <a href={repo} className="link py-2">
        Source<span className="sr-only"> code for {name} on GitHub</span>
      </a>
    </div>
  );
}
