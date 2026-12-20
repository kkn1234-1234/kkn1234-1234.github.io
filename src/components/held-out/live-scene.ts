import { palette, place, project, restingAngle, scene, stretchFor, type SplitMode } from "@/lib/held-out";

/** The interactive canvas. Loaded on the reader's first interaction, not with the page. */

const TRANSITION_MS = 900;
const DRIFT = 0.16;

const ease = (t: number) => 1 - Math.pow(1 - t, 3);
const clamp = (value: number) => Math.min(1, Math.max(0, value));

const twinned = new Set(scene.twinned);

/** Beads change one person at a time, sweeping left to right. */
const sweepDelay = scene.centres.map(([x]) => ((x + 1.75) / 3.5) * 0.45);

function draw(
  context: CanvasRenderingContext2D,
  width: number,
  height: number,
  yaw: number,
  pitch: number,
  progress: number,
) {
  context.clearRect(0, 0, width, height);
  context.lineCap = "round";
  const size = Math.min(1.35, Math.max(0.78, width / 680));

  const local = scene.centres.map((_, person) =>
    ease(clamp((progress - sweepDelay[person]) / (1 - 0.45))),
  );
  const stretch = stretchFor(width, height);
  const points = scene.frames.map((frame) => {
    const push = frame.test.person ? DRIFT * local[frame.person] : 0;
    return project(place(frame, stretch, push), yaw, pitch, width, height);
  });

  context.lineWidth = 1;
  for (const { start, end } of scene.threads) {
    context.strokeStyle = `rgba(${palette.thread}, ${0.16 * points[start][2] ** 3})`;
    context.beginPath();
    context.moveTo(points[start][0], points[start][1]);
    for (let i = start + 1; i < end; i++) context.lineTo(points[i][0], points[i][1]);
    context.stroke();
  }

  for (const { from, person } of scene.links) {
    const alpha = 1 - local[person];
    if (alpha < 0.01) continue;
    const [a, b] = [points[from], points[from + 1]];
    context.strokeStyle = `rgba(${palette.twin}, ${alpha})`;
    context.lineWidth = 2.2 * size * a[2];
    context.beginPath();
    context.moveTo(a[0], a[1]);
    context.lineTo(b[0], b[1]);
    context.stroke();
  }

  const order = points.map((_, i) => i).sort((a, b) => points[a][2] - points[b][2]);
  for (const i of order) {
    const frame = scene.frames[i];
    const [x, y, depth] = points[i];
    const t = local[frame.person];
    const testness = (frame.test.image ? 1 - t : 0) + (frame.test.person ? t : 0);
    const fade = clamp((depth - 0.72) / 0.55);
    if (testness < 0.99) {
      context.fillStyle = `rgba(${palette.train}, ${(0.3 + fade * 0.55) * (1 - testness)})`;
      context.beginPath();
      context.arc(x, y, 2.1 * size * depth, 0, Math.PI * 2);
      context.fill();
    }
    if (twinned.has(i) && t < 0.99) {
      context.strokeStyle = `rgba(${palette.twin}, ${(0.6 + fade * 0.4) * (1 - t)})`;
      context.lineWidth = 1.5 * size;
      context.beginPath();
      context.arc(x, y, (5.6 + 5 * t) * size * depth, 0, Math.PI * 2);
      context.stroke();
    }
    if (testness > 0.01) {
      context.fillStyle = `rgba(${palette.test}, ${(0.62 + fade * 0.38) * testness})`;
      context.beginPath();
      context.arc(x, y, (2.1 + 1.5 * testness) * size * depth, 0, Math.PI * 2);
      context.fill();
    }
  }
}

export type LiveScene = { moveTo: (mode: SplitMode) => void; stop: () => void };

export function startScene(element: HTMLElement, surface: HTMLCanvasElement, onDraw: () => void): LiveScene | null {
  const context = surface.getContext("2d");
  if (!context) return null;

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  let width = 0;
  let height = 0;
  let { yaw, pitch } = restingAngle;
  const aim = { ...restingAngle };
  let progress = 0;
  let transition: { from: number; to: number; start: number } | null = null;
  let request = 0;

  // Draws only while something is moving, so an idle figure costs nothing.
  const tick = (now: number) => {
    request = 0;
    if (transition) {
      const t = clamp((now - transition.start) / TRANSITION_MS);
      progress = transition.from + (transition.to - transition.from) * t;
      if (t === 1) transition = null;
    }
    yaw += (aim.yaw - yaw) * 0.14;
    pitch += (aim.pitch - pitch) * 0.14;
    draw(context, width, height, yaw, pitch, progress);
    const settled = Math.abs(aim.yaw - yaw) + Math.abs(aim.pitch - pitch) < 0.0008;
    if (transition || !settled) schedule();
  };
  const schedule = () => {
    if (!request) request = requestAnimationFrame(tick);
  };

  const moveTo = (next: SplitMode) => {
    const to = next === "person" ? 1 : 0;
    if (reduced.matches) {
      transition = null;
      progress = to;
    } else {
      transition = { from: progress, to, start: performance.now() };
    }
    schedule();
  };

  const resize = new ResizeObserver(() => {
    const ratio = Math.min(2, window.devicePixelRatio || 1);
    width = element.clientWidth;
    height = element.clientHeight;
    surface.width = Math.round(width * ratio);
    surface.height = Math.round(height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    draw(context, width, height, yaw, pitch, progress);
    onDraw();
  });
  resize.observe(element);

  let drag: { x: number; y: number; yaw: number; pitch: number } | null = null;
  const down = (event: PointerEvent) => {
    drag = { x: event.clientX, y: event.clientY, yaw: aim.yaw, pitch: aim.pitch };
    element.setPointerCapture(event.pointerId);
  };
  const move = (event: PointerEvent) => {
    if (!drag) return;
    aim.yaw = drag.yaw - (event.clientX - drag.x) * 0.006;
    aim.pitch = Math.max(-0.9, Math.min(0.9, drag.pitch - (event.clientY - drag.y) * 0.004));
    if (reduced.matches) {
      yaw = aim.yaw;
      pitch = aim.pitch;
    }
    schedule();
  };
  const up = () => {
    drag = null;
  };
  element.addEventListener("pointerdown", down);
  element.addEventListener("pointermove", move);
  element.addEventListener("pointerup", up);
  element.addEventListener("pointercancel", up);

  const stop = () => {
    cancelAnimationFrame(request);
    resize.disconnect();
    element.removeEventListener("pointerdown", down);
    element.removeEventListener("pointermove", move);
    element.removeEventListener("pointerup", up);
    element.removeEventListener("pointercancel", up);
  };
  return { moveTo, stop };
}
