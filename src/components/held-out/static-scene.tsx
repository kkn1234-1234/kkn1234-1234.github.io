import { palette, place, project, restingAngle, scene, stretchFor } from "@/lib/held-out";

const WIDTH = 730;
const HEIGHT = 365;

/**
 * Server-rendered version of the figure, shown before the canvas starts and
 * kept when scripts are unavailable. Beads are zero-length strokes with round
 * caps, so about 700 of them fit in a few short paths.
 */
export function StaticScene() {
  const stretch = stretchFor(WIDTH, HEIGHT);
  const points = scene.frames.map((frame) =>
    project(place(frame, stretch), restingAngle.yaw, restingAngle.pitch, WIDTH, HEIGHT),
  );
  const at = (i: number) => `${points[i][0].toFixed(0)} ${points[i][1].toFixed(0)}`;

  const threads = scene.threads
    .map(({ start, end }) => {
      let d = `M${at(start)}`;
      for (let i = start + 2; i < end; i += 2) d += `L${at(i)}`;
      return d;
    })
    .join("");

  const links = scene.links.map(({ from }) => `M${at(from)}L${at(from + 1)}`).join("");

  const twins = scene.twinned.map((i) => `M${at(i)}h0`).join("");

  const beads = (test: boolean) =>
    scene.frames.map((f, i) => (f.test.image === test ? `M${at(i)}h0` : "")).join("");

  return (
    <svg
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      // Sized by height on wide screens, like the canvas, so the swap doesn't jump.
      className="absolute inset-y-0 left-1/2 h-full w-full -translate-x-1/2 overflow-visible lg:w-auto lg:max-w-none"
      fill="none"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d={threads} stroke={`rgb(${palette.thread})`} strokeOpacity="0.16" />
      <path d={links} stroke={`rgb(${palette.twin})`} strokeWidth="2" />
      <path d={beads(false)} stroke={`rgb(${palette.train})`} strokeWidth="4" strokeOpacity="0.62" />
      <path d={twins} stroke={`rgb(${palette.twin})`} strokeWidth="12" />
      <path d={twins} stroke="#0a1022" strokeWidth="9" />
      <path d={beads(true)} stroke={`rgb(${palette.test})`} strokeWidth="7" />
    </svg>
  );
}
