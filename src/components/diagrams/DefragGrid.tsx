"use client";

import { useEffect, useRef } from "react";

/*
 * A quiet nod to disk defragmentation: thin-outlined blocks start scattered
 * and slide, once and slowly, into neat order. Reduced motion (and no JS)
 * shows the ordered state straight away.
 */

const COLS = 16;
const ROWS = 5;
const SIZE = 22;
const GAP = 8;
const W = COLS * SIZE + (COLS - 1) * GAP;
const H = ROWS * SIZE + (ROWS - 1) * GAP;

// Small deterministic PRNG so server and client render identical markup.
function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type Block = { x: number; y: number; dx: number; dy: number; r: number; delay: number; kind: "hot" | "file" | "free" | "empty" };

const blocks: Block[] = (() => {
  const rand = mulberry32(7);
  const out: Block[] = [];
  // In the ordered state, "file" blocks fill the first slots contiguously,
  // then a run of outlined "free" blocks, then faint empty slots.
  const hot = 6; // a short coral run: the highlight, as on the portfolio
  const files = 34;
  const free = 30;
  for (let i = 0; i < COLS * ROWS; i++) {
    const col = i % COLS;
    const row = Math.floor(i / COLS);
    const x = col * (SIZE + GAP);
    const y = row * (SIZE + GAP);
    // Scattered start: a random slot somewhere else on the grid, plus jitter.
    const tc = Math.floor(rand() * COLS);
    const tr = Math.floor(rand() * ROWS);
    const dx = (tc - col) * (SIZE + GAP) + (rand() - 0.5) * 18;
    const dy = (tr - row) * (SIZE + GAP) + (rand() - 0.5) * 18;
    const r = (rand() - 0.5) * 24;
    const kind = i < hot ? "hot" : i < files ? "file" : i < files + free ? "free" : "empty";
    out.push({ x, y, dx, dy, r, delay: Math.round(rand() * 900), kind });
  }
  return out;
})();

export function DefragGrid() {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // Let the scattered state paint first, then settle into order once.
    const t = window.setTimeout(() => el.classList.add("is-ordered"), 500);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <svg
      ref={ref}
      className="dg defrag"
      viewBox={`-12 -12 ${W + 24} ${H + 24}`}
      role="img"
      aria-label="Small scattered blocks sliding into neat, ordered rows, like a disk being defragmented."
    >
      {blocks.map((b, i) => (
        <rect
          key={i}
          className={
            b.kind === "hot"
              ? "blk ln soft"
              : b.kind === "file"
                ? "blk ln soft-blue"
                : b.kind === "free"
                  ? "blk ln"
                  : "blk ln-muted"
          }
          x={b.x}
          y={b.y}
          width={SIZE}
          height={SIZE}
          rx={3}
          style={
            {
              "--dx": `${b.dx.toFixed(1)}px`,
              "--dy": `${b.dy.toFixed(1)}px`,
              "--r": `${b.r.toFixed(1)}deg`,
              "--delay": `${b.delay}ms`,
            } as React.CSSProperties
          }
        />
      ))}
    </svg>
  );
}
