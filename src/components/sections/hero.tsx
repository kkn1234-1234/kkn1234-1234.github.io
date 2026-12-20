import Link from "next/link";
import { HeldOutFigure } from "@/components/held-out/held-out-figure";
import { StaticScene } from "@/components/held-out/static-scene";
import { scene } from "@/lib/held-out";
import { facialParalysis } from "@/content/research";
import { hero, site } from "@/content/site";

export function Hero() {
  return (
    <section id="top" className="shell pt-[clamp(1.5rem,3.5vh,3rem)] pb-16 lg:pb-12">
      <h1 className="name -ml-[0.04em]">{site.name}</h1>

      <div className="mt-8 grid gap-x-[clamp(2rem,5vw,6rem)] gap-y-14 lg:min-h-[min(40rem,calc(100svh-20rem))] lg:mt-[clamp(1.5rem,3.5vh,2.75rem)] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="flex flex-col items-start">
          <p className="text-accent">{site.role}</p>
          <p className="title-lg mt-3 max-w-[20ch] lg:text-[clamp(1.9rem,2.55vw,2.6rem)]!">{hero.statement}</p>
          <p className="mt-5 max-w-[46ch] text-muted">{hero.intro}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="#work" className="button button-primary">
              Explore my work
            </Link>
            <a href={site.resume} target="_blank" rel="noopener" className="button button-quiet">
              View resume
            </a>
          </div>
          <p className="mt-5 flex gap-6">
            <a href={site.linkedin} className="link py-2">
              LinkedIn
            </a>
            <a href={site.github} className="link py-2">
              GitHub
            </a>
            <a href={`mailto:${site.email}`} className="link py-2">
              Email
            </a>
          </p>
          <p className="mt-5 max-w-[42ch] border-t border-line pt-5 text-[0.9375rem] text-muted">
            {hero.availability}
          </p>
        </div>

        <div className="flex min-w-0 flex-col">
          <HeldOutFigure overlap={scene.overlap} people={scene.counts.people}
            name="hero-split"
            className="flex-1"
            note={
              <>
                Each thread is a video, each bead a frame. Simulated data, inspired by{" "}
                <Link href={facialParalysis.path} className="link text-ink">
                  my facial paralysis study
                </Link>
                , where both models scored a perfect 1.000.
              </>
            }
          >
            <StaticScene />
          </HeldOutFigure>
        </div>
      </div>
    </section>
  );
}
