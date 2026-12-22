import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";
import AbstractHeroField from "@/components/visuals/AbstractHeroField";
import AbstractCapabilityArt from "@/components/visuals/AbstractCapabilityArt";

export function Heading({ index, title, sub }: { index: string; title: string; sub: string }) {
  return <div className="mb-10 flex flex-col gap-3 border-b border-line pb-6 sm:flex-row sm:items-end sm:justify-between">
    <div><span className="tnum text-sm text-amber-brand">{index}</span><h2 className="mt-2 text-3xl font-bold leading-tight sm:text-4xl">{title}</h2></div>
    <p className="max-w-md text-sm leading-7 text-ink2">{sub}</p></div>;
}
export function Hero({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return <section className="mx-auto grid max-w-7xl gap-8 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:py-20">
    <div className="lg:col-span-6">
      <p className="tnum text-xs tracking-widest text-teal-brand">{dict.hero.index} — {dict.hero.eyebrow}</p>
      <h1 className="mt-6 text-5xl font-extrabold leading-[1.08] sm:text-6xl">{dict.hero.titleA}<br /><span className="text-amber-brand">{dict.hero.titleB}</span></h1>
      <p className="mt-6 max-w-xl text-base leading-8 text-ink2">{dict.hero.body}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href={`/${locale}/projects`} className="bg-amber-brand px-6 py-3 font-semibold text-white">{dict.hero.primary}</Link>
        <Link href={`/${locale}/services`} className="border border-line px-6 py-3 font-semibold">{dict.hero.secondary}</Link>
      </div>
    </div>
    <div className="lg:col-span-6"><AbstractHeroField /></div>
    <div className="grid grid-cols-2 border border-line lg:col-span-12 lg:grid-cols-4">
      {dict.kpis.map(k => <div key={k.label} className="border-e border-line p-5 last:border-e-0">
        <div className="tnum text-3xl font-bold">{k.value}<span className="ms-1 text-sm text-amber-brand">{k.unit}</span></div>
        <p className="mt-2 text-xs leading-5 text-ink2">{k.label}</p></div>)}
    </div>
  </section>;
}
export function Capabilities({ dict, full = false }: { dict: Dictionary; full?: boolean }) {
  const items = full ? dict.capabilities : dict.capabilities;
  return <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6"><Heading index="02" title={dict.sections.capabilities} sub={dict.sections.capabilitiesSub} />
    <div className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
      {items.map(c => <article key={c.code} className="bg-canvas p-6">
        <div className="flex items-start justify-between"><AbstractCapabilityArt code={c.code} /><span className="tnum text-sm text-ink2">{c.code}</span></div>
        <h3 className="mt-5 text-xl font-bold">{c.title}</h3><p className="mt-3 text-sm leading-7 text-ink2">{c.body}</p>
        <ul className="mt-4 space-y-1 text-sm">{c.points.map(p => <li key={p} className="flex gap-2"><span className="text-teal-brand">—</span>{p}</li>)}</ul>
      </article>)}
    </div></section>;
}
export function Process({ dict }: { dict: Dictionary }) {
  return <section className="border-y border-line bg-surface"><div className="mx-auto max-w-7xl px-4 py-16 sm:px-6"><Heading index="03" title={dict.sections.process} sub={dict.sections.processSub} />
    <ol className="grid gap-8 md:grid-cols-4">{dict.process.map(p => <li key={p.step} className="border-t-2 border-amber-brand pt-4">
      <span className="tnum text-sm text-ink2">{p.step}</span><h3 className="mt-2 font-bold">{p.title}</h3><p className="mt-2 text-sm leading-7 text-ink2">{p.body}</p></li>)}</ol></div></section>;
}
export function ProjectTable({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  return <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6"><Heading index="04" title={dict.sections.projects} sub={dict.sections.projectsSub} />
    <div className="overflow-x-auto border border-line"><table className="w-full min-w-[720px] text-start text-sm">
      <thead><tr className="border-b border-line bg-surface text-ink2">{[dict.projects[0] ? "" : "", dict.ui.region, dict.ui.capacity, dict.ui.status, dict.ui.year, dict.ui.scope].map((h,i)=><th key={i} className="p-4 text-start font-medium">{h}</th>)}</tr></thead>
      <tbody>{dict.projects.map(p => <tr key={p.name} className="border-b border-line last:border-0 hover:bg-surface">
        <td className="p-4 font-bold">{p.name}</td><td className="p-4">{p.region}</td><td className="tnum p-4">{p.capacity}</td><td className="p-4 text-teal-brand">{p.status}</td><td className="tnum p-4">{p.year}</td><td className="p-4">{p.scope}</td></tr>)}</tbody>
    </table></div>
    <Link href={`/${locale}/projects`} className="mt-5 inline-block text-sm font-semibold text-amber-brand">{dict.ui.viewAll} →</Link></section>;
}
export function ImpactStandardsFootprint({ dict }: { dict: Dictionary }) {
  return <>
    <section className="border-y border-line bg-surface"><div className="mx-auto max-w-7xl px-4 py-16 sm:px-6"><Heading index="05" title={dict.sections.impact} sub={dict.sections.impactSub} />
      <div className="grid grid-cols-2 gap-px border border-line bg-line lg:grid-cols-4">{dict.impact.map(i => <div key={i.label} className="bg-canvas p-6"><div className="tnum text-4xl font-bold">{i.value}<span className="ms-1 text-sm text-teal-brand">{i.unit}</span></div><p className="mt-2 text-sm text-ink2">{i.label}</p></div>)}</div></div></section>
    <section className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2">
      <div><Heading index="06" title={dict.sections.standards} sub={dict.sections.standardsSub} />
        <ul className="grid gap-px border border-line bg-line sm:grid-cols-2">{dict.standards.map(s => <li key={s} className="bg-canvas p-4 text-sm font-medium">{s}</li>)}</ul></div>
      <div><Heading index="07" title={dict.sections.footprint} sub={dict.sections.footprintSub} />
        <ul>{dict.regions.map(r => <li key={r.name} className="flex items-baseline justify-between border-b border-line py-4"><strong>{r.name}</strong><span className="text-sm text-ink2">{r.role}</span></li>)}</ul>
        <div className="mt-8 border border-amber-brand p-5"><h3 className="font-bold">{dict.emergency.title}</h3><p className="mt-2 text-sm leading-7 text-ink2">{dict.emergency.body}</p><p className="tnum mt-3 text-sm" dir="ltr">{dict.emergency.phone} · {dict.emergency.email}</p></div></div>
    </section>
  </>;
}
export function ContactCta({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return <section className="border-t border-line bg-ink text-canvas"><div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-14 sm:px-6 md:flex-row md:items-center md:justify-between">
    <div><span className="tnum text-sm opacity-60">08</span><h2 className="mt-2 text-3xl font-bold">{dict.sections.contact}</h2><p className="mt-2 text-sm opacity-70">{dict.sections.contactSub}</p></div>
    <Link href={`/${locale}/contact`} className="shrink-0 bg-amber-brand px-7 py-3 font-semibold text-white">{dict.nav.cta}</Link></div></section>;
}
