import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n";
import { Heading, ImpactStandardsFootprint, ContactCta } from "@/components/sections/Sections";
export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params; if (!isLocale(raw)) notFound(); const dict = getDictionary(raw); const p = dict.pages.about;
  return <><section className="mx-auto max-w-7xl px-4 py-14 sm:px-6"><Heading index="01" title={p.title} sub={p.intro} />
    <div className="grid gap-8 lg:grid-cols-2">{p.body.map(t => <p key={t} className="text-base leading-9 text-ink2">{t}</p>)}</div>
    <div className="mt-12 grid gap-px border border-line bg-line md:grid-cols-3">{p.values.map(v => <article key={v.title} className="bg-canvas p-6"><h2 className="font-bold">{v.title}</h2><p className="mt-3 text-sm leading-7 text-ink2">{v.body}</p></article>)}</div></section>
    <ImpactStandardsFootprint dict={dict} /><ContactCta locale={raw} dict={dict} /></>;
}
