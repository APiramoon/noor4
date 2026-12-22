import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";
import BrandLogo from "@/components/brand/BrandLogo";
import LocaleToggle from "@/components/i18n/LocaleToggle";
import ThemeToggle from "@/components/theme/ThemeToggle";

export default function SiteHeader({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const links = [
    { href: `/${locale}`, label: dict.nav.home }, { href: `/${locale}/services`, label: dict.nav.services },
    { href: `/${locale}/projects`, label: dict.nav.projects }, { href: `/${locale}/about`, label: dict.nav.about },
    { href: `/${locale}/contact`, label: dict.nav.contact },
  ];
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href={`/${locale}`} aria-label={dict.brand.name}><BrandLogo name={dict.brand.name} /></Link>
        <nav className="hidden items-center gap-6 text-sm lg:flex" aria-label="Main">
          {links.map(l => <Link key={l.href} href={l.href} className="hover:text-amber-brand">{l.label}</Link>)}
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle label={dict.ui.theme} /><LocaleToggle locale={locale} />
          <Link href={`/${locale}/contact`} className="hidden h-9 items-center bg-ink px-4 text-sm font-semibold text-canvas sm:inline-flex">{dict.nav.cta}</Link>
        </div>
      </div>
      <nav className="flex gap-5 overflow-x-auto border-t border-line px-4 py-2 text-sm lg:hidden" aria-label="Mobile">
        {links.map(l => <Link key={l.href} href={l.href} className="whitespace-nowrap">{l.label}</Link>)}
      </nav>
    </header>
  );
}
