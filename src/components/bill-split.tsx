"use client";

import { useState } from "react";
import { splitBill } from "@/lib/split-bill";

const people = ["Maya", "Ravi", "Asha", "Jo"];
const bills = [
  { name: "Dinner", paise: 120000, start: [true, true, true, true] },
  { name: "Cab home", paise: 30000, start: [true, true, true, false] },
];

const rupees = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});
const format = (paise: number) => rupees.format(paise / 100).replace(/(\.\d)$/, "$10");

export function BillSplit() {
  const [joined, setJoined] = useState(bills.map((bill) => bill.start));

  const shares = bills.map((bill, b) => splitBill(bill.paise, joined[b].map(Number)));
  const totals = people.map((_, p) => shares.reduce((sum, row) => sum + row[p], 0));

  const toggle = (b: number, p: number) => {
    // A bill needs at least one person, so the last tick can't be removed.
    if (joined[b][p] && joined[b].filter(Boolean).length === 1) return;
    setJoined(
      joined.map((row, i) => (i === b ? row.map((value, j) => (j === p ? !value : value)) : row)),
    );
  };

  return (
    <div className="border-y border-line-strong">
      <table className="w-full border-collapse text-left">
        <caption className="sr-only">
          Who shared each bill, and each person’s total share
        </caption>
        <thead>
          <tr className="text-sm text-muted">
            <th scope="col" className="py-3 font-normal">
              Shared by
            </th>
            {bills.map((bill) => (
              <th key={bill.name} scope="col" className="px-2 py-3 font-normal sm:px-4">
                {bill.name} <span className="block text-ink sm:inline">{format(bill.paise)}</span>
              </th>
            ))}
            <th scope="col" className="py-3 text-right font-normal">
              Share
            </th>
          </tr>
        </thead>
        <tbody>
          {people.map((person, p) => (
            <tr key={person} className="border-t border-line">
              <th scope="row" className="py-1 font-medium">
                {person}
              </th>
              {bills.map((bill, b) => (
                <td key={bill.name} className="px-2 py-1 sm:px-4">
                  <label className="flex min-h-11 cursor-pointer items-center gap-3">
                    <input
                      type="checkbox"
                      className="tick"
                      checked={joined[b][p]}
                      onChange={() => toggle(b, p)}
                      aria-label={`${person} shared ${bill.name.toLowerCase()}`}
                    />
                    <span className={joined[b][p] ? "" : "text-faint"}>
                      {joined[b][p] ? format(shares[b][p]) : "Not in"}
                    </span>
                  </label>
                </td>
              ))}
              <td className="py-1 text-right font-display text-lg font-semibold">
                <output aria-label={`${person}’s total share`}>{format(totals[p])}</output>
              </td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr className="border-t border-line-strong text-sm text-muted">
            <th scope="row" colSpan={3} className="py-3 font-normal">
              Shares add up to
            </th>
            <td className="py-3 text-right text-ink">
              {format(totals.reduce((a, b) => a + b, 0))}
            </td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}
