import { degree, earlierEducation } from "@/content/background";
import { about } from "@/content/site";
import { Split } from "./split";

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      data-tone="paper"
      className="pt-[clamp(4rem,7vw,6.5rem)] pb-[clamp(3rem,5vw,4.5rem)]"
    >
      <div className="shell">
        <Split id="about-title" title="About">
          <div className="lead grid max-w-[56ch] gap-4 lg:pt-1.5">
            {about.paragraphs.map((paragraph, i) => (
              <p key={paragraph} className={i ? "text-muted" : undefined}>
                {paragraph}
              </p>
            ))}
          </div>
        </Split>
      </div>
    </section>
  );
}

export function Education() {
  return (
    <section id="education" aria-labelledby="education-title" data-tone="paper" className="pb-[clamp(4rem,7vw,6.5rem)]">
      <div className="shell">
        <div className="border-t border-line-strong pt-[clamp(3rem,5vw,4.5rem)]">
          <Split id="education-title" title="Education">
            <ol>
              {[degree, ...earlierEducation].map((item, i) => (
                <li
                  key={item.place}
                  className="grid gap-x-8 gap-y-1 border-line py-5 not-first:border-t first:pt-0 sm:grid-cols-[minmax(0,1fr)_auto] lg:first:pt-2"
                >
                  <div>
                    <h3 className={i ? "text-lg font-semibold" : "title-md"}>{item.award}</h3>
                    <p className="text-muted">{item.place}</p>
                  </div>
                  <div className="flex gap-x-4 max-sm:flex-wrap sm:flex-col sm:text-right">
                    <p className={i ? "font-semibold" : "title-md"}>{item.result}</p>
                    <p className="text-faint">{item.period}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Split>
        </div>
      </div>
    </section>
  );
}
