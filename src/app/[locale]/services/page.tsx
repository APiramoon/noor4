import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n";
import { Capabilities, Process, ContactCta, Heading } from "@/components/sections/Sections";
export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params; if (!isLocale(raw)) notFound(); const dict = getDictionary(raw);
  return <><section className="mx-auto max-w-7xl px-4 pt-14 sm:px-6"><Heading index="01" title={dict.pages.services.title} sub={dict.pages.services.intro} /></section><Capabilities dict={dict} full /><Process dict={dict} /><ContactCta locale={raw} dict={dict} /></>;
}
