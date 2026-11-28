/* Shared shapes so every diagram uses the same vocabulary and line weight. */

export function Box({
  x, y, w, h, label, sub, filled, muted,
}: {
  x: number; y: number; w: number; h: number;
  label?: string; sub?: string; filled?: boolean; muted?: boolean;
}) {
  return (
    <g>
      <rect
        className={`${muted ? "ln-muted" : "ln"} ${filled ? "soft" : "bg"}`}
        x={x} y={y} width={w} height={h} rx={6}
      />
      {label && (
        <text
          x={x + w / 2}
          y={sub ? y + h / 2 - 8 : y + h / 2}
          textAnchor="middle"
          dominantBaseline="central"
          className="t-ink lbl"
        >
          {label}
        </text>
      )}
      {sub && (
        <text x={x + w / 2} y={y + h / 2 + 9} textAnchor="middle" dominantBaseline="central" className="t-ink lbl">
          {sub}
        </text>
      )}
    </g>
  );
}

/** A generic app window: box with a title bar. */
export function Win({ x, y, w, h, label }: { x: number; y: number; w: number; h: number; label?: string }) {
  return (
    <g>
      <rect className="ln bg" x={x} y={y} width={w} height={h} rx={5} />
      <line className="ln" x1={x} y1={y + 10} x2={x + w} y2={y + 10} />
      <circle className="dot-ln" cx={x + 6} cy={y + 5} r={1.5} />
      <circle className="dot-ln" cx={x + 11} cy={y + 5} r={1.5} />
      {label && (
        <text x={x + w / 2} y={y + 10 + (h - 10) / 2} textAnchor="middle" dominantBaseline="central" className="lbl-sm">
          {label}
        </text>
      )}
    </g>
  );
}

/** A data store (cylinder). */
export function Store({ cx, y, w, h, label }: { cx: number; y: number; w: number; h: number; label?: string }) {
  const rx = w / 2;
  const ry = 6;
  return (
    <g>
      <path
        className="ln bg"
        d={`M${cx - rx} ${y + ry} V${y + h - ry} A${rx} ${ry} 0 0 0 ${cx + rx} ${y + h - ry} V${y + ry} A${rx} ${ry} 0 0 0 ${cx - rx} ${y + ry} Z`}
      />
      <path className="ln" d={`M${cx - rx} ${y + ry} A${rx} ${ry} 0 0 0 ${cx + rx} ${y + ry}`} />
      {label && (
        <text x={cx} y={y + h / 2 + 4} textAnchor="middle" dominantBaseline="central" className="lbl-sm">
          {label}
        </text>
      )}
    </g>
  );
}

/** Simple person glyph: head and shoulders, no face. */
export function Person({ cx, cy, s = 1 }: { cx: number; cy: number; s?: number }) {
  return (
    <g transform={`translate(${cx} ${cy}) scale(${s})`}>
      <circle className="ln bg" cx={0} cy={-14} r={9} />
      <path className="ln bg" d="M-17 16 C -17 2 -9 -3 0 -3 C 9 -3 17 2 17 16" />
    </g>
  );
}

/** Numbered marker for break points. */
export function Badge({ cx, cy, n }: { cx: number; cy: number; n: number }) {
  return (
    <g>
      <circle className="dot" cx={cx} cy={cy} r={9} />
      <text x={cx} y={cy} textAnchor="middle" dominantBaseline="central" fontSize={11} fontWeight={600} style={{ fill: "var(--bg)" }}>
        {n}
      </text>
    </g>
  );
}

/** A small "x" marking a break. */
export function Cross({ cx, cy, r = 4 }: { cx: number; cy: number; r?: number }) {
  return <path className="ln-hl" d={`M${cx - r} ${cy - r} L${cx + r} ${cy + r} M${cx + r} ${cy - r} L${cx - r} ${cy + r}`} />;
}

export function Arrowhead({ id }: { id: string }) {
  return (
    <defs>
      <marker id={id} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M1 1 L9 5 L1 9" fill="none" stroke="var(--diagram-line)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      </marker>
    </defs>
  );
}
