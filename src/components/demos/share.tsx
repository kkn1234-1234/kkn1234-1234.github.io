"use client";

import { useState } from "react";
import phone from "@/assets/tabmates-groups-phone.png";
import wide from "@/assets/tabmates-groups.png";
import { splitBill } from "@/lib/split-bill";
import { Screen } from "./screen";
import { DemoStage, PanelHeading } from "./stage";

const people = ["Maya", "Ravi", "Asha", "Jo"];
const dinner = splitBill(
  120000,
  people.map(() => 1),
);
const start = [true, true, true, false];

const rupees = (paise: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(paise / 100);

/** Who was in the cab, and what everyone owes. Uses the same split rule as TabMates. */
export function ShareDemo() {
  const [riders, setRiders] = useState(start);
  const [blocked, setBlocked] = useState(false);
  const cab = splitBill(30000, riders.map(Number));
  const totals = people.map((_, i) => dinner[i] + cab[i]);

  const toggle = (index: number) => {
    // A bill needs at least one person, so the last tick can't be removed.
    const last = riders[index] && riders.filter(Boolean).length === 1;
    setBlocked(last);
    if (!last) setRiders(riders.map((rides, i) => (i === index ? !rides : rides)));
  };

  return (
    <DemoStage
      question="Did Jo take the cab home?"
      title="TabMates groups"
      label="Fictional data"
      picture={
        <Screen
          wide={wide}
          phone={phone}
          alt="TabMates group called Friday dinner: ₹1,500 spent by four people, with a list of who owes whom"
        />
      }
      panel={
        <>
          <PanelHeading title="Dinner and cab" status="₹1,500 in total" />
          <ul>
            {people.map((person, i) => (
              <li key={person} className="border-b border-[#dbe2ea]">
                <label className="flex min-h-11 cursor-pointer items-center gap-3 text-[0.9375rem]">
                  <input
                    type="checkbox"
                    className="tick"
                    checked={riders[i]}
                    onChange={() => toggle(i)}
                    aria-label={`${person} shared the cab`}
                  />
                  <span className="font-semibold">{person}</span>
                  <span className="text-[0.8125rem] text-[#4b5b6e]">{riders[i] ? "took the cab" : "walked home"}</span>
                  <output aria-label={`${person}’s share`} className="ml-auto text-base font-semibold">
                    {rupees(totals[i])}
                  </output>
                </label>
              </li>
            ))}
          </ul>
          <p className={`mt-3 min-h-[2.6em] text-[0.8125rem] ${blocked ? "font-semibold" : "text-[#4b5b6e]"}`}>
            {blocked
              ? "A bill needs at least one person. Add someone else first."
              : `The cab costs ₹300, shared by ${riders.filter(Boolean).length}. The shares add up to ${rupees(
                  totals.reduce((sum, share) => sum + share, 0),
                )}.`}
          </p>
        </>
      }
      announce={
        blocked
          ? "A bill needs at least one person. Add someone else first."
          : people.map((person, i) => `${person} ${rupees(totals[i])}`).join(", ")
      }
      note="Four people split a ₹1,200 dinner equally. Only the people who took the cab share its cost. TabMates uses the same rule for uneven amounts, and any leftover paise still go to someone."
    />
  );
}
