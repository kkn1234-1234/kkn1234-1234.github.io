import type { ReactNode } from "react";

/** Heading on the left, content on the right. Shared by the light sections. */
export function Split({
  id,
  title,
  intro,
  children,
}: {
  id: string;
  title: string;
  intro?: string;
  children: ReactNode;
}) {
  return (
    <div className="grid grid-cols-1 gap-x-[clamp(2.5rem,6vw,5.5rem)] gap-y-7 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <div>
        <h2 id={id} className="title-xl">
          {title}
        </h2>
        {intro && <p className="mt-4 max-w-[38ch] text-muted">{intro}</p>}
      </div>
      <div>{children}</div>
    </div>
  );
}
