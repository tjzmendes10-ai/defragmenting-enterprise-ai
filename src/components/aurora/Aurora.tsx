"use client";

import { useEffect, useRef } from "react";
import { paintPhoneLines, paintStreaks } from "./paint";

/*
 * The thomas-mendes.com aurora, behind the hero.
 *
 * Desktop: the light sits back at the top of the page, comes up as you scroll
 * through the hero, then settles low as Section 1 arrives (same curve as the
 * portfolio's hero-scroll.js).
 * Phones: one still picture of light lines fixed to the bottom of the screen;
 * only its opacity follows the scroll. This is the version the portfolio uses
 * on phones after the animated one crashed mobile Safari.
 * Reduced motion: a fixed, calm level and nothing animates.
 */

const clamp = (v: number) => Math.max(0, Math.min(1, v));
const ease = (v: number) => {
  const t = clamp(v);
  return t * t * (3 - 2 * t);
};
const mix = (from: number, to: number, amount: number) => from + (to - from) * amount;

export function Aurora() {
  const auroraRef = useRef<HTMLDivElement>(null);
  const linesRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const aurora = auroraRef.current;
    const phoneCanvas = linesRef.current;
    const hero = document.getElementById("top");
    const next = document.getElementById("tools-h");
    if (!aurora || !phoneCanvas || !hero || !next) return;

    const root = document.documentElement;
    const narrow = window.matchMedia("(max-width: 700px)");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");

    // Desktop streaks: painted once at the window width.
    const [dark, darkB, light] = Array.from(aurora.querySelectorAll("canvas"));
    const streakWidth = Math.min(4096, Math.max(640, window.innerWidth));
    paintStreaks(dark, streakWidth, "2, 7, 10", 0.7, 0.75);
    paintStreaks(darkB, streakWidth, "2, 7, 10", 0.7, 0.75);
    paintStreaks(light, streakWidth, "255, 255, 255", 0.22, 0.4);

    let heroEnd = 0;
    let nextTop = 0;
    let phoneWidth = 0;
    let settleEnd = 1;
    let leaveFrom = 0;
    let leaveTo = 1;

    const measure = () => {
      heroEnd = hero.getBoundingClientRect().bottom + window.scrollY;
      nextTop = next.getBoundingClientRect().top + window.scrollY;
      aurora.style.setProperty("--aurora-y", `${Math.round(heroEnd)}px`);
      root.classList.toggle("has-hero-lines", narrow.matches);
      const view = window.innerHeight;
      if (narrow.matches) {
        if (window.innerWidth !== phoneWidth) {
          phoneWidth = window.innerWidth;
          const height = Math.round(Math.min(384, view * 0.55));
          phoneCanvas.style.height = `${height}px`;
          paintPhoneLines(phoneCanvas, phoneWidth, height);
        }
        settleEnd = Math.max(200, nextTop - view * 0.55);
        leaveFrom = settleEnd + view * 0.35;
        leaveTo = leaveFrom + view * 0.6;
      }
    };

    let frame = 0;
    const paint = () => {
      frame = 0;
      const y = window.scrollY;
      const view = window.innerHeight;
      if (narrow.matches) {
        const level = still.matches
          ? 0.5 * (1 - ease((y - leaveFrom) / (leaveTo - leaveFrom)))
          : (1 - 0.76 * ease(y / settleEnd)) * (1 - ease((y - leaveFrom) / (leaveTo - leaveFrom)));
        phoneCanvas.style.opacity = level.toFixed(3);
        phoneCanvas.style.visibility = level > 0.004 ? "" : "hidden";
        return;
      }
      if (still.matches) {
        root.style.setProperty("--streaks-o", "0.32");
        root.style.setProperty("--glow-o", "0.6");
        return;
      }
      // This hero is shorter than the portfolio's, so the curve is tightened:
      // full light as you leave the hero, settled once the Section 1 heading is in view.
      const rise = ease(y / (heroEnd * 0.4));
      const settle = ease((y - (nextTop - view * 0.45)) / (view * 0.45));
      root.style.setProperty("--streaks-o", mix(mix(0.32, 1, rise), 0.14, settle).toFixed(3));
      root.style.setProperty("--glow-o", mix(mix(0.6, 1, rise), 0.24, settle).toFixed(3));
    };
    const request = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };

    measure();
    paint();
    window.addEventListener("scroll", request, { passive: true });
    const ro = new ResizeObserver(() => {
      measure();
      request();
    });
    ro.observe(document.body);
    const onChange = () => {
      measure();
      request();
    };
    narrow.addEventListener("change", onChange);
    still.addEventListener("change", onChange);
    return () => {
      window.removeEventListener("scroll", request);
      ro.disconnect();
      narrow.removeEventListener("change", onChange);
      still.removeEventListener("change", onChange);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      <div ref={auroraRef} className="aurora" aria-hidden="true">
        <div className="aurora-glow" />
        <div className="aurora-curtain">
          <canvas className="aurora-streaks" height={1} />
          <canvas className="aurora-streaks aurora-streaks-b" height={1} />
          <canvas className="aurora-streaks aurora-streaks-light" height={1} />
        </div>
      </div>
      <canvas ref={linesRef} className="hero-lines" aria-hidden="true" />
    </>
  );
}
