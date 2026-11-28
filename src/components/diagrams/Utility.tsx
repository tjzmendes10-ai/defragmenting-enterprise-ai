import { Arrowhead, Box, Person } from "./parts";

/* Section 3: the same fault, before and after. Times are illustrative. */

const systems = [
  { x: 4, a: "Asset", b: "history" },
  { x: 114, a: "Maintenance", b: "records" },
  { x: 224, a: "Weather", b: "data" },
];

function Clock({ cx, cy }: { cx: number; cy: number }) {
  return (
    <g>
      <circle className="ln bg" cx={cx} cy={cy} r={11} />
      <path className="ln" d={`M${cx} ${cy - 6} V${cy} L${cx + 5} ${cy + 3}`} />
    </g>
  );
}

export function UtilityBefore() {
  return (
    <svg
      className="dg"
      viewBox="-4 -4 328 336"
      role="img"
      aria-label="Before: the engineer goes back and forth between three separate systems (asset history, maintenance records, weather data) to gather the picture by hand. Around 30 minutes per fault, illustrative."
    >
      <Arrowhead id="ah-before" />
      {systems.map((s) => (
        <Box key={s.a} x={s.x} y={0} w={92} h={52} label={s.a} sub={s.b} />
      ))}
      {/* Tangled back-and-forth trips */}
      <path className="ln dash" markerEnd="url(#ah-before)" d="M150 252 C 110 200 40 150 50 60" />
      <path className="ln dash" markerEnd="url(#ah-before)" d="M60 62 C 90 140 160 120 150 64" />
      <path className="ln dash" markerEnd="url(#ah-before)" d="M170 62 C 200 150 260 150 268 60" />
      <path className="ln dash" markerEnd="url(#ah-before)" d="M262 62 C 250 170 200 200 172 252" />
      <Person cx={160} cy={282} s={1.15} />
      <text x={160} y={322} textAnchor="middle" className="lbl">Engineer gathers it by hand</text>
      <Clock cx={238} cy={214} />
      <text x={256} y={214} dominantBaseline="central" className="t-acc lbl">~30 min</text>
      <text x={256} y={232} dominantBaseline="central" className="lbl-sm">per fault</text>
      <text x={256} y={248} dominantBaseline="central" fontSize={11} className="t-faint">illustrative</text>
    </svg>
  );
}

export function UtilityAfter() {
  return (
    <svg
      className="dg"
      viewBox="-4 -4 328 336"
      role="img"
      aria-label="After: AI agents pull from the same three systems and assemble one fault picture (asset history, last repair, wind on the line). The engineer reviews it and decides. Minutes, illustrative."
    >
      <Arrowhead id="ah-after" />
      {systems.map((s) => (
        <Box key={s.a} x={s.x} y={0} w={92} h={52} label={s.a} sub={s.b} />
      ))}
      <path className="ln" d="M50 52 C 50 76 130 70 150 86" />
      <path className="ln" d="M160 52 V 84" />
      <path className="ln" d="M270 52 C 270 76 190 70 170 86" />
      <rect className="ln soft" x={110} y={86} width={100} height={30} rx={15} />
      <text x={160} y={101} textAnchor="middle" dominantBaseline="central" className="t-ink lbl">AI agents</text>
      <line className="ln" markerEnd="url(#ah-after)" x1={160} y1={116} x2={160} y2={138} />
      {/* The assembled fault picture */}
      <rect className="ln bg" x={74} y={142} width={172} height={82} rx={6} />
      <text x={86} y={158} dominantBaseline="central" fontSize={11} className="t-acc">FAULT PICTURE</text>
      {["Asset history", "Last repair", "Wind on the line"].map((t, i) => (
        <g key={t}>
          <circle className="dot" cx={90} cy={180 + i * 17} r={2} />
          <text x={100} y={180 + i * 17} dominantBaseline="central" className="t-ink lbl-sm">{t}</text>
        </g>
      ))}
      <line className="ln" markerEnd="url(#ah-after)" x1={160} y1={224} x2={160} y2={248} />
      <Person cx={160} cy={282} s={1.15} />
      <text x={160} y={322} textAnchor="middle" className="lbl">Engineer reviews and decides</text>
      <Clock cx={238} cy={270} />
      <text x={256} y={270} dominantBaseline="central" className="t-acc lbl">Minutes</text>
      <text x={256} y={288} dominantBaseline="central" fontSize={11} className="t-faint">illustrative</text>
    </svg>
  );
}
