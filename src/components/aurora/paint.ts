/*
 * Aurora painting, ported from thomas-mendes.com (src/aurora.js and
 * src/hero-lines.js) so both sites share the same light.
 *
 * Desktop: three small streak canvases (64 rows tall, stretched by CSS)
 * shimmer over a soft coral-and-blue glow.
 * Phones: one picture of fine light lines, painted once, that never animates.
 */

type Ctx = CanvasRenderingContext2D;

const ROWS = 64;

/** Each streak is a full-height column; the fade towards the top is baked in. */
export function paintStreaks(canvas: HTMLCanvasElement, width: number, rgb: string, maxAlpha: number, density: number) {
  canvas.width = width;
  canvas.height = ROWS;
  const context = canvas.getContext("2d");
  if (!context) return;
  for (let x = 0; x < width; ) {
    const span = 1 + Math.floor(Math.random() ** 2 * 9);
    if (Math.random() < density) {
      context.fillStyle = `rgba(${rgb}, ${(Math.random() ** 1.6 * maxAlpha).toFixed(3)})`;
      context.fillRect(x, 0, span, ROWS);
    }
    x += span;
  }
  const fade = context.createLinearGradient(0, 0, 0, ROWS);
  fade.addColorStop(0.14, "rgba(0, 0, 0, 0)");
  fade.addColorStop(0.62, "rgba(0, 0, 0, 1)");
  context.globalCompositeOperation = "destination-in";
  context.fillStyle = fade;
  context.fillRect(0, 0, width, ROWS);
}

/* ---------- Phones ---------- */

function random(seed: number) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

type Band = [centre: number, halfWidth: number, height: number, strength: number];

// Soft bands of brightness standing on the bottom edge, so the lines lift and fade in groups.
const BANDS: Record<"fine" | "wide", Band[]> = {
  fine: [[0.02, 0.1, 1.2, 0.95], [0.2, 0.13, 0.95, 0.8], [0.34, 0.08, 1.3, 0.95], [0.5, 0.15, 0.8, 0.75], [0.66, 0.09, 1.25, 0.95], [0.8, 0.14, 0.9, 0.8], [0.95, 0.09, 1.2, 0.95]],
  wide: [[0.08, 0.2, 1.2, 0.9], [0.4, 0.24, 1.3, 0.85], [0.72, 0.2, 1.15, 0.9], [0.98, 0.18, 1.3, 0.85]],
};

function layer(W: number, H: number, scale: number): [HTMLCanvasElement, Ctx] {
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(W * scale);
  canvas.height = H;
  const g = canvas.getContext("2d") as Ctx;
  g.scale(scale, 1);
  return [canvas, g];
}

type LineFn = (x: number, w: number, h: number, alpha: number, mid?: number) => void;

// Lines of uneven width and height that fade as they rise, lit by `colour`, brighter where a band stands behind them.
function lines(
  W: number, H: number, scale: number, seed: number,
  colour: (g: Ctx) => void, bands: Band[],
  draw: (rnd: () => number, line: LineFn) => void,
) {
  const [canvas, g] = layer(W, H, scale);
  const rnd = random(seed);
  const line: LineFn = (x, w, h, alpha, mid) => {
    const fade = g.createLinearGradient(0, H - h, 0, H);
    fade.addColorStop(0, "rgba(0,0,0,0)");
    if (mid) fade.addColorStop(0.5, `rgba(0,0,0,${(alpha * mid).toFixed(3)})`);
    fade.addColorStop(1, `rgba(0,0,0,${alpha.toFixed(3)})`);
    g.fillStyle = fade;
    g.fillRect(x, H - h, w, h);
  };
  draw(rnd, line);
  const [lightCanvas, light] = layer(W, H, scale);
  light.fillStyle = "rgba(0,0,0,0.42)";
  light.fillRect(0, 0, W, H);
  for (const [cx, rx, ry, a] of bands) {
    light.save();
    light.translate(cx * W, H);
    light.scale(rx * W, ry * H);
    const glow = light.createRadialGradient(0, 0, 0, 0, 0, 1);
    glow.addColorStop(0, `rgba(0,0,0,${a})`);
    glow.addColorStop(0.48, `rgba(0,0,0,${a * 0.5})`);
    glow.addColorStop(1, "rgba(0,0,0,0)");
    light.fillStyle = glow;
    light.fillRect(-1, -1, 2, 1);
    light.restore();
  }
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.globalCompositeOperation = "destination-in";
  g.drawImage(lightCanvas, 0, 0);
  g.globalCompositeOperation = "source-in";
  g.scale(scale, 1);
  colour(g);
  return canvas;
}

export function paintPhoneLines(canvas: HTMLCanvasElement, W: number, H: number) {
  const scale = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = Math.round(W * scale);
  canvas.height = H;
  const g = canvas.getContext("2d");
  if (!g) return;
  const across = (stops: [number, string][]) => (c: Ctx) => {
    const beam = c.createLinearGradient(0, 0, W, 0);
    for (const [at, value] of stops) beam.addColorStop(at, value);
    c.fillStyle = beam;
    c.fillRect(0, 0, W, H);
  };

  // The glow along the bottom edge.
  g.save();
  g.scale(scale, 1);
  g.globalAlpha = 0.78;
  for (const [rx, ry, rgb, a] of [[1.15, 0.36, "2,151,222", 0.36], [0.7, 0.15, "252,115,77", 0.55]] as const) {
    g.save();
    g.translate(W / 2, H);
    g.scale(rx * W * 0.5, ry * H);
    const glow = g.createRadialGradient(0, 0, 0, 0, 0, 1);
    glow.addColorStop(0, `rgba(${rgb},${a})`);
    glow.addColorStop(1, `rgba(${rgb},0)`);
    g.fillStyle = glow;
    g.fillRect(-1, -1, 2, 1);
    g.restore();
  }
  g.restore();

  // Wide, soft columns low down.
  const wideH = Math.min(250, H);
  const wide = lines(
    W, wideH, scale, 31,
    across([[0, "rgba(2,151,222,0.28)"], [0.26, "rgba(2,151,222,0.6)"], [0.53, "rgba(81,181,223,0.5)"], [0.86, "rgba(252,115,77,0.62)"], [1, "rgba(252,115,77,0.5)"]]),
    BANDS.wide,
    (rnd, line) => {
      for (let x = 0; x < W; ) {
        const w = 7 + rnd() * 19;
        if (rnd() < 0.7) line(x, w, (0.3 + rnd() * 0.7) * wideH, 0.18 + rnd() * 0.82);
        x += w + rnd() * 3;
      }
    },
  );
  g.drawImage(wide, 0, H - wideH);

  // Fine lines: most stay low, a few reach high. Blue to orange low down, cyan only higher up.
  const fine = lines(
    W, H, scale, 11,
    (c) => {
      across([[0, "rgba(2,151,222,0.25)"], [0.32, "rgba(2,151,222,0.95)"], [0.56, "rgba(81,181,223,0.95)"], [0.89, "rgba(252,115,77,0.98)"], [1, "rgba(252,115,77,0.75)"]])(c);
      const upper = c.createLinearGradient(0, H, 0, 0);
      upper.addColorStop(0.24, "rgba(104,194,234,0)");
      upper.addColorStop(0.5, "rgba(104,194,234,1)");
      c.globalCompositeOperation = "source-atop";
      c.fillStyle = upper;
      c.fillRect(0, 0, W, H);
    },
    BANDS.fine,
    (rnd, line) => {
      for (let x = 0; x < W; ) {
        const w = 1 + rnd() * 1.5;
        if (rnd() < 0.78) line(x, w, H * (0.2 + 0.8 * rnd() ** 1.5), 0.35 + rnd() * 0.65, 0.5);
        x += w + 1.2 + rnd() * 4.2;
      }
      for (let x = 0; x < W; ) {
        const w = 1.5 + rnd() * 2.5;
        if (rnd() < 0.6) line(x, w, Math.min(H, 70 + rnd() * 130), 0.3 + rnd() * 0.7, 0.5);
        x += w + rnd() * 5;
      }
    },
  );
  g.drawImage(fine, 0, 0);
}
