"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import type { SplitMode } from "@/lib/held-out";
import type { LiveScene } from "./live-scene";

const options: { mode: SplitMode; label: string }[] = [
  { mode: "image", label: "By image" },
  { mode: "person", label: "By person" },
];

const explanation: Record<SplitMode, string> = {
  image:
    "of test frames have a near-identical training frame. A model can pass by remembering the person.",
  person:
    "of test frames do. The people in blue never appear in training, so a good score has to be earned.",
};

export function HeldOutFigure({
  children,
  name,
  overlap,
  people,
  className = "",
  note,
}: {
  /** The static scene, replaced once the canvas has drawn. */
  children: ReactNode;
  /** Unique radio group name, since a page could show two figures. */
  name: string;
  /** Measured from the scene on the server, so the browser need not build it to show a number. */
  overlap: Record<SplitMode, number>;
  people: number;
  className?: string;
  /** What the picture shows and where it comes from. */
  note: ReactNode;
}) {
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const modeNow = useRef<SplitMode>("image");
  const live = useRef<LiveScene | null>(null);
  const [mode, setMode] = useState<SplitMode>("image");
  const [drawn, setDrawn] = useState(false);

  // The server-drawn picture is already complete, so the canvas can wait until
  // the reader first moves, scrolls or presses a key.
  useEffect(() => {
    const events = ["pointermove", "pointerdown", "keydown", "scroll", "change"] as const;
    let gone = false;
    const forget = () => events.forEach((event) => window.removeEventListener(event, start));
    const start = async () => {
      forget();
      const { startScene } = await import("./live-scene");
      if (gone || !stage.current || !canvas.current) return;
      live.current = startScene(stage.current, canvas.current, () => setDrawn(true));
      if (modeNow.current !== "image") live.current?.moveTo(modeNow.current);
    };
    events.forEach((event) => window.addEventListener(event, start, { passive: true }));
    return () => {
      gone = true;
      forget();
      live.current?.stop();
      live.current = null;
    };
  }, []);

  const choose = (next: SplitMode) => {
    setMode(next);
    modeNow.current = next;
    live.current?.moveTo(next);
  };

  const percent = Math.round(overlap[mode] * 100);

  return (
    <figure className={`flex min-w-0 flex-col overflow-clip [overflow-clip-margin:1.25rem] ${className}`}>
      <div
        ref={stage}
        role="img"
        aria-label={`Simulated video frames from ${people} people, drawn as beads on threads. Split by ${mode}, ${percent}% of test frames have a near-identical training frame.`}
        className="relative min-h-[19rem] flex-1 cursor-grab touch-pan-y select-none active:cursor-grabbing"
      >
        <div className={`transition-opacity duration-300 ${drawn ? "opacity-0" : ""}`}>{children}</div>
        <canvas
          ref={canvas}
          className={`absolute inset-0 size-full transition-opacity duration-300 ${drawn ? "" : "opacity-0"}`}
          aria-hidden="true"
        />
      </div>

      <figcaption className="border-t border-line pt-5">
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
          <fieldset className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <legend className="float-left mr-4 text-sm text-muted">Choose the test set</legend>
            <div className="flex rounded-full border border-line-strong p-1">
              {options.map((option) => (
                <label key={option.mode} className="segment">
                  <input
                    type="radio"
                    name={name}
                    value={option.mode}
                    checked={mode === option.mode}
                    onChange={() => choose(option.mode)}
                    className="sr-only"
                  />
                  {option.label}
                </label>
              ))}
            </div>
          </fieldset>
          <ul className="flex gap-5 text-sm text-muted">
            <li className="key-item [--key:rgb(178_184_206)]">Training</li>
            <li className="key-item [--key:rgb(91_125_255)]">Test</li>
            <li className="key-item key-ring [--key:rgb(217_138_31)]">Has a look-alike</li>
          </ul>
        </div>
        <p className="mt-5 flex min-h-[3.1rem] items-start gap-4 text-[0.9375rem] leading-relaxed text-muted" aria-live="polite">
          <strong className="min-w-[3.1ch] shrink-0 font-display text-3xl leading-none font-semibold text-ink">
            {percent}%
          </strong>
          <span className="max-w-[56ch]">{explanation[mode]}</span>
        </p>
        <p className="mt-3 max-w-[72ch] text-sm leading-relaxed text-faint">{note}</p>
      </figcaption>
    </figure>
  );
}
