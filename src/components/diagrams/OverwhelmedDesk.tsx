/*
 * One person at a desk, overwhelmed by a swirl of generic app windows and
 * chat bubbles. Tool names are plain text labels only (no logos). The four
 * best-known sit in front; the rest shrink and fade into the background.
 */

type Item = {
  label: string;
  x: number; // centre
  y: number;
  w: number;
  h: number;
  rot: number;
  o: number; // opacity
  fs: number; // font size
  kind: "window" | "bubble";
};

// Back layer, drawn first: smaller and progressively fainter.
const back: Item[] = [
  { label: "+ dozens more", x: 300, y: 22, w: 108, h: 26, rot: 0, o: 0.22, fs: 10, kind: "bubble" },
  { label: "Midjourney", x: 70, y: 40, w: 84, h: 30, rot: -8, o: 0.2, fs: 10, kind: "window" },
  { label: "UiPath", x: 528, y: 44, w: 72, h: 30, rot: 7, o: 0.2, fs: 10, kind: "window" },
  { label: "Zapier", x: 200, y: 50, w: 70, h: 28, rot: 5, o: 0.26, fs: 10, kind: "bubble" },
  { label: "Glean", x: 410, y: 58, w: 66, h: 28, rot: -6, o: 0.26, fs: 10, kind: "window" },
  { label: "ServiceNow AI", x: 46, y: 118, w: 92, h: 30, rot: 6, o: 0.3, fs: 10, kind: "window" },
  { label: "Contact-centre bot", x: 560, y: 118, w: 112, h: 30, rot: -5, o: 0.3, fs: 10, kind: "bubble" },
  { label: "Salesforce Agentforce", x: 138, y: 92, w: 128, h: 32, rot: -4, o: 0.36, fs: 11, kind: "window" },
  { label: "Cursor", x: 478, y: 96, w: 72, h: 32, rot: 6, o: 0.36, fs: 11, kind: "window" },
  { label: "GitHub Copilot", x: 300, y: 78, w: 104, h: 32, rot: 2, o: 0.4, fs: 11, kind: "window" },
  { label: "DeepSeek", x: 40, y: 196, w: 76, h: 32, rot: -7, o: 0.42, fs: 11, kind: "bubble" },
  { label: "Grok", x: 566, y: 200, w: 62, h: 32, rot: 8, o: 0.42, fs: 11, kind: "window" },
  { label: "Meta AI", x: 74, y: 264, w: 76, h: 32, rot: 5, o: 0.48, fs: 11, kind: "window" },
  { label: "Mistral Le Chat", x: 528, y: 268, w: 108, h: 32, rot: -5, o: 0.5, fs: 11, kind: "bubble" },
  { label: "Perplexity", x: 300, y: 128, w: 92, h: 34, rot: -3, o: 0.55, fs: 12, kind: "window" },
];

// Front layer: full strength and readable.
const front: Item[] = [
  { label: "Claude", x: 166, y: 166, w: 132, h: 60, rot: -6, o: 1, fs: 17, kind: "window" },
  { label: "ChatGPT", x: 436, y: 164, w: 136, h: 60, rot: 5, o: 1, fs: 17, kind: "window" },
  { label: "Microsoft Copilot", x: 176, y: 248, w: 178, h: 58, rot: 4, o: 1, fs: 16, kind: "window" },
  { label: "Gemini", x: 426, y: 250, w: 124, h: 56, rot: -5, o: 1, fs: 17, kind: "bubble" },
];

function Shape({ it }: { it: Item }) {
  const { w, h } = it;
  const x0 = -w / 2;
  const y0 = -h / 2;
  const bar = Math.max(8, h * 0.24);
  return (
    <g transform={`translate(${it.x} ${it.y}) rotate(${it.rot})`} opacity={it.o}>
      {it.kind === "window" ? (
        <>
          <rect className="ln bg" x={x0} y={y0} width={w} height={h} rx={5} />
          <line className="ln" x1={x0} y1={y0 + bar} x2={x0 + w} y2={y0 + bar} />
          <circle className={it.o === 1 ? "dot" : "dot-ln"} cx={x0 + 7} cy={y0 + bar / 2} r={1.6} />
          <circle className={it.o === 1 ? "dot" : "dot-ln"} cx={x0 + 13} cy={y0 + bar / 2} r={1.6} />
          <text
            x={0}
            y={y0 + bar + (h - bar) / 2}
            textAnchor="middle"
            dominantBaseline="central"
            fontSize={it.fs}
            className={it.o === 1 ? "t-ink lbl-front" : undefined}
          >
            {it.label}
          </text>
        </>
      ) : (
        <>
          <path
            className="ln bg"
            d={`M${x0 + 8} ${y0} H${x0 + w - 8} Q${x0 + w} ${y0} ${x0 + w} ${y0 + 8} V${y0 + h - 8} Q${x0 + w} ${y0 + h} ${x0 + w - 8} ${y0 + h} H${x0 + 26} L${x0 + 14} ${y0 + h + 9} L${x0 + 16} ${y0 + h} H${x0 + 8} Q${x0} ${y0 + h} ${x0} ${y0 + h - 8} V${y0 + 8} Q${x0} ${y0} ${x0 + 8} ${y0} Z`}
          />
          <text
            x={0}
            y={0}
            textAnchor="middle"
            dominantBaseline="central"
            fontSize={it.fs}
            className={it.o === 1 ? "t-ink lbl-front" : undefined}
          >
            {it.label}
          </text>
        </>
      )}
    </g>
  );
}

const allNames = [...front, ...back].map((i) => i.label.replace("+ ", "and ")).join(", ");

export function OverwhelmedDesk() {
  return (
    <svg
      className="dg"
      viewBox="0 0 600 450"
      role="img"
      aria-label={`A person at a desk, hands raised, surrounded by a swirl of AI tool windows and chat bubbles: ${allNames}.`}
    >
      {/* The swirl */}
      <path
        className="ln dash"
        opacity={0.35}
        d="M300 330 C 150 330 90 250 120 180 C 160 90 440 70 500 160 C 550 240 470 320 380 300 C 300 285 260 220 300 190"
      />

      {back.map((it) => (
        <Shape key={it.label} it={it} />
      ))}

      {/* The person: head, shoulders, hands raised. No facial detail. */}
      <g>
        <circle className="ln bg" cx={300} cy={336} r={17} />
        <path className="ln bg" d="M258 404 C 258 374 274 362 300 362 C 326 362 342 374 342 404" />
        <path className="ln" d="M268 380 L 246 342 M 332 380 L 354 342" />
        <circle className="ln bg" cx={244} cy={337} r={5} />
        <circle className="ln bg" cx={356} cy={337} r={5} />
        {/* small "overwhelmed" marks */}
        <path className="ln-hl" d="M283 310 l-4 -7 M300 306 v-8 M317 310 l4 -7" />
      </g>

      {/* Desk and laptop */}
      <line className="ln" x1={170} y1={404} x2={430} y2={404} />
      <path className="ln bg" d="M272 404 L 280 386 H 320 L 328 404 Z" />
      <line className="ln-muted" x1={190} y1={404} x2={190} y2={444} />
      <line className="ln-muted" x1={410} y1={404} x2={410} y2={444} />

      {front.map((it) => (
        <Shape key={it.label} it={it} />
      ))}
    </svg>
  );
}
