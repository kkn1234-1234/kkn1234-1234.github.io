import { ArrowUpRight, BriefcaseBusiness, CalendarDays, Globe, Mail, MapPin } from "lucide-react";
import { siGithub } from "simple-icons";
import { ContactForm } from "@/components/contact-form";
import { CopyEmail } from "@/components/copy-email";
import { Monogram } from "@/components/monogram";
import { contact, site } from "@/content/site";
import { contactFormEnabled } from "@/lib/contact";

const factIcons = { role: BriefcaseBusiness, start: CalendarDays, location: MapPin, arrangement: Globe };

const profiles = [
  {
    label: "LinkedIn",
    href: site.linkedin,
    /** simple-icons has no LinkedIn mark. */
    path: "M5.7 3.5a2.1 2.1 0 1 1 0 4.2 2.1 2.1 0 0 1 0-4.2zM3.9 9.4h3.6V20H3.9zM9.7 9.4h3.4v1.5c.6-1 1.8-1.8 3.5-1.8 3.2 0 4.3 2 4.3 5.2V20h-3.6v-5.1c0-1.6-.5-2.6-1.9-2.6-1.5 0-2.1 1.1-2.1 2.6V20H9.7z",
  },
  { label: "GitHub", href: site.github, path: siGithub.path },
];

export function Contact() {
  const withForm = contactFormEnabled();

  return (
    <section id="contact" aria-labelledby="contact-title" className="py-[clamp(4rem,7vw,6.5rem)]">
      <div className="shell">
        <div
          className={`grid grid-cols-1 gap-x-[clamp(2.5rem,6vw,5.5rem)] gap-y-11 lg:grid-cols-2 ${withForm ? "items-start" : "items-center"}`}
        >
          <div>
            <h2 id="contact-title" className="title-xl">
              {contact.heading}
            </h2>
            <p className="lead mt-5 max-w-[46ch] text-muted">{contact.body}</p>
            <div className="mt-8 flex flex-wrap gap-3 max-sm:*:grow">
              {!withForm && (
                <a href={`mailto:${site.email}`} className="button button-primary">
                  Send an email
                </a>
              )}
              <a href={site.resume} download className="button button-quiet">
                Download resume
              </a>
            </div>
            {withForm && (
              <div className="mt-11">
                <ContactCard />
              </div>
            )}
          </div>
          {withForm ? <ContactForm email={site.email} /> : <ContactCard />}
        </div>

        <dl className="mt-[clamp(3rem,5vw,4.5rem)] grid gap-x-8 gap-y-6 border-t border-line pt-9 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-0">
          {contact.facts.map(({ icon, label, value }) => {
            const Icon = factIcons[icon];
            return (
              <div
                key={label}
                className="relative border-line pl-10 lg:border-l lg:px-6 lg:first:border-l-0 lg:first:pl-0 xl:px-8"
              >
                <dt className="text-[0.9375rem] text-muted">
                  <Icon
                    size={22}
                    aria-hidden="true"
                    className="absolute top-3 left-0 text-accent lg:static lg:mb-3"
                  />
                  {label}
                </dt>
                <dd className="mt-0.5 leading-snug font-semibold text-balance">{value}</dd>
              </div>
            );
          })}
        </dl>
      </div>
    </section>
  );
}

/**
  Set like a business card, in the paper tone. A narrow card has no room for both
  the label and the address, so it keeps the email address and the profile names.
*/
function ContactCard() {
  const [user, domain] = site.email.split("@");
  const row = "group flex min-w-0 grow items-center gap-4 py-4";
  const label = "w-20 shrink-0 text-muted";
  const address = "font-semibold decoration-1 underline-offset-4 group-hover:underline";

  return (
    <div
      data-tone="paper"
      className="@container rounded-[10px] px-[clamp(1.125rem,3vw,2.5rem)] pt-[clamp(1.5rem,3vw,2.5rem)] pb-3"
    >
      <p className="title-lg flex items-baseline justify-between gap-6">
        {site.name}
        <Monogram className="h-[0.74em] w-auto shrink-0" />
      </p>
      <p className="mt-1.5 text-muted">{site.role}</p>
      <ul className="mt-7">
        <li className="flex items-center border-t border-line">
          <a href={`mailto:${site.email}`} className={row}>
            <Mail size={20} aria-hidden="true" className="shrink-0 text-accent" />
            <span className={`${label} @max-md:sr-only`}>Email</span>
            <span className={`${address} text-[clamp(0.875rem,5cqi,1.0625rem)]`}>
              {user}
              <wbr />
              <span className="whitespace-nowrap">@{domain}</span>
            </span>
          </a>
          <CopyEmail email={site.email} />
        </li>
        {profiles.map((profile) => (
          <li key={profile.label} className="flex items-center border-t border-line">
            <a href={profile.href} className={row}>
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-5 shrink-0 text-accent">
                <path d={profile.path} />
              </svg>
              <span
                className={`${label} decoration-1 underline-offset-4 @max-md:w-auto @max-md:font-semibold @max-md:text-ink @max-md:group-hover:underline`}
              >
                {profile.label}
              </span>
              <span className={`${address} @max-md:hidden`}>
                {profile.href.replace(/^https:\/\/(www\.)?|\/$/g, "")}
              </span>
              <ArrowUpRight
                size={20}
                aria-hidden="true"
                className="ml-auto shrink-0 text-faint transition-colors group-hover:text-accent"
              />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
