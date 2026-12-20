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

function Canvas({
  width,
  height,
  label,
  children,
}: {
  width: number;
  height: number;
  label: string;
  children: React.ReactNode;
}) {
  return (
    // On narrow screens the diagram scrolls inside its own frame and stays legible.
    <>
      <p className="mb-4 text-sm text-muted md:hidden">Swipe sideways to see the whole diagram.</p>
      <div
        className="overflow-x-auto"
        tabIndex={0}
        role="group"
        aria-label={`${label} Scrolls sideways on small screens.`}
      >
        <svg
          viewBox={`0 0 ${width} ${height}`}
          role="img"
          aria-label={label}
          className="block w-full min-w-[46rem] font-sans"
        >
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
      <Box x={398} y={246} w={270} title="FastAPI" note="Classifier and forecast" />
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
