import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n";
import { Heading } from "@/components/sections/Sections";
export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params; if (!isLocale(raw)) notFound(); const dict = getDictionary(raw); const p = dict.pages.contact;
  const input = "w-full border border-line bg-surface px-4 py-3 text-sm";
  return <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6"><Heading index="01" title={p.title} sub={p.intro} />
    <div className="grid gap-10 lg:grid-cols-5"><form className="grid gap-4 lg:col-span-3" action="#" method="post">
      <label className="grid gap-2 text-sm">{p.name}<input required name="name" className={input} /></label>
      <div className="grid gap-4 sm:grid-cols-2"><label className="grid gap-2 text-sm">{p.email}<input required type="email" name="email" dir="ltr" className={input} /></label>
      <label className="grid gap-2 text-sm">{p.company}<input name="company" className={input} /></label></div>
      <label className="grid gap-2 text-sm">{p.message}<textarea required name="message" rows={6} className={input} /></label>
      <button className="justify-self-start bg-amber-brand px-7 py-3 font-semibold text-white" type="submit">{p.submit}</button>
      <p className="text-xs text-ink2">{p.note}</p></form>
    <aside className="lg:col-span-2"><h2 className="font-bold">{p.office}</h2><p className="mt-3 text-sm leading-7 text-ink2">{p.address}</p>
      <div className="mt-8 border border-amber-brand p-5"><h3 className="font-bold">{dict.emergency.title}</h3><p className="tnum mt-3 text-sm" dir="ltr">{dict.emergency.phone}<br />{dict.emergency.email}</p></div></aside></div></section>;
}
