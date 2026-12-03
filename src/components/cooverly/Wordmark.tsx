import { cn } from "@/lib/utils";
import logoDark from "@/assets/cooverly-logo.png.asset.json";
import logoLight from "@/assets/cooverly-logo-light.png.asset.json";

/** The Cooverly logo. `inverted` is the white-lettered version for ink sections. */
export function Wordmark({ className, inverted = false }: { className?: string; inverted?: boolean }) {
  return (
    <img
      src={(inverted ? logoLight : logoDark).url}
      alt="Cooverly"
      width={1200}
      height={400}
      className={cn("h-11 w-auto select-none sm:h-12", className)}
      draggable={false}
    />
  );
}
