import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { BillSplit } from "@/components/bill-split";
import { CaseHeader, CaseSection, NextPage, PlainList } from "@/components/case-parts";
import { ResqnetArchitecture, TabmatesArchitecture } from "@/components/diagrams";
import { JsonLd } from "@/components/json-ld";
import { ResultTable } from "@/components/result-table";
import { caseStudies, type Block, type Shot } from "@/content/projects";
import { facialParalysis } from "@/content/research";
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
  const next = caseStudies[index + 1];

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
        back={{ href: "/#work", label: "All work" }}
        name={study.name}
        headline={study.headline}
        summary={study.summary}
        facts={study.facts}
      >
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          <a href={study.repo} className="button button-primary">
            View source on GitHub
          </a>
          <p className="max-w-[60ch] text-[0.9375rem] text-muted">{study.stack.join(", ")}</p>
        </div>
      </CaseHeader>

      <div className="shell">
        <ShotFigure shot={study.cover} sizes="(min-width: 96rem) 88rem, 92vw" eager />
      </div>

      <div className="grid grid-cols-1 gap-[clamp(4.5rem,8vw,7.5rem)] py-[clamp(4.5rem,8vw,7.5rem)]">
        {study.blocks.map((block, i) => (
          <CaseBlock key={i} block={block} />
        ))}
      </div>

      {next ? (
        <NextPage href={`/work/${next.slug}`} label={`Next: ${next.name}`} title={next.headline} />
      ) : (
        <NextPage href={facialParalysis.path} label="Next: research" title={facialParalysis.title} />
      )}
    </article>
  );
}

function ShotFigure({ shot, sizes, eager = false }: { shot: Shot; sizes: string; eager?: boolean }) {
  return (
    <figure>
      <div className="shot">
        <Image
          src={shot.src}
          alt={shot.alt}
          sizes={sizes}
          quality={85}
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : "auto"}
          className="w-full"
        />
      </div>
      <figcaption className="mt-3 text-[0.9375rem] text-muted">{shot.caption}</figcaption>
    </figure>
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
        <CaseSection heading={block.heading}>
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
    case "list":
      return (
        <CaseSection heading={block.heading}>
          <PlainList items={block.items} />
        </CaseSection>
      );
  }
}
