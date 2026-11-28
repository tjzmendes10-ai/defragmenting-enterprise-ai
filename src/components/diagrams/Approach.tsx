/* Section 5: Lighthouse -> Connect -> Scale, each with a small glyph. */

function Glyph({ step }: { step: 1 | 2 | 3 }) {
  return (
    <svg className="dg" style={{ width: 96, height: 48 }} viewBox="0 0 96 48" aria-hidden="true">
      {step === 1 && (
        <g>
          <rect className="ln soft" x={38} y={14} width={20} height={20} rx={4} />
          <path className="ln" d="M48 4 V9 M48 39 V44 M28 24 H33 M63 24 H68 M34 10 l3 3 M62 10 l-3 3 M34 38 l3 -3 M62 38 l-3 -3" />
        </g>
      )}
      {step === 2 && (
        <g>
          <rect className="ln soft" x={14} y={6} width={18} height={18} rx={4} />
          <rect className="ln" x={39} y={6} width={18} height={18} rx={4} />
          <rect className="ln" x={64} y={6} width={18} height={18} rx={4} />
          <path className="ln" d="M23 24 V36 M48 24 V36 M73 24 V36" />
          <line className="ln" x1={10} y1={38} x2={86} y2={38} strokeWidth={2.5} />
        </g>
      )}
      {step === 3 && (
        <g>
          {[0, 1, 2, 3].map((c) =>
            [0, 1].map((r) => (
              <rect key={`${c}${r}`} className="ln soft" x={8 + c * 21} y={4 + r * 16} width={16} height={12} rx={3} />
            )),
          )}
          <line className="ln" x1={6} y1={40} x2={90} y2={40} strokeWidth={2.5} />
          <path className="ln" d="M16 32 V40 M37 32 V40 M58 32 V40 M79 32 V40" />
        </g>
      )}
    </svg>
  );
}

const steps = [
  { title: "Start with one lighthouse:", body: "one critical process, clear KPIs, taken all the way to production." },
  { title: "Connect:", body: "link that work to the data and tools already in place." },
  { title: "Scale:", body: "reuse what works across departments." },
] as const;

export function Approach() {
  return (
    <ol className="grid gap-4 md:grid-cols-3 md:gap-0">
      {steps.map((s, i) => (
        <li key={s.title} className="relative flex flex-col gap-3 rounded-[var(--radius-card)] border border-line bg-surface p-5 md:mr-8 md:last:mr-0">
          <div className="flex items-center justify-between">
            <Glyph step={(i + 1) as 1 | 2 | 3} />
            <span className="font-heading text-2xl font-medium text-accent" aria-hidden="true">{i + 1}</span>
          </div>
          <p className="text-[0.975rem] leading-relaxed text-muted">
            <strong className="font-semibold text-ink">{s.title}</strong> {s.body}
          </p>
          {i < steps.length - 1 && (
            <span aria-hidden="true" className="absolute top-1/2 -right-7 hidden -translate-y-1/2 text-accent md:block">
              →
            </span>
          )}
        </li>
      ))}
    </ol>
  );
}
