import Image from "next/image";
import portrait from "@/assets/portrait.jpg";
import { credentials, education, moreCredentials, training, type Credential } from "@/content/background";
import { about, site } from "@/content/site";

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="shell grid items-center gap-x-[clamp(2rem,7vw,8rem)] gap-y-10 py-[clamp(4.5rem,9vw,8.5rem)] lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)]"
    >
      <div className="rise max-w-xs lg:max-w-none">
        <Image
          src={portrait}
          alt={`Portrait of ${site.name}`}
          sizes="(min-width: 64rem) 33vw, 20rem"
          className="aspect-[4/5] w-full rounded-sm object-cover object-top"
        />
      </div>
      <div>
        <h2 id="about-title" className="title-xl">
          About
        </h2>
        <div className="lead mt-7 grid max-w-[58ch] gap-5">
          {about.paragraphs.map((paragraph, i) => (
            <p key={paragraph} className={i ? "text-muted" : undefined}>
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="border-t border-line py-[clamp(4.5rem,9vw,8.5rem)]"
    >
      <div className="shell">
        <h2 id="experience-title" className="title-xl">
          Experience and education
        </h2>
        <div className="mt-12 grid gap-x-[clamp(2rem,7vw,8rem)] gap-y-16 lg:mt-16 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <div>
            <h3 className="title-md">Virtual internships and training</h3>
            <p className="mt-2 max-w-[56ch] text-muted">
              Structured remote programmes of two to four months, completed alongside my degree.
            </p>
            <ol className="mt-8">
              {training.map((item) => (
                <li key={item.title} className="thread-item">
                  <p className="text-[0.9375rem] text-faint">{item.period}</p>
                  <h4 className="mt-1 text-lg font-semibold">{item.title}</h4>
                  <p>{item.org}</p>
                  <p className="mt-1 max-w-[54ch] text-muted">{item.detail}</p>
                </li>
              ))}
            </ol>
          </div>

          <div>
            <h3 className="title-md">Education</h3>
            <ul className="mt-5 border-t border-line">
              {education.map((item) => (
                <li key={item.place} className="border-b border-line py-5">
                  <p className="text-[0.9375rem] text-faint">{item.period}</p>
                  <h4 className="mt-1 text-lg font-semibold">{item.award}</h4>
                  <p className="text-muted">{item.place}</p>
                  <p className="mt-1">{item.result}</p>
                </li>
              ))}
            </ul>

            <h3 className="title-md mt-14">Certifications</h3>
            <ul className="mt-5 border-t border-line">
              {credentials.map((item) => (
                <CredentialRow key={item.name} item={item} />
              ))}
            </ul>
            <details className="group mt-1">
              <summary className="flex min-h-11 cursor-pointer items-center text-muted hover:text-ink">
                <span className="link group-open:hidden">Show {moreCredentials.length} more</span>
                <span className="link hidden group-open:inline">Show fewer</span>
              </summary>
              <ul className="border-t border-line">
                {moreCredentials.map((item) => (
                  <CredentialRow key={item.name} item={item} />
                ))}
              </ul>
            </details>
          </div>
        </div>
      </div>
    </section>
  );
}

function CredentialRow({ item }: { item: Credential }) {
  return (
    <li className="flex items-baseline justify-between gap-5 border-b border-line py-3">
      <div>
        <p className="font-medium">{item.name}</p>
        <p className="text-[0.9375rem] text-muted">
          {item.issuer}, {item.date}
        </p>
      </div>
      {item.url && (
        <a href={item.url} className="link shrink-0 py-2 text-[0.9375rem]">
          Verify<span className="sr-only"> {item.name}</span>
        </a>
      )}
    </li>
  );
}
