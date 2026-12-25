"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";

const messages = { idle: "", copied: "Copied", failed: "Couldn’t copy" };

/** Icon button for the end of a row. The address itself must stay visible beside it, in case copying is blocked. */
export function CopyEmail({ email }: { email: string }) {
  const [state, setState] = useState<keyof typeof messages>("idle");

  useEffect(() => {
    if (state === "idle") return;
    const timer = setTimeout(() => setState("idle"), 2500);
    return () => clearTimeout(timer);
  }, [state]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setState("copied");
    } catch {
      setState("failed");
    }
  };

  return (
    <span className="relative -mr-3 shrink-0">
      <button
        type="button"
        onClick={copy}
        aria-label="Copy email address"
        title="Copy email address"
        className="grid size-11 cursor-pointer place-items-center text-faint transition-colors hover:text-accent"
      >
        {state === "copied" ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
      </button>
      <span
        role="status"
        className={
          state === "idle"
            ? "sr-only"
            : "absolute right-1 bottom-full rounded-sm bg-ink px-2.5 py-1 text-[0.875rem] leading-snug font-semibold whitespace-nowrap text-ground"
        }
      >
        {messages[state]}
      </span>
    </span>
  );
}
