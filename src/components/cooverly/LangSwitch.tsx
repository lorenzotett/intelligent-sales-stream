import { useLocation } from "@tanstack/react-router";
import { useLang } from "@/i18n/LanguageContext";
import { localePath, navigationLanguages } from "@/lib/locale";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

const LABELS = { en: "English", it: "Italiano", es: "Español" } as const;

/** Each language is its own address, so these are real links that search engines can follow. */
export function LangSwitch({ className, expanded = false, more = true }: { className?: string; expanded?: boolean; more?: boolean }) {
  const { lang } = useLang();
  const pathname = useLocation({ select: (l) => l.pathname });
  return (
    <nav aria-label="Language" className={cn("inline-flex rounded-lg border border-border bg-card p-0.5 text-[13px]", className)}>
      {navigationLanguages(expanded).map((l) => (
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
      {!expanded && more && (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" aria-label="Italiano" className={cn("h-9 w-8 rounded-md", lang === "it" && "bg-foreground text-background hover:bg-foreground hover:text-background")}>
              <ChevronDown className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem asChild>
              <a href={localePath("it", pathname)} hrefLang="it" aria-current={lang === "it" ? "true" : undefined}>Italiano</a>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      )}
    </nav>
  );
}
