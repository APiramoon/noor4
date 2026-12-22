export const locales = ["fa", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "fa";
export const localeDir: Record<Locale, "rtl" | "ltr"> = { fa: "rtl", en: "ltr" };
export const localeLabel: Record<Locale, string> = { fa: "فارسی", en: "English" };
export function isLocale(v: string): v is Locale { return (locales as readonly string[]).includes(v); }
export function otherLocale(l: Locale): Locale { return l === "fa" ? "en" : "fa"; }
