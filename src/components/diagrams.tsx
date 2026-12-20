/** Original line diagrams. Labels are real text, so they scale and can be read aloud. */

type BoxProps = { x: number; y: number; w: number; h?: number; title: string; note?: string; strong?: boolean };

function Box({ x, y, w, h = 70, title, note, strong }: BoxProps) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx="3"
        fill={strong ? "var(--raised)" : "var(--ground)"}
        stroke={strong ? "var(--accent)" : "var(--line-strong)"}
        strokeWidth={strong ? 1.75 : 1}
      />
      <text x={x + 16} y={y + (note ? 30 : h / 2 + 6)} fill="var(--ink)" fontSize="17" fontWeight="600">
        {title}
      </text>
      {note && (
        <text x={x + 16} y={y + 52} fill="var(--muted)" fontSize="14.5">
          {note}
        </text>
      )}
    </g>
  );
}

function Arrow({ d, label, x, y, dashed }: { d: string; label?: string; x?: number; y?: number; dashed?: boolean }) {
  return (
    <g>
      <path
        d={d}
        fill="none"
        stroke="var(--muted)"
        strokeWidth="1.25"
        strokeDasharray={dashed ? "5 5" : undefined}
        markerEnd="url(#arrow)"
      />
      {label && (
        <text x={x} y={y} fill="var(--muted)" fontSize="14" textAnchor="middle">
          {label}
        </text>
      )}
    </g>
  );
}

const Marker = () => (
  <defs>
    <marker id="arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
      <path d="M1 1 7 4 1 7" fill="none" stroke="var(--muted)" strokeWidth="1.25" />
    </marker>
  </defs>
);

function Canvas({ width, height, label, children }: { width: number; height: number; label: string; children: React.ReactNode }) {
  return (
    // On narrow screens the diagram scrolls inside its own frame and stays legible.
    <>
      <p className="mb-4 text-sm text-muted md:hidden">Swipe sideways to see the whole diagram.</p>
      <div className="overflow-x-auto" tabIndex={0} role="group" aria-label={`${label} Scrolls sideways on small screens.`}>
        <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={label} className="block w-full min-w-[46rem] font-sans">
          <Marker />
          {children}
        </svg>
      </div>
    </>
  );
}

export function ResqnetArchitecture() {
  return (
    <Canvas
      width={1040}
      height={330}
      label="ResQNet architecture: the React app talks to Spring Boot over REST and WebSocket. Spring Boot stores records in PostgreSQL with PostGIS and asks a FastAPI service for advice. The browser keeps unsent reports in IndexedDB."
    >
      <Arrow d="M252 105H392" label="REST, WebSocket" x={322} y={92} />
      <Arrow d="M668 105H800" label="transaction" x={734} y={92} />
      <Arrow d="M530 140V238" />
      <text x={544} y={194} fill="var(--muted)" fontSize="14">
        advice only
      </text>
      <Arrow d="M126 140V238" dashed />
      <text x={140} y={194} fill="var(--muted)" fontSize="14">
        while offline
      </text>
      <Box x={2} y={70} w={250} title="React app" note="TypeScript, ten roles" />
      <Box x={398} y={70} w={270} title="Spring Boot" note="Permissions, locking, history" strong />
      <Box x={808} y={70} w={230} title="PostgreSQL" note="PostGIS, 40 tables" />
      <Box x={2} y={246} w={250} title="Report queue" note="IndexedDB in the browser" />
      <Box x={398} y={246} w={270} title="FastAPI" note="Text classifier, ridge forecast" />
      <text x={398} y={46} fill="var(--accent)" fontSize="14.5">
        Every decision happens here
      </text>
    </Canvas>
  );
}

export function TabmatesArchitecture() {
  return (
    <Canvas
      width={1040}
      height={280}
      label="TabMates architecture: the React app signs in through an auth service that issues a JWT. A separate ledger service verifies the token and reads and writes MySQL."
    >
      <Arrow d="M252 118 392 68" label="sign in" x={306} y={72} />
      <Arrow d="M252 162 392 212" label="token with each request" x={296} y={222} />
      <Arrow d="M668 62 800 118" />
      <Arrow d="M668 218 800 162" />
      <Box x={2} y={105} w={250} title="React app" note="Installable on a phone" />
      <Box x={398} y={26} w={270} title="Auth service" note="Issues an eight-hour JWT" />
      <Box x={398} y={184} w={270} title="Ledger service" note="Verifies it, owns the money" strong />
      <Box x={808} y={105} w={230} title="MySQL" note="Amounts as integers" />
    </Canvas>
  );
}

export function StudyPipeline() {
  return (
    <Canvas
      width={1040}
      height={250}
      label="Study method: crops of the eye, eyebrow and mouth are split 80 to 20 by image. ResNet50 and EfficientNet-B0 are trained on each region with three random seeds and predict one of four severity grades."
    >
      <Arrow d="M182 125H232" />
      <Arrow d="M488 125H540" />
      <Arrow d="M794 125H846" />
      {["Eye", "Eyebrow", "Mouth"].map((region, i) => (
        <Box key={region} x={2} y={22 + i * 74} w={176} h={58} title={region} />
      ))}
      <rect x={240} y={78} width={248} height={94} rx="3" fill="var(--ground)" stroke="#b96f0c" strokeWidth="1.75" />
      <text x={256} y={110} fill="var(--ink)" fontSize="17" fontWeight="600">
        80/20 split by image
      </text>
      <text x={256} y={132} fill="var(--muted)" fontSize="14.5">
        The weak point: frames of
      </text>
      <text x={256} y={152} fill="var(--muted)" fontSize="14.5">
        one person land on both sides
      </text>
      <Box x={548} y={46} w={246} title="ResNet50" note="Pretrained, 5 epochs" />
      <Box x={548} y={134} w={246} title="EfficientNet-B0" note="Pretrained, 5 epochs" />
      <Box x={854} y={78} w={184} h={94} title="Four grades" note="Mild to severe" />
    </Canvas>
  );
}

/** One day cut off at noon: what the dashboard knows and what is still to come. */
export function UnfinishedDay() {
  const hours = [4, 3, 3, 2, 2, 3, 4, 6, 8, 8, 9, 9, 10, 10, 10, 11, 12, 13, 13, 12, 11, 9, 7, 5];
  return (
    <svg
      viewBox="0 0 480 170"
      className="w-full"
      role="img"
      aria-label="Illustration of one day in hourly bars. The bars before noon are solid. The afternoon bars are outlines because they have not happened yet."
    >
      {hours.map((value, hour) => (
        <rect
          key={hour}
          x={2 + hour * 20}
          y={132 - value * 9}
          width="14"
          height={value * 9}
          rx="1.5"
          fill={hour < 12 ? "var(--ink)" : "none"}
          stroke={hour < 12 ? "none" : "var(--muted)"}
          strokeDasharray="3 3"
        />
      ))}
      <path d="M239 4V144" stroke="var(--accent)" strokeWidth="2" />
      <text x="230" y="17" textAnchor="end" fontSize="14" fill="var(--ink)">
        Counted by noon
      </text>
      <text x="2" y="164" fontSize="14" fill="var(--muted)">
        Midnight
      </text>
      <text x="239" y="164" textAnchor="middle" fontSize="14" fill="var(--muted)">
        Noon
      </text>
      <text x="476" y="164" textAnchor="end" fontSize="14" fill="var(--muted)">
        Illustration
      </text>
    </svg>
  );
}

/** Two valves with a chamber between them. Simplified from the published idea. */
export function GuardChamber() {
  const valve = (x: number) => (
    <path d={`M${x - 15} 56 ${x + 15} 92V56L${x - 15} 92Z`} fill="var(--ground)" stroke="var(--ink)" strokeWidth="2" strokeLinejoin="round" />
  );
  return (
    <svg
      viewBox="0 0 480 170"
      className="w-full"
      role="img"
      aria-label="Simplified drawing of a pipe with two closed valves. The space between them is a guard chamber, and a leak is shown further downstream."
    >
      <path d="M2 60H478M2 88H478" stroke="var(--ink)" strokeWidth="2" />
      <rect x="139" y="61" width="112" height="26" fill="var(--accent)" opacity="0.28" />
      {valve(134)}
      {valve(256)}
      <path d="M134 56V38M122 38H146M256 56V38M244 38H268" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" />
      <path d="M195 98V116" stroke="var(--muted)" />
      <text x="195" y="134" textAnchor="middle" fontSize="14" fill="var(--ink)">
        Guard chamber
      </text>
      <path d="M390 92v6M382 94l-3 6M398 94l3 6" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round" />
      <text x="390" y="134" textAnchor="middle" fontSize="14" fill="var(--ink)">
        Pipe leak
      </text>
      <text x="2" y="134" fontSize="14" fill="var(--muted)">
        Supply
      </text>
    </svg>
  );
}
