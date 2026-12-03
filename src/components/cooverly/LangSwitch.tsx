import { useLocation } from "@tanstack/react-router";
import { useLang } from "@/i18n/LanguageContext";
import { LANGS, localePath } from "@/lib/locale";
import { cn } from "@/lib/utils";

const LABELS = { en: "English", it: "Italiano", es: "Español" } as const;

/** Each language is its own address, so these are real links that search engines can follow. */
export function LangSwitch({ className }: { className?: string }) {
  const { lang } = useLang();
  const pathname = useLocation({ select: (l) => l.pathname });
  return (
    <nav aria-label="Language" className={cn("inline-flex rounded-lg border border-border bg-card p-0.5 text-[13px]", className)}>
      {LANGS.map((l) => (
        <a
          key={l}
          href={localePath(l, pathname)}
          hrefLang={l}
          aria-current={lang === l ? "true" : undefined}
          aria-label={LABELS[l]}
          className={cn(
            "grid min-h-9 min-w-9 place-items-center rounded-md px-2 font-semibold uppercase tracking-wider transition-colors duration-200",
            lang === l ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground",
          )}
        >
          {l}
        </a>
      ))}
    </nav>
  );
}
