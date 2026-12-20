import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { GuardChamber, UnfinishedDay } from "@/components/diagrams";
import { ResultTable } from "@/components/result-table";
import { facialParalysis, forecasting, patent } from "@/content/research";

export function Research() {
  return (
    <section
      id="research"
      aria-labelledby="research-title"
      data-tone="paper"
      className="py-[clamp(4.5rem,9vw,8.5rem)]"
    >
      <div className="shell">
        <h2 id="research-title" className="title-xl">
          Research
        </h2>

        <article className="mt-12 grid items-end gap-x-[clamp(2rem,6vw,7rem)] gap-y-10 lg:mt-16 lg:grid-cols-2">
          <div>
            <h3 className="text-accent">{facialParalysis.title}</h3>
            <p className="title-lg mt-2 max-w-[20ch]">{facialParalysis.headline}</p>
            <p className="mt-5 max-w-[54ch] text-muted">{facialParalysis.summary}</p>
            <p className="mt-4 max-w-[54ch] text-[0.9375rem] text-faint">{facialParalysis.status}</p>
            <Link href={facialParalysis.path} className="button button-primary group mt-7">
              Read the study
              <ArrowRight size={18} aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </div>
          <div className="rise">
            <ResultTable
              columns={facialParalysis.columns}
              rows={facialParalysis.rows}
              caption="Macro F1 by facial region and model"
              note={facialParalysis.tableNote}
              large
            />
          </div>
        </article>

        <div className="mt-20 grid gap-x-[clamp(2rem,6vw,7rem)] gap-y-16 border-t border-line-strong pt-12 lg:mt-28 lg:grid-cols-2">
          {[
            { ...forecasting, figure: <UnfinishedDay /> },
            { ...patent, figure: <GuardChamber /> },
          ].map((item) => (
            <article key={item.title} className="flex flex-col">
              <div className="max-w-[30rem]">{item.figure}</div>
              <h3 className="title-md mt-7">{item.title}</h3>
              {item.body.map((paragraph) => (
                <p key={paragraph} className="mt-3 max-w-[56ch] text-muted">
                  {paragraph}
                </p>
              ))}
              <p className="mt-4 max-w-[56ch] text-[0.9375rem] text-faint">{item.status}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
