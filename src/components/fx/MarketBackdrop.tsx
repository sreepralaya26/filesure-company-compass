import { useEffect, useRef } from "react";

// Mirrors the --background, --bill, --bear and --gold tokens in src/styles.css.
const BG_TOP = "#06120b";
const BG_BOTTOM = "#0c2417";
const BILL = "#5fe08a";
const BEAR = "#f0625a";
const GOLD = "#e2bd55";

const STEP = 26;
const SPEED = 16;

type Candle = { o: number; h: number; l: number; c: number };

const nextCandle = (open: number): Candle => {
  const c = open + (Math.random() - 0.44) * 3;
  return { o: open, c, h: Math.max(open, c) + Math.random() * 1.4, l: Math.min(open, c) - Math.random() * 1.4 };
};

/** The still layer: banknote paper, engraved rosettes, chart grid and watermarks. */
function paintNote(w: number, h: number) {
  const note = document.createElement("canvas");
  note.width = w;
  note.height = h;
  const ctx = note.getContext("2d");
  if (!ctx) return note;

  const paper = ctx.createLinearGradient(0, 0, w, h);
  paper.addColorStop(0, BG_TOP);
  paper.addColorStop(1, BG_BOTTOM);
  ctx.fillStyle = paper;
  ctx.fillRect(0, 0, w, h);

  const size = Math.min(w, h);
  const rosettes: Array<[number, number, number, string]> = [
    [w * 0.1, h * 0.22, size * 0.42, BILL],
    [w * 0.92, h * 0.7, size * 0.48, BILL],
    [w * 0.58, h * 0.02, size * 0.3, GOLD],
  ];
  ctx.lineWidth = 0.7;
  for (const [cx, cy, radius, color] of rosettes) {
    ctx.strokeStyle = color;
    ctx.globalAlpha = 0.075;
    for (let i = 0; i < 26; i++) {
      ctx.beginPath();
      for (let a = 0; a <= Math.PI * 2 + 0.03; a += 0.025) {
        const r = radius * (0.5 + (0.5 * i) / 26) * (1 + 0.13 * Math.sin(12 * a + i * 0.36));
        const x = cx + Math.cos(a) * r;
        const y = cy + Math.sin(a) * r;
        if (a === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
  }

  ctx.globalAlpha = 0.05;
  ctx.strokeStyle = "#f3efd9";
  ctx.lineWidth = 1;
  for (let i = 0; i <= 5; i++) {
    const y = Math.round(h * (0.36 + 0.11 * i)) + 0.5;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }

  ctx.fillStyle = GOLD;
  ctx.globalAlpha = 0.05;
  ctx.font = `900 ${Math.round(size * 0.62)}px "Playfair Display", Georgia, serif`;
  ctx.textBaseline = "alphabetic";
  ctx.fillText("$", w * 0.03, h * 0.94);
  ctx.textAlign = "right";
  ctx.font = `800 ${Math.round(Math.min(w * 0.13, h * 0.3))}px "Playfair Display", Georgia, serif`;
  ctx.fillText("SENSEX", w * 0.98, h * 0.96);
  return note;
}

/** Full-page banknote paper with a drifting market chart. Decorative only: the chart is not real market data. */
export function MarketBackdrop() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let note = paintNote(1, 1);
    let candles: Candle[] = [];
    let offset = 0;
    let lo = 0;
    let hi = 1;
    let framed = false;

    const fill = () => {
      const need = Math.ceil(canvas.width / STEP) + 3;
      while (candles.length < need) candles.push(nextCandle(candles[candles.length - 1]?.c ?? 100));
    };
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      note = paintNote(canvas.width, canvas.height);
      fill();
    };
    resize();

    const pointer = { x: -999, y: -999 };
    const onMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    };
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove);

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let last = 0;

    const draw = (now: number) => {
      const dt = last ? Math.min((now - last) / 1000, 0.05) : 0;
      last = now;
      const w = canvas.width;
      const h = canvas.height;

      offset += dt * SPEED;
      while (offset >= STEP) {
        candles.shift();
        offset -= STEP;
      }
      fill();

      let min = Infinity;
      let max = -Infinity;
      for (const c of candles) {
        min = Math.min(min, c.l);
        max = Math.max(max, c.h);
      }
      if (!framed) {
        lo = min;
        hi = max;
        framed = true;
      } else {
        lo += (min - lo) * 0.04;
        hi += (max - hi) * 0.04;
      }
      const top = h * 0.36;
      const band = h * 0.55;
      const y = (v: number) => top + (1 - (v - lo) / Math.max(hi - lo, 1)) * band;

      ctx.globalAlpha = 1;
      ctx.drawImage(note, 0, 0);

      ctx.lineWidth = 1;
      candles.forEach((c, i) => {
        const x = Math.round(i * STEP - offset) + 0.5;
        const color = c.c >= c.o ? BILL : BEAR;
        ctx.globalAlpha = 0.3;
        ctx.strokeStyle = color;
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.moveTo(x + 6, y(c.h));
        ctx.lineTo(x + 6, y(c.l));
        ctx.stroke();
        const a = y(Math.max(c.o, c.c));
        const b = y(Math.min(c.o, c.c));
        ctx.fillRect(x, a, 12, Math.max(b - a, 2));
      });

      // Closing-price line with a soft fill beneath it.
      ctx.beginPath();
      candles.forEach((c, i) => {
        const x = i * STEP - offset + 6;
        if (i === 0) ctx.moveTo(x, y(c.c));
        else ctx.lineTo(x, y(c.c));
      });
      ctx.globalAlpha = 0.5;
      ctx.strokeStyle = GOLD;
      ctx.lineWidth = 1.5;
      ctx.shadowColor = GOLD;
      ctx.shadowBlur = 14;
      ctx.stroke();
      ctx.shadowBlur = 0;
      ctx.lineTo(w + STEP, h);
      ctx.lineTo(-STEP, h);
      ctx.closePath();
      const glow = ctx.createLinearGradient(0, top, 0, h);
      glow.addColorStop(0, "rgba(226, 189, 85, 0.12)");
      glow.addColorStop(1, "rgba(226, 189, 85, 0)");
      ctx.globalAlpha = 1;
      ctx.fillStyle = glow;
      ctx.fill();

      // Trading-screen crosshair that follows the pointer.
      if (pointer.x >= 0) {
        ctx.globalAlpha = 0.16;
        ctx.strokeStyle = "#f3efd9";
        ctx.lineWidth = 1;
        ctx.setLineDash([4, 6]);
        ctx.beginPath();
        ctx.moveTo(Math.round(pointer.x) + 0.5, 0);
        ctx.lineTo(Math.round(pointer.x) + 0.5, h);
        ctx.moveTo(0, Math.round(pointer.y) + 0.5);
        ctx.lineTo(w, Math.round(pointer.y) + 0.5);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      if (!still) raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);

    // The watermark uses the display font, so repaint once it has loaded.
    void document.fonts.ready.then(() => {
      note = paintNote(canvas.width, canvas.height);
      if (still) raf = requestAnimationFrame(draw);
    });

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 -z-10 h-full w-full" />;
}
