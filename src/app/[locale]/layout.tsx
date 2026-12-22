import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ThemeProvider } from "next-themes";
import "../globals.css";
import { isLocale, localeDir, locales, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";

/* NOTE: No Vazir/Vazirmatn. Fonts are self-hosted via Fontsource (imported in globals.css) so
   `npm run build` never fetches a CDN. fa slot is IranYekanX/Peyda/Dana-ready via --font-sans-fa
   in tokens.css; IBM Plex Sans Arabic is the build-safe fallback. en: Plus Jakarta Sans + JetBrains Mono. */
export function generateStaticParams() { return locales.map(locale => ({ locale })); }
export const metadata: Metadata = { title: "Noor Energy | نور انرژی", description: "Utility-scale solar EPC — engineering, procurement, construction & operations." };

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale: Locale = raw;
  const dict = getDictionary(locale);
  return (
    <html lang={locale} dir={localeDir[locale]} suppressHydrationWarning>
      <body className="min-h-screen antialiased">
        <ThemeProvider attribute="data-theme" defaultTheme="system" enableSystem disableTransitionOnChange>
          <SiteHeader locale={locale} dict={dict} />
          <main>{children}</main>
          <SiteFooter dict={dict} />
        </ThemeProvider>
      </body>
    </html>
  );
}
