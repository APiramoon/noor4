import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n";
import { ProjectTable, ContactCta, Heading } from "@/components/sections/Sections";
export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params; if (!isLocale(raw)) notFound(); const dict = getDictionary(raw);
  return <><section className="mx-auto max-w-7xl px-4 pt-14 sm:px-6"><Heading index="01" title={dict.pages.projects.title} sub={dict.pages.projects.intro} /></section><ProjectTable dict={dict} locale={raw} /><ContactCta locale={raw} dict={dict} /></>;
}
