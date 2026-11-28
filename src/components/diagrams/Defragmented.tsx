import { Arrowhead, Person, Store } from "./parts";
import { CARD, TeamCard, cardX, teams } from "./Fragmented";

/*
 * Section 5: the same three boxes, now connected through one shared data
 * layer inside the organisation's own environment, with a human review step.
 */

const sysX = [54, 163, 272, 381];

export function Defragmented() {
  return (
    <svg
      className="dg"
      viewBox="-22 -42 478 448"
      role="img"
      aria-label="Defragmented: inside the organisation's own environment, systems it already approves feed one shared data layer. Fault triage, Contact centre and Asset management all draw on that layer, and their output goes to a human review step."
    >
      <Arrowhead id="ah-defrag" />
      <rect className="ln dash" x={-18} y={-38} width={470} height={438} rx={14} opacity={0.7} />
      <text x={-4} y={-20} fontSize={11} className="t-acc" letterSpacing="0.08em">YOUR OWN ENVIRONMENT</text>

      <text x={217} y={2} textAnchor="middle" dominantBaseline="central" className="lbl-sm">Systems you already approve</text>
      {sysX.map((cx) => (
        <g key={cx}>
          <Store cx={cx} y={16} w={50} h={36} />
          <line className="ln" x1={cx} y1={52} x2={cx} y2={84} />
        </g>
      ))}

      <rect className="ln soft" x={0} y={84} width={434} height={42} rx={8} />
      <text x={217} y={105} textAnchor="middle" dominantBaseline="central" className="t-ink lbl">Shared data layer</text>

      {cardX.map((x, i) => (
        <g key={teams[i]}>
          <line className="ln" x1={x + CARD / 2} y1={126} x2={x + CARD / 2} y2={158} />
          <circle className="dot" cx={x + CARD / 2} cy={126} r={2.5} />
          <TeamCard x={x} y={158} label={teams[i]} />
        </g>
      ))}

      <path className="ln" markerEnd="url(#ah-defrag)" d={`M${cardX[0] + CARD / 2} 298 C ${cardX[0] + CARD / 2} 320 157 316 157 338`} />
      <path className="ln" markerEnd="url(#ah-defrag)" d="M217 298 V 338" />
      <path className="ln" markerEnd="url(#ah-defrag)" d={`M${cardX[2] + CARD / 2} 298 C ${cardX[2] + CARD / 2} 320 277 316 277 338`} />

      <rect className="ln soft" x={117} y={342} width={200} height={40} rx={20} />
      <Person cx={147} cy={366} s={0.6} />
      <text x={229} y={362} textAnchor="middle" dominantBaseline="central" className="t-ink lbl">Human review</text>
    </svg>
  );
}
