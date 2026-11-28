import { Badge, Box, Cross, Store, Win } from "./parts";

/*
 * "Your setup today": each department runs its own pilot, with its own tool
 * and its own data store, and nothing connects. With `breaks`, the same
 * picture gets numbered break points (Section 2).
 */

const depts = ["Finance", "Operations", "Service", "HR"];
const tools = ["AI tool A", "AI tool B", "AI tool C", "AI tool D"];
const COL = 84;
const GAP = 28;
const xs = depts.map((_, i) => i * (COL + GAP));

export const breakPoints = [
  "Siloed data",
  "No integration",
  "Governance blockers",
  "No path to production",
];

export function PilotSetup({ breaks = false }: { breaks?: boolean }) {
  const h = breaks ? 372 : 222;
  return (
    <svg
      className="dg"
      viewBox={`-6 -4 432 ${h}`}
      role="img"
      aria-label={
        breaks
          ? "The same four departments, each with its own AI tool and data store. Break points are marked: 1, siloed data between the data stores; 2, no integration between the tools; 3, governance blockers stopping every pilot; 4, no path to production."
          : "Four departments (Finance, Operations, Service, HR), each running its own AI pilot with its own tool and its own data store. None of them are connected."
      }
    >
      {xs.map((x, i) => (
        <g key={depts[i]}>
          <Box x={x} y={0} w={COL} h={38} label={depts[i]} />
          <line className="ln" x1={x + COL / 2} y1={38} x2={x + COL / 2} y2={70} />
          <Win x={x + 6} y={70} w={COL - 12} h={50} label={tools[i]} />
          <line className="ln" x1={x + COL / 2} y1={120} x2={x + COL / 2} y2={152} />
          <Store cx={x + COL / 2} y={152} w={COL - 24} h={56} label="Data" />
        </g>
      ))}

      {breaks && (
        <g>
          {/* 2. No integration: gaps between the tools */}
          {xs.slice(0, -1).map((x) => (
            <g key={`t${x}`}>
              <line className="ln dash" x1={x + COL - 4} y1={95} x2={x + COL + 6} y2={95} />
              <line className="ln dash" x1={x + COL + GAP - 6} y1={95} x2={x + COL + GAP + 4} y2={95} />
              <Cross cx={x + COL + GAP / 2} cy={95} />
            </g>
          ))}
          <Badge cx={xs[1] + COL + GAP / 2} cy={70} n={2} />

          {/* 1. Siloed data: gaps between the stores */}
          {xs.slice(0, -1).map((x) => (
            <g key={`d${x}`}>
              <line className="ln dash" x1={x + COL - 10} y1={182} x2={x + COL + 4} y2={182} />
              <line className="ln dash" x1={x + COL + GAP - 4} y1={182} x2={x + COL + GAP + 10} y2={182} />
              <Cross cx={x + COL + GAP / 2} cy={182} />
            </g>
          ))}
          <Badge cx={xs[0] + COL + GAP / 2} cy={157} n={1} />

          {/* 3. Governance blockers: every pilot stops at the gate */}
          {xs.map((x) => (
            <line key={`g${x}`} className="ln dash" x1={x + COL / 2} y1={214} x2={x + COL / 2} y2={250} />
          ))}
          <line className="ln-hl" x1={-2} y1={256} x2={422} y2={256} strokeWidth={2.5} />
          {xs.map((x) => (
            <line key={`b${x}`} className="ln" x1={x + COL / 2 - 8} y1={250} x2={x + COL / 2 + 8} y2={250} />
          ))}
          <Badge cx={xs[3] + COL + 2} cy={238} n={3} />

          {/* 4. No path to production */}
          <path className="ln dash" d="M210 262 V 292" />
          <Cross cx={210} cy={300} r={5} />
          <Box x={130} y={318} w={160} h={44} label="Production" muted />
          <Badge cx={238} cy={298} n={4} />
        </g>
      )}
    </svg>
  );
}
