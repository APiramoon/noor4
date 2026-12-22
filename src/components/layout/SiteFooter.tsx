import type { Dictionary } from "@/i18n/types";
import { GeometricMark } from "@/components/brand/BrandLogo";
export default function SiteFooter({ dict }: { dict: Dictionary }) {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div><div className="flex items-center gap-3"><GeometricMark /><strong>{dict.brand.name}</strong></div>
          <p className="mt-4 max-w-sm text-sm leading-7 text-ink2">{dict.footer.body}</p>
          <p className="tnum mt-4 text-sm text-ink2" dir="ltr">{dict.emergency.phone} · {dict.emergency.email}</p></div>
        {dict.footer.columns.map(c => (
          <nav key={c.title} aria-label={c.title}><h3 className="text-sm font-bold">{c.title}</h3>
            <ul className="mt-4 space-y-2 text-sm text-ink2">{c.links.map(l => <li key={l}>{l}</li>)}</ul></nav>
        ))}
      </div>
      <div className="border-t border-line py-4 text-center text-xs text-ink2">{dict.footer.rights}</div>
    </footer>
  );
}
