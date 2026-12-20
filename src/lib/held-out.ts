/**
 * Geometry for the "held out" figure.
 *
 * 21 simulated people appear in 32 simulated videos, the same shape as the
 * public YFP dataset. Each video is a thread and each frame is a bead on it.
 * Neighbouring frames look alike, so they sit close together.
 *
 * Everything is seeded: the server-rendered SVG and the live canvas draw the
 * same scene, and the percentages are measured from it rather than typed in.
 */

export type SplitMode = "image" | "person";
export type Vec3 = readonly [number, number, number];

export type Frame = {
  person: number;
  video: number;
  position: Vec3;
  /** Is this frame in the test set under each way of splitting? */
  test: Record<SplitMode, boolean>;
};

export type Scene = {
  frames: Frame[];
  /** Index ranges into `frames`, one per video. */
  threads: { start: number; end: number; person: number }[];
  /** Neighbouring frames on opposite sides of the image split: the leak. */
  links: { from: number; person: number }[];
  /** Direction each person drifts when held out. */
  centres: Vec3[];
  /** Frames that the image split puts in the test set beside a training twin. */
  twinned: number[];
  /** Share of test frames with a near-identical training frame, 0 to 1. */
  overlap: Record<SplitMode, number>;
  counts: { people: number; videos: number; frames: number; heldOutPeople: number };
};

const PEOPLE = 21;
const VIDEOS = 32;
const HELD_OUT = new Set([3, 8, 12, 17]);
const TWIN_DISTANCE = 0.09;

function seededRandom(seed: number) {
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const distance = (a: Vec3, b: Vec3) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);

function build(): Scene {
  const random = seededRandom(21);
  const spread = () => random() * 2 - 1;

  // Keep people apart, so one person's videos form one recognisable cluster.
  const centres: Vec3[] = [];
  while (centres.length < PEOPLE) {
    const unit: Vec3 = [spread(), spread(), spread()];
    if (Math.hypot(...unit) > 1) continue;
    const candidate: Vec3 = [unit[0] * 1.75, unit[1] * 1.02, unit[2] * 1.02];
    if (centres.every((centre) => distance(centre, candidate) > 0.56)) centres.push(candidate);
  }

  const frames: Frame[] = [];
  const threads: Scene["threads"] = [];

  for (let video = 0; video < VIDEOS; video++) {
    const person = video < PEOPLE ? video : (video * 5) % PEOPLE;
    const centre = centres[person];
    const length = 18 + Math.floor(random() * 9);
    const phase = [random() * 6.28, random() * 6.28, random() * 6.28];
    const bend = [0.9 + random(), 0.9 + random(), 0.9 + random()];
    const offset = [spread() * 0.06, spread() * 0.06, spread() * 0.06];
    const start = frames.length;

    for (let i = 0; i < length; i++) {
      const t = (i / (length - 1)) * Math.PI * 1.5;
      const at = (axis: 0 | 1 | 2) =>
        centre[axis] + offset[axis] + Math.sin(t * bend[axis] + phase[axis]) * 0.2;
      frames.push({
        person,
        video,
        position: [at(0), at(1), at(2)],
        test: { image: random() < 0.2, person: HELD_OUT.has(person) },
      });
    }
    threads.push({ start, end: frames.length, person });
  }

  const twinsIn = (mode: SplitMode) => {
    const train = frames.filter((frame) => !frame.test[mode]);
    return frames.flatMap((frame, i) =>
      frame.test[mode] &&
      train.some((other) => distance(other.position, frame.position) < TWIN_DISTANCE)
        ? [i]
        : [],
    );
  };
  const overlapFor = (mode: SplitMode) =>
    twinsIn(mode).length / frames.filter((frame) => frame.test[mode]).length;

  const links: Scene["links"] = [];
  for (const { start, end, person } of threads) {
    for (let i = start; i < end - 1; i++) {
      const [a, b] = [frames[i], frames[i + 1]];
      if (a.test.image !== b.test.image && distance(a.position, b.position) < TWIN_DISTANCE) {
        links.push({ from: i, person });
      }
    }
  }

  return {
    frames,
    threads,
    links,
    twinned: twinsIn("image"),
    centres,
    overlap: { image: overlapFor("image"), person: overlapFor("person") },
    counts: {
      people: PEOPLE,
      videos: VIDEOS,
      frames: frames.length,
      heldOutPeople: HELD_OUT.size,
    },
  };
}

export const scene = build();

export const palette = {
  thread: "243, 238, 227",
  train: "178, 184, 206",
  test: "91, 125, 255",
  twin: "217, 138, 31",
} as const;

export const restingAngle = { yaw: -0.42, pitch: 0.2 };

const CAMERA = 5.2;

/** Wide stages push the people apart sideways without distorting the threads. */
export const stretchFor = (width: number, height: number) =>
  Math.min(1.6, Math.max(1, width / height / 1.55));

/** Moves a frame with its person: sideways for the stage, outward when held out. */
export function place(frame: Frame, stretch: number, push = 0): Vec3 {
  const [cx, cy, cz] = scene.centres[frame.person];
  const [x, y, z] = frame.position;
  return [x + cx * (stretch - 1 + push), y + cy * push * 0.3, z + cz * push];
}

/** Perspective projection. Returns screen x, y and a depth scale around 1. */
export function project(
  [x, y, z]: Vec3,
  yaw: number,
  pitch: number,
  width: number,
  height: number,
): [number, number, number] {
  const cosYaw = Math.cos(yaw);
  const sinYaw = Math.sin(yaw);
  const cosPitch = Math.cos(pitch);
  const sinPitch = Math.sin(pitch);
  const rx = x * cosYaw + z * sinYaw;
  const rz = z * cosYaw - x * sinYaw;
  const ry = y * cosPitch - rz * sinPitch;
  const depth = rz * cosPitch + y * sinPitch;
  const scale = CAMERA / (CAMERA + depth);
  const unit = Math.min(width / (3.9 * stretchFor(width, height)), height / 2.6);
  return [width / 2 + rx * scale * unit, height / 2 + ry * scale * unit, scale];
}
