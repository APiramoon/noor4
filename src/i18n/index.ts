import type { Locale } from "./config";
import type { Dictionary } from "./types";
import { fa } from "./fa";
import { en } from "./en";
export function getDictionary(locale: Locale): Dictionary { return locale === "fa" ? fa : en; }
export * from "./config";
export type { Dictionary } from "./types";
