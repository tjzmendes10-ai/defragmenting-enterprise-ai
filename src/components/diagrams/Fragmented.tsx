import { Cross, Store, Win } from "./parts";

/* Section 4: three pilots, each working alone. */

export const teams = ["Fault triage", "Contact centre", "Asset management"];
export const CARD = 134;
export const CGAP = 16;
export const cardX = teams.map((_, i) => i * (CARD + CGAP));

export function TeamCard({ x, y, label }: { x: number; y: number; label: string }) {
  return (
    <g>
      <rect className="ln bg" x={x} y={y} width={CARD} height={140} rx={8} />
      <text x={x + CARD / 2} y={y + 20} textAnchor="middle" dominantBaseline="central" className="t-ink lbl">
        {label}
      </text>
      <Win x={x + 30} y={y + 38} w={CARD - 60} h={36} />
      <line className="ln" x1={x + CARD / 2} y1={y + 74} x2={x + CARD / 2} y2={y + 92} />
      <Store cx={x + CARD / 2} y={y + 92} w={40} h={34} />
    </g>
  );
}

export function Fragmented() {
  return (
    <svg
      className="dg"
      viewBox="-4 -4 442 152"
      role="img"
      aria-label="Fragmented: three separate boxes, Fault triage, Contact centre and Asset management, each with its own tool and data. They are not connected."
    >
      {teams.map((t, i) => (
        <TeamCard key={t} x={cardX[i]} y={0} label={t} />
      ))}
      {cardX.slice(0, -1).map((x) => (
        <g key={x}>
          <line className="ln dash" x1={x + CARD + 1} y1={70} x2={x + CARD + 4} y2={70} />
          <line className="ln dash" x1={x + CARD + CGAP - 4} y1={70} x2={x + CARD + CGAP - 1} y2={70} />
          <Cross cx={x + CARD + CGAP / 2} cy={70} r={2.5} />
        </g>
      ))}
    </svg>
  );
}

/* The same pattern in every sector. */

function Icon({ kind }: { kind: "bank" | "hospital" | "telco" | "government" }) {
  switch (kind) {
    case "bank":
      return (
        <g>
          <path className="ln" d="M-22 -10 L0 -24 L22 -10 Z" />
          {[-15, -5, 5, 15].map((x) => (
            <line key={x} className="ln" x1={x} y1={-6} x2={x} y2={14} />
          ))}
          <line className="ln" x1={-24} y1={18} x2={24} y2={18} />
        </g>
      );
    case "hospital":
      return (
        <g>
          <rect className="ln" x={-20} y={-20} width={40} height={38} rx={3} />
          <path className="ln" d="M0 -12 V6 M-9 -3 H9" />
        </g>
      );
    case "telco":
      return (
        <g>
          <path className="ln" d="M-10 18 L0 -12 L10 18 M-6 6 H6" />
          <circle className="dot" cx={0} cy={-14} r={2} />
          <path className="ln" d="M-9 -22 A12 12 0 0 0 -9 -6 M9 -22 A12 12 0 0 1 9 -6" />
          <path className="ln" d="M-15 -26 A19 19 0 0 0 -15 -2 M15 -26 A19 19 0 0 1 15 -2" />
        </g>
      );
    case "government":
      return (
        <g>
          <path className="ln" d="M-12 -8 A12 12 0 0 1 12 -8 Z" />
          <line className="ln" x1={0} y1={-20} x2={0} y2={-26} />
          <line className="ln" x1={-20} y1={-8} x2={20} y2={-8} />
          {[-14, -5, 5, 14].map((x) => (
            <line key={x} className="ln" x1={x} y1={-4} x2={x} y2={14} />
          ))}
          <line className="ln" x1={-22} y1={18} x2={22} y2={18} />
        </g>
      );
  }
}

const sectors = [
  { kind: "bank", label: "Bank" },
  { kind: "hospital", label: "Hospital" },
  { kind: "telco", label: "Telco" },
  { kind: "government", label: "Government" },
] as const;

export function Sectors() {
  return (
    <svg
      className="dg"
      viewBox="0 0 440 140"
      role="img"
      aria-label="Four sector icons, a bank, a hospital, a telco and a government agency, each above three small boxes that are not connected: the same fragmented pattern."
    >
      {sectors.map((s, i) => {
        const cx = 55 + i * 110;
        return (
          <g key={s.kind}>
            <g transform={`translate(${cx} 34)`}>
              <Icon kind={s.kind} />
            </g>
            <text x={cx} y={74} textAnchor="middle" dominantBaseline="central" className="t-ink lbl">
              {s.label}
            </text>
            {[-1, 0, 1].map((d) => (
              <rect key={d} className="ln" x={cx + d * 30 - 7} y={98} width={14} height={14} rx={3} />
            ))}
            <Cross cx={cx - 15} cy={105} r={2.5} />
            <Cross cx={cx + 15} cy={105} r={2.5} />
          </g>
        );
      })}
    </svg>
  );
}
