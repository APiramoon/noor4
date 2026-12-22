"use client";
import { useState } from "react";
import { useTheme } from "next-themes";

export function GeometricMark({ size = 36 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" className="shrink-0">
      <rect x="2" y="2" width="44" height="44" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M10 34 L24 10 L38 34 Z" fill="none" stroke="var(--amber)" strokeWidth="2.5" />
      <path d="M8 28 H40 M12 22 H36" stroke="var(--teal)" strokeWidth="1.5" />
      <circle cx="24" cy="24" r="3" fill="var(--amber)" />
    </svg>
  );
}
/** Swap-ready: drops real files into /public/brand (see public/brand/README.md).
 *  Renders logo-dark.svg on light theme, logo-light.svg on dark; falls back to geometric mark on error. */
export default function BrandLogo({ name }: { name: string }) {
  const { resolvedTheme } = useTheme();
  const [failed, setFailed] = useState(false);
  const src = resolvedTheme === "dark" ? "/brand/logo-light.svg" : "/brand/logo-dark.svg";
  if (failed) return <span className="inline-flex items-center gap-3 text-ink"><GeometricMark /><span className="font-bold text-lg">{name}</span></span>;
  return (
    <span className="inline-flex items-center gap-3 text-ink">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={name} width={150} height={40} className="h-10 w-auto" onError={() => setFailed(true)} />
    </span>
  );
}
