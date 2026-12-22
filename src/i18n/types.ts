export interface Kpi { value: string; unit: string; label: string }
export interface Capability { title: string; code: string; body: string; points: string[] }
export interface Project { name: string; region: string; capacity: string; status: string; year: string; scope: string }
export interface Dictionary {
  brand: { name: string; tagline: string };
  nav: { home: string; services: string; projects: string; about: string; contact: string; cta: string };
  hero: { eyebrow: string; titleA: string; titleB: string; body: string; primary: string; secondary: string; index: string };
  kpis: Kpi[];
  sections: { capabilities: string; capabilitiesSub: string; process: string; processSub: string; projects: string; projectsSub: string; impact: string; impactSub: string; standards: string; standardsSub: string; footprint: string; footprintSub: string; contact: string; contactSub: string };
  capabilities: Capability[];
  process: { step: string; title: string; body: string }[];
  projects: Project[];
  impact: { value: string; unit: string; label: string }[];
  standards: string[];
  regions: { name: string; role: string }[];
  emergency: { title: string; body: string; phone: string; email: string };
  pages: {
    services: { title: string; intro: string };
    projects: { title: string; intro: string };
    about: { title: string; intro: string; body: string[]; values: { title: string; body: string }[] };
    contact: { title: string; intro: string; name: string; email: string; company: string; message: string; submit: string; note: string; office: string; address: string };
  };
  footer: { body: string; rights: string; columns: { title: string; links: string[] }[] };
  ui: { theme: string; language: string; viewAll: string; status: string; capacity: string; year: string; scope: string; region: string };
}
