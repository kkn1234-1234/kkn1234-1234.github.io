import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { certificates, credentials, training, type Partner, type Programme } from "@/content/background";
import { site } from "@/content/site";
import { Split } from "./split";

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      data-tone="paper"
      className="py-[clamp(4rem,7vw,6.5rem)]"
    >
      <div className="shell grid gap-y-[clamp(3rem,5vw,4.5rem)]">
        <Split id="experience-title" title="Experience" intro="Software training and a virtual internship.">
          <ProgrammeList items={training} />
        </Split>

        <div id="certifications" className="border-t border-line-strong pt-[clamp(3rem,5vw,4.5rem)]">
          <Split
            id="certifications-title"
            title="Certifications"
            intro="Associate and professional certifications. Each link opens the issuer’s own record."
          >
            <ul>
              {credentials.map((item) => (
                <li
                  key={item.name}
                  className="flex items-baseline justify-between gap-5 border-line py-3.5 not-first:border-t first:pt-0 lg:first:pt-2"
                >
                  <div>
                    <p className="text-lg font-semibold">{item.name}</p>
                    <p className="text-muted">
                      {item.issuer}, {item.date}
                    </p>
                  </div>
                  <a href={item.url} className="link shrink-0 py-2">
                    Verify<span className="sr-only"> {item.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </Split>

          <h3 className="title-md mt-[clamp(3rem,5vw,4.5rem)]">Professional certificates</h3>
          <p className="mt-2 max-w-[68ch] text-muted">
            Earned on LinkedIn Learning through programmes from GitHub, Microsoft, JetBrains, Docker and other industry
            partners. Select a certificate to view the original.
          </p>
          <div className="mt-9 grid gap-x-[clamp(2.5rem,6vw,5.5rem)] gap-y-10 md:grid-cols-2">
            {certificates.map((group) => (
              <div key={group.area}>
                <h4 className="border-b border-line-strong pb-3 text-lg font-semibold text-accent">{group.area}</h4>
                <ul>
                  {group.items.map((item) => (
                    <li key={item.name} className="border-b border-line">
                      <a href={item.url} className="group flex items-center gap-4 py-3">
                        <PartnerLogo {...item.partner} />
                        <span className="min-w-0 grow">
                          <span className="block leading-snug font-semibold decoration-1 underline-offset-4 group-hover:underline">
                            {item.name}
                          </span>
                          <span className="block text-[0.9375rem] text-muted">{item.partner.name}</span>
                        </span>
                        <ArrowUpRight
                          size={20}
                          aria-hidden="true"
                          className="shrink-0 text-faint transition-colors group-hover:text-accent"
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function PartnerLogo({ name, logo }: Partner) {
  return (
    <span
      aria-hidden="true"
      className="grid size-10 shrink-0 place-items-center rounded-[9px] border border-line bg-raised font-semibold"
    >
      {logo ? <Image src={`${site.logos}/${logo.slug}-dark.svg`} alt="" width={20} height={20} unoptimized /> : name[0]}
    </span>
  );
}

function ProgrammeList({ items }: { items: Programme[] }) {
  return (
    <ol>
      {items.map((item) => (
        <li
          key={item.title}
          className="grid gap-x-8 gap-y-1 border-line py-5 not-first:border-t sm:grid-cols-[minmax(0,1fr)_auto]"
        >
          <div>
            <h3 className="text-lg font-semibold">{item.title}</h3>
            <p>{item.org}</p>
            <p className="mt-1 max-w-[54ch] text-muted">{item.detail}</p>
          </div>
          <p className="text-faint max-sm:order-first sm:text-right">{item.period}</p>
        </li>
      ))}
    </ol>
  );
}
