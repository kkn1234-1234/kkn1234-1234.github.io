"use client";

import { Check, RotateCcw, Play, Users, X } from "lucide-react";
import { useEffect, useState } from "react";
import { RegionMap } from "./region-map";
import { DemoStage, PanelHeading } from "./stage";

/**
 * A local illustration of one rule in ResQNet: two approvals can ask for the
 * same team, and the row lock lets only one of them have it. Nothing is sent
 * anywhere. The incidents are fictional.
 */

const view = { x: 400, y: 392, w: 790, h: 468 };
const viewBox = `${view.x} ${view.y} ${view.w} ${view.h}`;
const at = (x: number, y: number) => ({
  left: `${((x - view.x) / view.w) * 100}%`,
  top: `${((y - view.y) / view.h) * 100}%`,
});

const team = { name: "Rescue Team 4", position: at(690, 590) };
const requests = [
  {
    id: "A",
    incident: "Flood, Vijayawada",
    coordinator: "Coordinator 1",
    position: at(915, 478),
    path: "M915 478Q810 478 690 590",
  },
  {
    id: "B",
    incident: "Fire, Guntur",
    coordinator: "Coordinator 2",
    position: at(455, 788),
    path: "M455 788Q560 740 690 590",
  },
];

type Phase = "ready" | "requesting" | "locked" | "done";
const nextPhase = { requesting: "locked", locked: "done" } as const;
const phaseLength = { requesting: 1100, locked: 1200 };

export function DispatchDemo() {
  const [phase, setPhase] = useState<Phase>("ready");
  const [runs, setRuns] = useState(0);

  // Either request can reach the lock first, so the winner alternates.
  const winner = runs % 2 === 0 ? 1 : 0;
  const running = phase === "requesting" || phase === "locked";

  useEffect(() => {
    if (phase !== "requesting" && phase !== "locked") return;
    const timer = setTimeout(() => setPhase(nextPhase[phase]), phaseLength[phase]);
    return () => clearTimeout(timer);
  }, [phase]);

  const run = () => {
    if (running) return;
    setRuns(runs + 1);
    setPhase(matchMedia("(prefers-reduced-motion: reduce)").matches ? "done" : "requesting");
  };

  const status = (i: number) => {
    if (phase === "ready") return "Needs a team";
    if (phase === "requesting") return "Requesting";
    if (phase === "locked") return i === winner ? "Checking" : "Waiting";
    return i === winner ? "Assigned" : "Team unavailable";
  };
  const teamStatus = {
    ready: "Available",
    requesting: "Available",
    locked: "Record locked",
    done: `Assigned to ${requests[winner].id}`,
  }[phase];

  return (
    <DemoStage
      question="What if two coordinators request the same team?"
      label="Simulation, fictional data"
      phase={phase}
      title={
        <>
          <svg viewBox="0 0 48 48" className="size-5" aria-hidden="true">
            <rect width="48" height="48" rx="14" fill="#09a996" />
            <path
              d="M24 6 40 12V23Q40 34 24 42Q8 34 8 23V12Z"
              fill="none"
              stroke="white"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <path d="M21 14H27V20H33V26H27V32H21V26H15V20H21Z" fill="white" />
          </svg>
          ResQNet
        </>
      }
      picture={
        <div className="demo-map-frame">
          <div className="demo-map">
            <RegionMap viewBox={viewBox} className="block size-full" />
            <svg viewBox={viewBox} fill="none" className="absolute inset-0 size-full" aria-hidden="true">
              {requests.map((request, i) => (
                <g key={request.id} data-outcome={phase === "done" ? (i === winner ? "won" : "lost") : undefined}>
                  <path d={request.path} className="demo-route" />
                  <path d={request.path} pathLength={1} className="demo-request" />
                </g>
              ))}
            </svg>
          </div>
        </div>
      }
      overlay={
        <div className="demo-pins-layer" aria-hidden="true">
          <div className="demo-pins">
            {requests.map((request, i) => (
              <span
                key={request.id}
                className="demo-pin"
                data-lost={phase === "done" && i !== winner ? "" : undefined}
                style={request.position}
              >
                {request.id}
              </span>
            ))}
            <span className="demo-team" data-assigned={phase === "done" ? "" : undefined} style={team.position}>
              <Users size={17} strokeWidth={2.4} />
            </span>
          </div>
        </div>
      }
      panel={
        <>
          <PanelHeading title={team.name} status={teamStatus} strong={phase === "done"} />
          <ul>
            {requests.map((request, i) => (
              <li key={request.id} className="flex items-center gap-3 border-b border-[#dbe2ea] py-2.5">
                <span className="demo-letter" aria-hidden="true">
                  {request.id}
                </span>
                <span className="min-w-0 leading-tight">
                  <span className="block text-[0.9375rem] font-semibold">{request.incident}</span>
                  <span className="text-[0.8125rem] text-[#4b5b6e]">{request.coordinator}</span>
                </span>
                <span className="demo-status" data-state={phase === "done" ? (i === winner ? "won" : "lost") : phase}>
                  {phase === "done" &&
                    (i === winner ? (
                      <Check size={15} strokeWidth={3} aria-hidden="true" />
                    ) : (
                      <X size={15} strokeWidth={3} aria-hidden="true" />
                    ))}
                  {status(i)}
                </span>
              </li>
            ))}
          </ul>
          <button type="button" onClick={run} aria-disabled={running} className="demo-run">
            {phase === "done" ? <RotateCcw size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
            {phase === "ready" ? "Run simulation" : running ? "Running" : "Replay"}
          </button>
        </>
      }
      announce={
        running
          ? "Both coordinators request Rescue Team 4."
          : phase === "done"
            ? `${requests[winner].incident}: assigned. ${requests[1 - winner].incident}: team unavailable.`
            : ""
      }
      note="Each approval locks the team record while it checks availability, so only one request can succeed. The incidents are fictional and no emergency service is contacted."
    />
  );
}
