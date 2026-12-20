import { skillGroups } from "@/content/skills";

export function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="border-t border-line py-[clamp(4.5rem,9vw,8.5rem)]"
    >
      <div className="shell">
        <h2 id="skills-title" className="title-xl">
          Skills, and where I’ve used them
        </h2>
        <dl className="mt-12 border-t border-line lg:mt-16">
          {skillGroups.map((group) => (
            <div
              key={group.name}
              className="grid gap-x-8 gap-y-3 border-b border-line py-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,5fr)_minmax(0,5fr)]"
            >
              <dt className="text-lg font-semibold">{group.name}</dt>
              <dd>
                <ul className="flex flex-wrap gap-x-6 gap-y-2">
                  {group.skills.map((skill) => (
                    <li key={skill.name} className="flex items-center gap-2">
                      {skill.icon && (
                        <svg viewBox="0 0 24 24" className="size-[1.1rem] fill-muted" aria-hidden="true">
                          <path d={skill.icon} />
                        </svg>
                      )}
                      {skill.name}
                    </li>
                  ))}
                </ul>
              </dd>
              <dd className="text-muted">{group.evidence}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
