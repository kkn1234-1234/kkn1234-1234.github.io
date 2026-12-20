"use client";

import { useState } from "react";
import phone from "@/assets/resume-screener-phone.png";
import wide from "@/assets/resume-screener.png";
import { Screen } from "./screen";
import { DemoStage, PanelHeading } from "./stage";

const skills = ["Python", "Flask", "SQL", "Java", "React"];
const candidates = [
  { name: "Candidate A", skills: ["SQL", "Java", "React"] },
  { name: "Candidate B", skills: ["Python", "Flask", "SQL"] },
  { name: "Candidate C", skills: ["React"] },
];

/** The same score as the app: how many of a candidate's skills the job asks for. */
export function MatchDemo() {
  const [wanted, setWanted] = useState(["Python", "Flask", "SQL"]);
  const ranked = candidates
    .map((candidate) => ({ ...candidate, score: candidate.skills.filter((skill) => wanted.includes(skill)).length }))
    .sort((a, b) => b.score - a.score);

  const toggle = (skill: string) =>
    setWanted(wanted.includes(skill) ? wanted.filter((item) => item !== skill) : [...wanted, skill]);

  return (
    <DemoStage
      question="Which resume fits the job best?"
      title="Resume Screener"
      label="Fictional data"
      picture={
        <Screen
          wide={wide}
          phone={phone}
          alt="Resume Screener with a job description asking for Python, Flask and SQL, and Candidate B ranked first with a score of 3"
        />
      }
      panel={
        <>
          <PanelHeading title="The job asks for" status={`${wanted.length} of ${skills.length} skills`} />
          <div className="mt-3 flex flex-wrap gap-2">
            {skills.map((skill) => (
              <button
                key={skill}
                type="button"
                className="demo-choice"
                aria-pressed={wanted.includes(skill)}
                onClick={() => toggle(skill)}
              >
                {skill}
              </button>
            ))}
          </div>
          <ol className="mt-3 border-t border-[#dbe2ea]">
            {ranked.map((candidate) => (
              <li
                key={candidate.name}
                className="flex items-center justify-between gap-3 border-b border-[#dbe2ea] py-2 last:border-b-0 last:pb-0"
              >
                <span className="leading-tight">
                  <span className="block text-[0.9375rem] font-semibold">{candidate.name}</span>
                  <span className="text-[0.8125rem] text-[#4b5b6e]">{candidate.skills.join(", ")}</span>
                </span>
                <span
                  className={`text-sm whitespace-nowrap ${candidate.score ? "font-semibold text-[#00695d]" : "text-[#4b5b6e]"}`}
                >
                  Score {candidate.score}
                </span>
              </li>
            ))}
          </ol>
        </>
      }
      announce={ranked.map((candidate) => `${candidate.name}, score ${candidate.score}`).join(". ")}
      note="One point for every skill on the resume that the job description also mentions, highest first. It matches exact words, so it can’t judge experience or related skills."
    />
  );
}
