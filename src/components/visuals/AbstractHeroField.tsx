"use client";
import { useEffect, useRef } from "react";

/** Deterministic solar-lattice SVG + subtle canvas scan line. No photos, no gradients-as-decoration. */
export default function AbstractHeroField() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current; if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d"); if (!ctx) return;
    let raf = 0; let t = 0;
    const draw = () => {
      const w = canvas.width = canvas.offsetWidth; const h = canvas.height = canvas.offsetHeight;
      ctx.clearRect(0, 0, w, h); t += 0.004;
      ctx.strokeStyle = "rgba(217,119,6,0.35)"; ctx.lineWidth = 1;
      const y = ((t % 1) * h);
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, []);
  const rows = Array.from({ length: 7 }, (_, r) => r);
  const cols = Array.from({ length: 12 }, (_, c) => c);
  return (
    <div className="relative h-full min-h-[320px] w-full overflow-hidden border border-line bg-surface" aria-hidden="true">
      <svg viewBox="0 0 600 420" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice">
        {rows.map(r => cols.map(c => (
          <rect key={`${r}-${c}`} x={20 + c * 47} y={30 + r * 52} width="38" height="42"
            fill={ (r + c) % 5 === 0 ? "var(--amber)" : "none"} fillOpacity={(r+c)%5===0?0.75:0}
            stroke="var(--teal)" strokeOpacity="0.45" strokeWidth="1" transform={`skewY(-4)`} />
        )))}
        <path d="M0 380 L180 300 L360 340 L600 240" fill="none" stroke="var(--amber)" strokeWidth="2" />
        <path d="M0 400 L200 330 L400 360 L600 280" fill="none" stroke="var(--ink)" strokeOpacity="0.35" strokeWidth="1" />
        <circle cx="470" cy="72" r="26" fill="none" stroke="var(--amber)" strokeWidth="2" />
        <circle cx="470" cy="72" r="4" fill="var(--amber)" />
      </svg>
      <canvas ref={ref} className="absolute inset-0 h-full w-full" />
      <div className="tnum absolute bottom-3 start-3 text-[11px] text-ink2">LAT 35.68 · IRR 5.8 kWh/m²·day</div>
    </div>
  );
}
