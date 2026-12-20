"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";

type StageProps = {
  question: string;
  /** Title bar of the window behind the panel. */
  title: ReactNode;
  label: string;
  /** What sits in the window: a drawing or a real screenshot. */
  picture: ReactNode;
  /** Markers raised above the picture. */
  overlay?: ReactNode;
  /** The controls, always in front and always level. */
  panel: ReactNode;
  /** Announced to screen readers when the result changes. */
  announce: string;
  note: string;
  phase?: string;
};

/**
 * Every project on the home page uses this scene: its own interface at the
 * back, and one interactive part of it in front. Nothing is sent anywhere.
 */
export function DemoStage({ question, title, label, picture, overlay, panel, announce, note, phase }: StageProps) {
  const stage = useRef<HTMLDivElement>(null);

  const tilt = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || !stage.current) return;
    const box = event.currentTarget.getBoundingClientRect();
    // From -0.5 to 0.5 across the box, so neither axis passes 3 degrees.
    const clamp = (value: number) => Math.min(0.5, Math.max(-0.5, value));
    const across = clamp((event.clientX - box.left) / box.width - 0.5);
    const down = clamp((event.clientY - box.top) / box.height - 0.5);
    stage.current.style.setProperty("--ry", `${(across * 6).toFixed(2)}deg`);
    stage.current.style.setProperty("--rx", `${(down * -6).toFixed(2)}deg`);
  };
  const level = () => {
    stage.current?.style.removeProperty("--ry");
    stage.current?.style.removeProperty("--rx");
  };

  return (
    <div className="min-w-0">
      <h4 className="title-md">{question}</h4>
      <div className="demo-scene mt-5" onPointerMove={tilt} onPointerLeave={level}>
        <div ref={stage} className="demo-stage" data-phase={phase}>
          <div className="demo-window">
            <div className="flex h-10 items-center justify-between gap-3 bg-[#12263b] px-4 text-[0.8125rem] text-[#e8eef5]">
              <span className="flex items-center gap-2 font-semibold whitespace-nowrap">{title}</span>
              <span className="whitespace-nowrap text-[#b6c4d3]">{label}</span>
            </div>
            {picture}
          </div>
          {overlay}
          <div className="demo-panel">{panel}</div>
        </div>
      </div>
      <p className="sr-only" role="status">
        {announce}
      </p>
      <p className="mt-8 max-w-[62ch] text-[0.9375rem] text-muted sm:mt-11">{note}</p>
    </div>
  );
}

export function PanelHeading({ title, status, strong }: { title: string; status: string; strong?: boolean }) {
  return (
    <div className="flex items-baseline justify-between gap-3 border-b border-[#dbe2ea] pb-2.5">
      <p className="text-base font-semibold whitespace-nowrap sm:text-[1.0625rem]">{title}</p>
      <p className={`text-sm whitespace-nowrap ${strong ? "font-semibold text-[#00695d]" : "text-[#4b5b6e]"}`}>
        {status}
      </p>
    </div>
  );
}
