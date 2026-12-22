import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n";
import { Hero, Capabilities, Process, ProjectTable, ImpactStandardsFootprint, ContactCta } from "@/components/sections/Sections";

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params; if (!isLocale(raw)) notFound();
  const dict = getDictionary(raw);
  return <><Hero locale={raw} dict={dict} /><Capabilities dict={dict} /><Process dict={dict} /><ProjectTable dict={dict} locale={raw} /><ImpactStandardsFootprint dict={dict} /><ContactCta locale={raw} dict={dict} /></>;
}
