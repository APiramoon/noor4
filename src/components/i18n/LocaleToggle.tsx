"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "@/i18n/config";
import { otherLocale, localeLabel } from "@/i18n/config";
export default function LocaleToggle({ locale }: { locale: Locale }) {
  const pathname = usePathname() || `/${locale}`;
  const target = otherLocale(locale);
  const swapped = pathname.replace(new RegExp(`^/${locale}(?=/|$)`), `/${target}`);
  return <Link href={swapped} hrefLang={target} className="inline-flex h-9 items-center border border-line px-3 text-sm hover:border-amber-brand" onClick={() => { document.cookie = `NEXT_LOCALE=${target};path=/;max-age=31536000`; }}>{localeLabel[target]}</Link>;
}
