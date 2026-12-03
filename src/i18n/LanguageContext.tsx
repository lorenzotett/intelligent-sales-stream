import { createContext, useContext, type ReactNode } from "react";
import { useRouterState } from "@tanstack/react-router";
import { copy, type Lang, type SiteCopy } from "./site";
import { langOf } from "@/lib/locale";

interface Ctx { lang: Lang; t: SiteCopy }
const LanguageContext = createContext<Ctx | null>(null);

/** The language comes from the address (/, /it, /es), so server and browser always agree. */
export function LanguageProvider({ children }: { children: ReactNode }) {
  const lang = useRouterState({ select: (s) => langOf(s.location.publicHref) });
  return <LanguageContext.Provider value={{ lang, t: copy[lang] }}>{children}</LanguageContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLang must be used within LanguageProvider");
  return ctx;
}
