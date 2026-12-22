"use client";

import { useEffect, useRef } from "react";

// Takes over from the hero's ASCII art in the top bar: faint waves running left to right over a drifting gradient.
const RAMP = " .:-=+";
const FPS = 60;
const DENSE = 3; // ramp step where the darker tone starts

export function NavGlyphs({ active }: { active: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || !active) return;

    const css = getComputedStyle(canvas);
    const tones = ["--glyph-1", "--glyph-2"].map((v) =>
      css.getPropertyValue(v).trim()
    );
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let cols = 0;
    let rows = 0;
    let rowHeight = 0;
    let last = 0;
    let raf = 0;

    const draw = (now: number) => {
      last = now;
      // wall clock, so the waves carry on from one handbook to the next
      const t = (performance.timeOrigin + now) / 1000;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let y = 0; y < rows; y++) {
        const lines = ["", ""];
        for (let x = 0; x < cols; x++) {
          const wave =
            (Math.sin(x * 0.16 - y * 0.6 - t * 1.7) +
              Math.sin(x * 0.07 + y * 0.5 - t * 0.9) +
              Math.sin(x * 0.27 + y * 0.9 - t * 2.3)) /
            3;
          const c = Math.max(0, Math.floor((0.3 + wave * 0.5) * RAMP.length));
          const dense = c >= DENSE;
          lines[0] += dense ? " " : RAMP[c];
          lines[1] += dense ? RAMP[c] : " ";
        }
        lines.forEach((line, i) => {
          ctx.fillStyle = tones[i];
          ctx.fillText(line, 0, y * rowHeight);
        });
      }
    };

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (now - last >= 1000 / FPS - 2) draw(now);
    };

    const ro = new ResizeObserver(() => {
      const { width, height } = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 3);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.scale(dpr, dpr);
      ctx.font = `500 ${window.innerWidth < 640 ? 5 : 8.5}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;
      ctx.textBaseline = "top";
      const charWidth = ctx.measureText("=").width;
      rowHeight = Math.round(charWidth * 1.7);
      cols = Math.ceil(width / charWidth);
      rows = Math.ceil(height / rowHeight);
      draw(performance.now());
    });
    ro.observe(canvas);
    if (!still) raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [active]);

  return (
    <div className={`nav__live${active ? " is-on" : ""}`} aria-hidden>
      <canvas ref={ref} className="logo-field" />
    </div>
  );
}
