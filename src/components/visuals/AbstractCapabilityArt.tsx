const paths: Record<string, React.ReactNode> = {
  "01": <><circle cx="50" cy="42" r="18" fill="none" stroke="var(--amber)" strokeWidth="2"/><path d="M50 10v10M50 64v10M18 42H8M92 42H82" stroke="var(--teal)" strokeWidth="1.5"/></>,
  "02": <><rect x="14" y="18" width="72" height="52" fill="none" stroke="var(--teal)" strokeWidth="1.5"/><path d="M14 44h72M50 18v52" stroke="var(--amber)" strokeWidth="1.5"/></>,
  "03": <><path d="M16 70 L50 16 L84 70 Z" fill="none" stroke="var(--amber)" strokeWidth="2"/><path d="M28 52h44" stroke="var(--teal)" strokeWidth="1.5"/></>,
  "04": <><path d="M12 76h76M20 76V36M50 76V24M80 76V44" stroke="var(--teal)" strokeWidth="1.5"/><path d="M20 36l30-12 30 20" fill="none" stroke="var(--amber)" strokeWidth="2"/></>,
  "05": <><path d="M14 50h24l8-18 12 36 8-18h20" fill="none" stroke="var(--amber)" strokeWidth="2"/><circle cx="14" cy="50" r="3" fill="var(--teal)"/><circle cx="86" cy="50" r="3" fill="var(--teal)"/></>,
  "06": <><circle cx="50" cy="46" r="26" fill="none" stroke="var(--teal)" strokeWidth="1.5"/><path d="M50 46l14-10M50 46V28" stroke="var(--amber)" strokeWidth="2"/><path d="M24 82h52" stroke="var(--ink)" strokeOpacity=".4"/></>,
};
export default function AbstractCapabilityArt({ code }: { code: string }) {
  return <svg viewBox="0 0 100 90" className="h-20 w-24" aria-hidden="true">{paths[code] ?? paths["01"]}</svg>;
}
