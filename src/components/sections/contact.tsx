import { ContactForm } from "@/components/contact-form";
import { CopyEmail } from "@/components/copy-email";
import { contact, site } from "@/content/site";
import { contactFormEnabled } from "@/lib/contact";

export function Contact() {
  const withForm = contactFormEnabled();

  return (
    <section id="contact" aria-labelledby="contact-title" className="py-[clamp(4rem,7vw,6.5rem)]">
      <div
        className={`shell grid grid-cols-1 gap-x-[clamp(2.5rem,6vw,5.5rem)] gap-y-12 ${withForm ? "lg:grid-cols-2" : ""}`}
      >
        <div className={withForm ? "" : "grid grid-cols-1 gap-x-[clamp(2.5rem,6vw,5.5rem)] gap-y-8 lg:grid-cols-2"}>
          <div>
            <h2 id="contact-title" className="title-xl max-w-[16ch]">
              {contact.heading}
            </h2>
            <p className="lead mt-5 max-w-[46ch] text-muted">{contact.body}</p>
            <a href={`mailto:${site.email}`} className="link title-md mt-8 inline-block break-all sm:break-normal">
              {site.email}
            </a>
            <div className="mt-6 flex flex-wrap gap-3">
              <CopyEmail email={site.email} />
              <a href={site.resume} download className="button button-quiet">
                Download resume
              </a>
            </div>
            <p className="mt-4 flex gap-6">
              <a href={site.linkedin} className="link py-2">
                LinkedIn
              </a>
              <a href={site.github} className="link py-2">
                GitHub
              </a>
            </p>
          </div>
          <dl className={withForm ? "mt-8" : "lg:pt-2"}>
            {contact.facts.map((fact) => (
              <div
                key={fact.label}
                className="grid gap-x-6 border-line py-4 not-first:border-t sm:grid-cols-[10rem_minmax(0,1fr)]"
              >
                <dt className="text-muted">{fact.label}</dt>
                <dd className="font-semibold">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        {withForm && <ContactForm email={site.email} />}
      </div>
    </section>
  );
}
