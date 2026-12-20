import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { ComponentType } from "react";
import { ApplicationDemo } from "@/components/demos/application";
import { DispatchDemo } from "@/components/demos/dispatch";
import { MatchDemo } from "@/components/demos/match";
import { RecipeDemo } from "@/components/demos/recipes";
import { ShareDemo } from "@/components/demos/share";
import { projects, type Project } from "@/content/projects";

const demos: Record<string, ComponentType> = {
  resqnet: DispatchDemo,
  tabmates: ShareDemo,
  "job-portal": ApplicationDemo,
  "resume-screener": MatchDemo,
  "food-recipe": RecipeDemo,
};

export function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="border-t border-line pt-[clamp(3.5rem,6vw,5.5rem)]">
      <div className="shell">
        <h2 id="work-title" className="title-xl">
          Projects
        </h2>
      </div>
      {projects.map((project) => (
        <ProjectSection key={project.id} project={project} />
      ))}
    </section>
  );
}

/** One layout for every project: what it is on the left, a working part of it on the right. */
function ProjectSection({ project }: { project: Project }) {
  const Demo = demos[project.id];

  return (
    <article id={project.id} aria-labelledby={`${project.id}-title`} className="group/project">
      <div className="shell">
        <div className="grid grid-cols-1 items-center gap-x-[clamp(2.5rem,5.5vw,5rem)] gap-y-10 border-line py-[clamp(3.5rem,6vw,5.5rem)] group-first-of-type/project:pt-10 group-not-first-of-type/project:border-t lg:grid-cols-[minmax(0,44fr)_minmax(0,56fr)]">
          <div>
            <h3 id={`${project.id}-title`} className="text-lg font-semibold text-accent">
              {project.name}
            </h3>
            <p className="title-lg mt-2 max-w-[20ch]">{project.headline}</p>
            <p className="mt-5 max-w-[50ch] text-muted">{project.summary}</p>
            <div className="mt-5 grid max-w-[50ch] gap-1 text-[0.9375rem]">
              <p>{project.stack}</p>
              <p className="text-muted">{project.status}</p>
            </div>
            <ProjectLinks project={project} />
          </div>
          <Demo />
        </div>
      </div>
    </article>
  );
}

function ProjectLinks({ project }: { project: Project }) {
  if (!project.caseStudy) {
    return (
      <div className="mt-7">
        <a href={project.repo} className="button button-quiet">
          View source<span className="sr-only"> code for {project.name} on GitHub</span>
        </a>
      </div>
    );
  }

  return (
    <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
      <Link href={`/work/${project.id}`} className="button button-quiet group">
        Read the case study
        <span className="sr-only">: {project.name}</span>
        <ArrowRight
          size={18}
          aria-hidden="true"
          className="transition-transform duration-200 group-hover:translate-x-0.5"
        />
      </Link>
      <a href={project.repo} className="link py-2">
        View source<span className="sr-only"> code for {project.name} on GitHub</span>
      </a>
    </div>
  );
}
