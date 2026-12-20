import { ContactForm } from "@/components/contact-form";
import { CopyEmail } from "@/components/copy-email";
import { contact, hero, site } from "@/content/site";
import { contactFormEnabled } from "@/lib/contact";

export function Contact() {
  const withForm = contactFormEnabled();

  return (
    <section id="contact" aria-labelledby="contact-title" data-tone="signal" className="py-[clamp(5rem,10vw,9rem)]">
      <div className={`shell grid gap-x-[clamp(2rem,7vw,8rem)] gap-y-14 ${withForm ? "lg:grid-cols-2" : ""}`}>
        <div>
          <h2 id="contact-title" className="title-xl max-w-[22ch]">
            {contact.heading}
          </h2>
          <p className="lead mt-7 max-w-[50ch] text-muted">
            {hero.availability} {contact.body}
          </p>
          <p className="mt-9">
            <a href={`mailto:${site.email}`} className="link title-md break-all sm:break-normal">
              {site.email}
            </a>
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={`mailto:${site.email}`} className="button button-primary">
              Send an email
            </a>
            <CopyEmail email={site.email} />
            <a href={site.resume} download className="button button-quiet">
              Download resume
            </a>
          </div>
          <p className="mt-6 flex gap-6">
            <a href={site.linkedin} className="link py-2">
              LinkedIn
            </a>
            <a href={site.github} className="link py-2">
              GitHub
            </a>
          </p>
        </div>
        {withForm && <ContactForm email={site.email} />}
      </div>
    </section>
  );
}
