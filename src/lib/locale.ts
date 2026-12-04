import type { Lang } from "@/i18n/site";

/** English lives at the root; Italian and Spanish under their own prefix. */
export const LANGS = ["en", "it", "es"] as const satisfies readonly Lang[];

/** Italian is a secondary menu choice, not a direct header choice. */
export function navigationLanguages(expanded = false): readonly Lang[] {
  return expanded ? ["en", "es", "it"] : ["en", "es"];
}

const PREFIX = /^\/(it|es)(?=\/|$|\?|#)/;

/** Language of a public address such as "/it/method". */
export function langOf(href: string): Lang {
  const m = PREFIX.exec(href);
  return m ? (m[1] as Lang) : "en";
}

/** "/it/method" -> "/method": the address the pages themselves are filed under. */
export function stripLang(pathname: string): string {
  const rest = pathname.replace(PREFIX, "");
  return rest === "" ? "/" : rest;
}

/** "/method" in Italian -> "/it/method"; the home page becomes "/it". */
export function localePath(lang: Lang, pathname: string): string {
  if (lang === "en") return pathname;
  return pathname === "/" ? `/${lang}` : `/${lang}${pathname}`;
}
