import { credentials, learningPaths, otherProgrammes, training, type Programme } from "@/content/background";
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
        <Split id="experience-title" title="Experience" intro="Virtual internships and software training.">
          <ProgrammeList items={training} />
          <details className="more border-y border-line">
            <summary>Other virtual internships</summary>
            <div className="pb-2">
              <ProgrammeList items={otherProgrammes} />
            </div>
          </details>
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
          <p className="mt-2 text-muted">LinkedIn Learning paths made with each company, completed in December 2026.</p>
          <dl className="mt-6 grid gap-x-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
            {learningPaths.map((path) => (
              <div key={path.partner} className="border-t border-line py-4">
                <dt className="font-semibold">{path.partner}</dt>
                {path.names.map((name) => (
                  <dd key={name} className="mt-0.5 text-muted">
                    {name}
                  </dd>
                ))}
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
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
