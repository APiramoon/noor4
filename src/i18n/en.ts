import type { Dictionary } from "./types";
/* PLACEHOLDER COPY — replace with approved Noor Energy copy. Figures are illustrative. */
export const en: Dictionary = {
  brand: { name: "Noor Energy", tagline: "Utility-scale solar engineering, procurement & construction" },
  nav: { home: "Home", services: "Services", projects: "Projects", about: "About", contact: "Contact", cta: "Request a consultation" },
  hero: { eyebrow: "Utility-scale solar EPC", titleA: "Solar power,", titleB: "engineered precisely.", body: "Noor Energy delivers photovoltaic plants end to end — feasibility and design through construction, grid connection and long-term operations.", primary: "View projects", secondary: "Our capabilities", index: "01 / Introduction" },
  kpis: [
    { value: "480", unit: "MWp", label: "Built & under construction" },
    { value: "36", unit: "", label: "Utility & industrial projects" },
    { value: "98.4", unit: "%", label: "Average fleet availability" },
    { value: "12", unit: "", label: "Provinces under operations" },
  ],
  sections: { capabilities: "Full-cycle engineering & construction", capabilitiesSub: "Six integrated disciplines, from raw land to stable grid power.", process: "Delivery method", processSub: "A documented, auditable process — no guesswork.", projects: "Selected projects", projectsSub: "Utility and industrial deployments across diverse climates.", impact: "Environmental impact & efficiency", impactSub: "Measured output, not marketing promises.", standards: "Standards & certifications", standardsSub: "Documented compliance with international and national frameworks.", footprint: "Regional footprint", footprintSub: "Engineering offices and operations crews close to site.", contact: "Start a project", contactSub: "Our project development team replies within two business days." },
  capabilities: [
    { code: "01", title: "Feasibility & development", body: "Irradiance assessment, land and grid analysis, financial modelling and permitting.", points: ["Irradiance & shading studies", "Grid connection assessment", "Financial & risk modelling"] },
    { code: "02", title: "Engineering & design", body: "Electrical and structural design with 3D modelling and yield simulation.", points: ["DC/AC & MV design", "Structures & foundations", "PVsyst simulation"] },
    { code: "03", title: "Procurement", body: "Tier-1 supply with full traceability and factory quality control.", points: ["Modules, inverters, structures", "FAT / SAT inspection", "Site logistics & storage"] },
    { code: "04", title: "Construction & installation", body: "Mechanical and electrical works under HSE supervision and daily QA.", points: ["Structures & modules", "Cabling & substations", "Compressed schedules"] },
    { code: "05", title: "Grid connection & commissioning", body: "Testing, commissioning and documented handover to owner and utility.", points: ["Electrical & thermal testing", "Dispatch coordination", "Operator training"] },
    { code: "06", title: "Operations & maintenance", body: "24/7 monitoring, scheduled cleaning and performance guarantee management.", points: ["SCADA monitoring centre", "Predictive maintenance", "Monthly performance reports"] },
  ],
  process: [
    { step: "01", title: "Discover", body: "Site visit, irradiance data and grid constraints in one decision report." },
    { step: "02", title: "Design", body: "Issued-for-construction drawings, equipment lists, locked schedule." },
    { step: "03", title: "Build", body: "Execution with hold points and weekly progress reporting." },
    { step: "04", title: "Hand over & support", body: "Commissioning, as-built documentation and O&M contract." },
  ],
  projects: [
    { name: "Arg Solar Power Plant", region: "Kerman", capacity: "120 MWp", status: "Operational", year: "2024", scope: "Full EPC + O&M" },
    { name: "East Steel Industrial Complex", region: "Razavi Khorasan", capacity: "45 MWp", status: "Operational", year: "2023", scope: "Rooftop & ground" },
    { name: "Dashti Bushehr Plant", region: "Bushehr", capacity: "80 MWp", status: "Under construction", year: "2025", scope: "Full EPC" },
    { name: "Qazvin Solar Park", region: "Qazvin", capacity: "30 MWp", status: "In design", year: "2025", scope: "Development & engineering" },
  ],
  impact: [
    { value: "612", unit: "GWh", label: "Estimated annual generation" },
    { value: "410k", unit: "t CO₂", label: "Annual emissions avoided" },
    { value: "24.1", unit: "%", label: "Average module efficiency" },
    { value: "0.4", unit: "%/yr", label: "Annual degradation rate" },
  ],
  standards: ["IEC 61215 / 61730", "IEC 62446 — testing & handover", "ISO 9001:2015", "ISO 14001 / 45001", "SATBA & Tavanir grid requirements", "Project HSE-MS"],
  regions: [
    { name: "Tehran", role: "HQ & engineering" }, { name: "Kerman", role: "South-east operations hub" },
    { name: "Mashhad", role: "Eastern project support" }, { name: "Bushehr", role: "Coastal operations crew" },
  ],
  emergency: { title: "Operations & emergency support", body: "24/7 monitoring centre; critical site incidents answered within 4 hours.", phone: "+98 21 0000 0000", email: "ops@example.com" },
  pages: {
    services: { title: "Services", intro: "From feasibility to 25 years of operations — one accountable contractor for the plant's whole life." },
    projects: { title: "Projects", intro: "Utility and industrial portfolio. Capacities in MWp; statuses kept current." },
    about: { title: "About Noor Energy", intro: "An Iranian engineering firm obsessed with documentation and on-time delivery.", body: ["Noor Energy was founded by power and structural engineers with infrastructure delivery backgrounds. Instead of fragmented outsourcing, we keep core engineering, procurement and construction under one roof.", "The result: a single point of accountability, complete as-built records, and performance guaranteed in contract."], values: [{ title: "Precision before speed", body: "No hold point is ever skipped for schedule." }, { title: "Data transparency", body: "Raw monitoring data, unedited, belongs to the owner." }, { title: "Non-negotiable safety", body: "Anyone on site may stop unsafe work." }] },
    contact: { title: "Contact", intro: "Talk to us about a utility plant, industrial system or operations contract.", name: "Full name", email: "Work email", company: "Company / organisation", message: "About the project (site, approx. capacity, timeline)", submit: "Send request", note: "Demo form — until CRM integration, email ops@example.com.", office: "Head office", address: "Tehran — placeholder address, to be replaced once confirmed." },
  },
  footer: { body: "Engineering, procurement, construction and operations for utility-scale solar.", rights: "© 2025 Noor Energy — All rights reserved.", columns: [{ title: "Company", links: ["About", "Projects", "Contact"] }, { title: "Services", links: ["Engineering & design", "Construction", "Operations"] }, { title: "Support", links: ["Operations centre", "Standards", "Privacy"] }] },
  ui: { theme: "Theme", language: "Language", viewAll: "View all", status: "Status", capacity: "Capacity", year: "Year", scope: "Scope", region: "Region" },
};
