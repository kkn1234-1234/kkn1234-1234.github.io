import Image from "next/image";
import { skills, type Skill } from "@/content/skills";
import { site } from "@/content/site";

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="py-[clamp(4rem,7vw,6.5rem)]">
      <div className="shell">
        <h2 id="skills-title" className="title-xl">
          Skills
        </h2>

        <h3 className="mt-9 text-lg font-semibold text-accent">Programming languages</h3>
        <SkillList items={skills.languages} large />

        <div className="mt-12 grid grid-cols-1 gap-x-[clamp(2.5rem,5.5vw,5rem)] lg:grid-cols-2">
          {skills.technical.map((group) => (
            <div key={group.name} className="border-t border-line pt-6 pb-8">
              <h3 className="text-lg font-semibold text-accent">{group.name}</h3>
              <SkillList items={group.skills} />
              {group.note && <p className="mt-3 max-w-[60ch] text-[0.9375rem] text-muted">{group.note}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SkillList({ items, large }: { items: Skill[]; large?: boolean }) {
  return (
    <ul className={`flex flex-wrap ${large ? "title-md mt-4 gap-x-9 gap-y-4" : "mt-3 gap-x-6 gap-y-2"}`}>
      {items.map((skill) => (
        <li key={skill.name} className={`flex items-center ${large ? "gap-3" : "gap-2"}`}>
          {skill.icon && (
            <Image
              src={`${site.skillIcons}/${skill.icon.slug}.svg`}
              alt=""
              width={24}
              height={24}
              unoptimized
              className={`shrink-0 ${large ? "size-6" : "size-[1.1rem]"}`}
            />
          )}
          {skill.name}
        </li>
      ))}
    </ul>
  );
}
