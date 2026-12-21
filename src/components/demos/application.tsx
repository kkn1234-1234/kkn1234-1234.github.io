"use client";

import { Bell } from "lucide-react";
import { useState } from "react";
import phone from "@/assets/job-portal-phone.png";
import wide from "@/assets/job-portal.png";
import { Screen } from "./screen";
import { DemoStage, PanelHeading } from "./stage";

const statuses = ["Reviewed", "Shortlisted", "Accepted", "Rejected"];

/** The employer's choice on the left of the flow, the applicant's notification on the right. */
export function ApplicationDemo() {
  const [status, setStatus] = useState<string | null>(null);
  // Worded exactly as ApplicationService.java builds it.
  const message = status && `Your application for Backend Developer at Harbour Labs is now ${status.toUpperCase()}.`;

  return (
    <DemoStage
      question="What does the applicant see?"
      title="JobConnect"
      label="Fictional data"
      picture={
        <Screen
          wide={wide}
          phone={phone}
          alt="JobConnect employer view of a Backend Developer listing, with counts of total, shortlisted, accepted and rejected applicants"
        />
      }
      panel={
        <>
          <PanelHeading title="Asha’s application" status={status ?? "Pending"} strong={!!status} />
          <p className="mt-3 text-[0.8125rem] text-[#4b5b6e]">The employer chooses</p>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {statuses.map((option) => (
              <button
                key={option}
                type="button"
                className="demo-choice"
                aria-pressed={status === option}
                onClick={() => setStatus(option)}
              >
                {option}
              </button>
            ))}
          </div>
          <p className="mt-4 text-[0.8125rem] text-[#4b5b6e]">Asha receives</p>
          <div className="mt-2 flex min-h-[6.75rem] max-[23rem]:min-h-[9.2rem] gap-3 rounded-[6px] bg-[#eef2f6] p-3 text-[0.875rem] leading-snug">
            <Bell size={17} aria-hidden="true" className="mt-0.5 shrink-0" />
            {message ? (
              <div>
                <p className="font-semibold">Backend Developer update</p>
                <p className="mt-1">{message}</p>
              </div>
            ) : (
              <p className="text-[#4b5b6e]">No notifications yet. Choose a status above.</p>
            )}
          </div>
        </>
      }
      announce={message ? `Asha receives: ${message}` : ""}
      note="The server saves the new status and creates the applicant’s notification in the same transaction. Only the employer who posted the job can change it."
    />
  );
}
