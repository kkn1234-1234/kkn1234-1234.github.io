import Image from "next/image";
import Link from "next/link";
import portrait from "@/assets/portrait.jpg";
import { hero, site } from "@/content/site";

export function Hero() {
  return (
    <section
      id="top"
      className="shell grid grid-cols-1 items-center gap-x-[clamp(2.5rem,6vw,6rem)] gap-y-12 pt-10 pb-14 md:grid-cols-[minmax(0,1fr)_minmax(0,34%)] lg:grid-cols-[minmax(0,1fr)_minmax(0,25rem)] lg:pt-12 lg:pb-12"
    >
      <div className="@container">
        <h1 className="name">{site.name}</h1>
        <p className="title-lg mt-6 lg:mt-7">{site.role}</p>
        <p className="lead mt-2 text-muted">{hero.stack}</p>
        <p className="lead mt-6 max-w-[38rem]">{hero.statement}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="#work" className="button button-primary">
            View projects
          </Link>
          <a href={site.resume} target="_blank" rel="noopener" className="button button-quiet">
            View resume
          </a>
        </div>
        <p className="mt-5 flex gap-6">
          <a href={site.github} className="link py-2">
            GitHub
          </a>
          <a href={site.linkedin} className="link py-2">
            LinkedIn
          </a>
          <a href={`mailto:${site.email}`} className="link py-2">
            Email
          </a>
        </p>
        <p className="mt-4 text-[0.9375rem] text-muted">{hero.availability}</p>
      </div>
      <Image
        src={portrait}
        alt={`${site.name}, wearing a white shirt, photographed against a light blue background`}
        sizes="(min-width: 48rem) 400px, 92vw"
        quality={85}
        loading="eager"
        fetchPriority="high"
        className="aspect-[4/5] w-full max-w-[25rem] rounded-sm object-cover max-md:aspect-square max-md:object-[50%_20%]"
      />
    </section>
  );
}
