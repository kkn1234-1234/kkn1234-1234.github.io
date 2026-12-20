import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { BillSplit } from "@/components/bill-split";
import { CaseHeader, CaseSection, FactRow, NextPage, PlainList } from "@/components/case-parts";
import { ResqnetArchitecture, TabmatesArchitecture } from "@/components/diagrams";
import { JsonLd } from "@/components/json-ld";
import { ResultTable } from "@/components/result-table";
import { ShotFigure } from "@/components/shot-figure";
import { caseStudies, type Block, type CaseStudy } from "@/content/projects";
import tabmatesDashboard from "@/assets/tabmates-dashboard.png";
import { site, socialImage } from "@/content/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const study = caseStudies.find((item) => item.slug === slug);
  if (!study) return {};
  const title = `${study.name} case study`;
  return {
    title,
    description: study.summary,
    alternates: { canonical: `/work/${slug}` },
    openGraph: {
      type: "article",
      siteName: site.name,
      title: `${study.name}: ${study.headline}`,
      description: study.summary,
      url: `/work/${slug}`,
      images: [socialImage],
    },
  };
}

export default async function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const index = caseStudies.findIndex((item) => item.slug === slug);
  const study = caseStudies[index];
  if (!study) notFound();
  const next = caseStudies[(index + 1) % caseStudies.length];

  return (
    <article>
      <JsonLd
        data={{
          "@type": "SoftwareSourceCode",
          name: study.name,
          description: study.summary,
          codeRepository: study.repo,
          programmingLanguage: study.stack,
          author: { "@type": "Person", name: site.name, url: site.url },
        }}
      />
      <CaseHeader
        back={{ href: "/#work", label: "Back to projects" }}
        name={study.name}
        headline={study.headline}
        summary={study.contribution}
      >
        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
          <a href={study.repo} className="button button-primary">
            View source on GitHub
          </a>
          <a href="#how-it-works" className="link py-2">
            How it works
          </a>
        </div>
      </CaseHeader>

      <div className="shell">
        <ShotFigure shot={study.cover} sizes="(min-width: 82.5rem) 1240px, 92vw" lead />
      </div>

      <div className="pt-[clamp(3.5rem,6vw,5.5rem)]">
        <Decision decision={study.decision} />
        {study.evidence.length > 0 && <Evidence items={study.evidence} />}
        <div className="shell mt-[clamp(3.5rem,6vw,5.5rem)]">
          <FactRow facts={[...study.facts, { label: "Built with", value: study.stack.join(", ") }]} />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-[clamp(3.5rem,6vw,5.5rem)] py-[clamp(3.5rem,6vw,5.5rem)]">
        {study.blocks.map((block, i) => (
          <CaseBlock key={i} block={block} />
        ))}
      </div>

      <NextPage href={`/work/${next.slug}`} label={`Explore ${next.name}`} title={next.headline} />
    </article>
  );
}

function Decision({ decision }: { decision: CaseStudy["decision"] }) {
  return (
    <CaseSection heading={decision.title}>
      <p className="lead">{decision.body}</p>
      {decision.code && (
        <figure className="mt-7">
          <pre
            tabIndex={0}
            aria-label={decision.code.caption}
            className="overflow-x-auto rounded-sm border border-line bg-raised p-5 font-mono text-[0.875rem] leading-relaxed"
          >
            <code>{decision.code.text}</code>
          </pre>
          <figcaption className="mt-3 text-[0.9375rem] text-muted">
            <a href={decision.code.href} className="link">
              {decision.code.caption}
            </a>
          </figcaption>
        </figure>
      )}
    </CaseSection>
  );
}

function Evidence({ items }: { items: CaseStudy["evidence"] }) {
  return (
    <dl className="shell mt-[clamp(3.5rem,6vw,5.5rem)] grid md:grid-cols-3">
      {items.map((item) => (
        <div
          key={item.value}
          className="flex flex-col border-line py-5 max-md:border-b md:px-8 md:first:pl-0 md:last:pr-0 md:not-first:border-l"
        >
          <dt className="order-2 mt-1 max-w-[38ch] text-[0.9375rem] text-muted">{item.label}</dt>
          <dd className="title-lg">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}

const figures = {
  "resqnet-architecture": ResqnetArchitecture,
  "tabmates-architecture": TabmatesArchitecture,
};

function CaseBlock({ block }: { block: Block }) {
  switch (block.type) {
    case "text":
      return (
        <CaseSection heading={block.heading}>
          <div className="lead grid gap-5">
            {block.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </CaseSection>
      );
    case "decisions":
      return (
        <CaseSection id="how-it-works" heading={block.heading}>
          <div className="border-t border-line">
            {block.items.map((item) => (
              <div key={item.title} className="border-b border-line py-7">
                <h3 className="title-md">{item.title}</h3>
                <p className="mt-3 text-muted">{item.body}</p>
              </div>
            ))}
          </div>
        </CaseSection>
      );
    case "figure": {
      const Diagram = figures[block.figure];
      return (
        <figure className="shell">
          <Diagram />
          <figcaption className="mt-6 max-w-[68ch] text-[0.9375rem] text-muted">{block.caption}</figcaption>
        </figure>
      );
    }
    case "split-demo":
      return (
        <CaseSection heading={block.heading}>
          <p className="mb-6 text-muted">{block.body}</p>
          <BillSplit />
        </CaseSection>
      );
    case "shots":
      return block.layout === "wide" ? (
        <div className="shell grid gap-10 lg:grid-cols-2 lg:gap-8">
          {block.shots.map((shot) => (
            <ShotFigure key={shot.caption} shot={shot} sizes="(min-width: 64rem) 45vw, 92vw" />
          ))}
        </div>
      ) : (
        <div className="shell grid justify-center gap-10 sm:grid-cols-[repeat(3,minmax(0,20rem))] sm:gap-8">
          {block.shots.map((shot) => (
            <ShotFigure key={shot.caption} shot={shot} sizes="(min-width: 40rem) 20rem, 92vw" />
          ))}
        </div>
      );
    case "table":
      return (
        <CaseSection heading={block.heading}>
          {block.body.map((paragraph) => (
            <p key={paragraph} className="mb-7 text-muted">
              {paragraph}
            </p>
          ))}
          <ResultTable columns={block.columns} rows={block.rows} caption={block.heading} note={block.note} />
        </CaseSection>
      );
    case "audit":
      return (
        <CaseSection heading={block.heading}>
          {block.body.map((paragraph) => (
            <p key={paragraph} className="text-muted">
              {paragraph}
            </p>
          ))}
          <dl className="mt-7 grid border-y border-line-strong sm:grid-cols-2">
            {[block.before, block.after].map((run) => (
              <div
                key={run.label}
                className="flex flex-col py-6 not-first:border-line max-sm:not-first:border-t sm:not-first:border-l sm:not-first:pl-8"
              >
                <dt className="text-muted">{run.label}</dt>
                <dd className="title-lg mt-1">
                  {run.checks - run.failed} of {run.checks}
                </dd>
                <dd className="mt-1 max-w-[32ch] text-[0.9375rem] text-muted">{run.detail}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-[0.9375rem] text-muted">{block.note}</p>
        </CaseSection>
      );
    case "steps":
      return (
        <section className="shell">
          <h2 className="title-lg max-w-[24ch]">{block.heading}</h2>
          <p className="mt-4 max-w-[68ch] text-muted">{block.body}</p>
          <ol className="mt-10 grid grid-cols-1 gap-x-8 gap-y-10 lg:grid-cols-3">
            {block.steps.map((step, i) => (
              <li
                key={step.title}
                className="grid grid-cols-1 items-center gap-x-8 gap-y-5 sm:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] lg:grid-cols-1 lg:content-start"
              >
                <div className="shot max-w-[24.5rem]">
                  <Image
                    src={step.src}
                    alt={step.alt}
                    sizes="(min-width: 64rem) 392px, (min-width: 40rem) 320px, 92vw"
                    quality={85}
                    className="w-full"
                  />
                </div>
                <div>
                  <h3 className="text-lg font-semibold">
                    <span className="text-accent">{i + 1}.</span> {step.title}
                  </h3>
                  <p className="mt-1 max-w-[40ch] text-muted">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      );
    case "video":
      return (
        <CaseSection heading={block.heading}>
          <p className="mb-6 text-muted">{block.body}</p>
          {/* 66 seconds, no audio track. Captions are part of the picture. */}
          <video
            controls
            muted
            playsInline
            preload="none"
            poster={tabmatesDashboard.src}
            width={1280}
            height={900}
            className="shot h-auto w-full"
            aria-label="TabMates walkthrough: splitting a dinner between four people and a cab between three"
          >
            <source src={site.tabmatesVideo} type="video/mp4" />
            <a href={site.tabmatesVideo}>Download the walkthrough</a>
          </video>
        </CaseSection>
      );
    case "list":
      return (
        <CaseSection heading={block.heading}>
          <PlainList items={block.items} />
        </CaseSection>
      );
  }
}
