"use client";
import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
export default function ThemeToggle({ label }: { label: string }) {
  const { theme, setTheme } = useTheme(); const [m, setM] = useState(false);
  useEffect(() => setM(true), []);
  if (!m) return <span className="h-9 w-20 border border-line" aria-hidden="true" />;
  return (
    <label className="inline-flex items-center gap-2 text-xs text-ink2">{label}
      <select aria-label={label} value={theme ?? "system"} onChange={e => setTheme(e.target.value)} className="h-9 border border-line bg-surface px-2 text-ink">
        <option value="light">Light</option><option value="dark">Dark</option><option value="system">System</option>
      </select>
    </label>
  );
}
