import type { Lang } from "@/i18n/site";
import { LANGS, localePath } from "@/lib/locale";

export const BASE = "https://cooverly.com";
const OG_LOCALE: Record<Lang, string> = { en: "en_US", it: "it_IT", es: "es_ES" };

/** Full public address of a page in one language. */
export function abs(lang: Lang, path: string) {
  return `${BASE}${localePath(lang, path)}`;
}

export function pageHead(path: string, lang: Lang, title: string, description: string, type: "website" | "article" = "website") {
  const url = abs(lang, path);
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:type", content: type },
      { property: "og:locale", content: OG_LOCALE[lang] },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: [
      { rel: "canonical", href: url },
      ...LANGS.map((l) => ({ rel: "alternate", hrefLang: l, href: abs(l, path) })),
      { rel: "alternate", hrefLang: "x-default", href: abs("en", path) },
    ],
  };
}
